"""python3 tools/voice.py /tmp/voice.json [check]: records every missing sentence of the tutorials as data/voice/<name>.m4a and removes the ones no longer used.
Voice: Kokoro 82M (Apache 2.0), voice af_heart. Needs kokoro-onnx, ffmpeg and /tmp/tts/kokoro-v1.0.onnx + voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx, release model-files-v1.0)."""
import json, sys, os, re, subprocess, io
import soundfile as sf
from kokoro_onnx import Kokoro
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'voice'); os.makedirs(O, exist_ok=True); J = json.load(open(sys.argv[1]))
SAY = [(r'\bg/L\b', 'grams per litre'), (r'\b([LCTS]\d)/(\d)', r'\1 \2'), (r'mmHg', 'millimetres of mercury'), (r'\bCPP = MAP minus ICP\b', 'C P P equals M A P minus I C P'), (r'\bP1\b', 'P one'), (r'\bP2\b', 'P two'), (r'µV', 'microvolts'), (r'\bms\b', 'milliseconds'), (r'm/s\b', 'metres per second'), (r'(\d)\s?cm\b', r'\1 centimetres'), (r'(\d)\s?mm\b', r'\1 millimetres'), (r'\bHz\b', 'hertz'), (r'\bHINTS\b', 'hints'), (r'\bREM\b', 'rem'), (r'\b(DWI|ADC|EEG|ICP|SWI|NMOSD|EMG|NCS|MRA|CSF|CPP|MAP|MND|ALS|DBS|PML|HSV|TB|HIV|REM|ECG|MRI|CT|PET|CNS|MCA|BPPV|PSP|MSA|CIDP|GBS|NPH|FDG|PCI|CMAP|SNAP|AQP4|MOG|TIA)\b', lambda m: ' '.join(m[1])), (r'\bFp([12])', r'F P \1'), (r'\b([FTCPO])([0-9z])-([FTCPO])(\d|z)\b', r'\1 \2, \3 \4'), (r'F P (\d)-F(\d)', r'F P \1, F \2'), (r'\b([FTCPO]\d)\b', lambda m: ' '.join(m[1])), (r'\bFz-Cz\b', 'F Z, C Z'), (r'\bCz\b', 'C Z'), (r'&', 'and')]
FIX = {'subarachnoid': 'sˌʌbɐɹˈæknɔɪd', 'subdural': 'sˌʌbdˈʊɹəl', 'epidural': 'ˌɛpɪdˈʊɹəl', 'putamen': 'pjuːtˈeɪmən', 'callosum': 'kəlˈoʊsəm', 'medulla': 'mᵻdˈʌlə', 'occipital': 'ɑːksˈɪpɪɾəl', 'parietal': 'pɚɹˈaɪəɾəl', 'angiogram': 'ˈændʒɪəɡɹˌæm', 'capsule': 'kˈæpsəl', 'semiovale': 'sˌɛmioʊvˈeɪli', 'thrombectomy': 'θɹɑːmbˈɛktəmi', 'thrombosis': 'θɹɑːmbˈoʊsɪs', 'aneurysm': 'ˈænjɚɹˌɪzəm', 'aneurysms': 'ˈænjɚɹˌɪzəmz', 'Gastaut': 'ɡæstˈoʊ', 'nystagmus': 'nɪstˈæɡməs', 'meningioma': 'mənˌɪndʒiˈoʊmə', 'schwannoma': 'ʃwɑːnˈoʊmə', 'glioma': 'ɡlaɪˈoʊmə', 'glioblastoma': 'ɡlˌaɪoʊblæstˈoʊmə', 'astrocytoma': 'ˌæstɹoʊsaɪtˈoʊmə', 'metastasis': 'mətˈæstəsɪs', 'metastases': 'mətˈæstəsiːz', 'hippocampus': 'hˌɪpəkˈæmpəs', 'cauda': 'kˈɔːdə', 'equina': 'ᵻkwˈaɪnə', 'papilloedema': 'pˌæpᵻlɪdˈiːmə', 'fasciculations': 'fəsˌɪkjʊlˈeɪʃənz', 'fibrillations': 'fˌɪbɹɪlˈeɪʃənz', 'myelin': 'mˈaɪəlɪn', 'demyelination': 'diːmˌaɪəlɪnˈeɪʃən', 'apnoea': 'ˈæpniə', 'apnoeas': 'ˈæpniəz', 'Epley': 'ˈɛpli', 'Hallpike': 'hˈɔːlpaɪk', 'otoliths': 'ˈoʊɾəlˌɪθs', 'choroid': 'kˈɔːɹɔɪd', 'dura': 'dˈʊɹə', 'dural': 'dˈʊɹəl', 'atrophy': 'ˈætɹəfi', 'amyloid': 'ˈæmᵻlˌɔɪd', 'gyrus': 'dʒˈaɪɹəs', 'sulci': 'sˈʌlsaɪ', 'sulcus': 'sˈʌlkəs', 'abscess': 'ˈæbsɛs', 'herpes': 'hˈɜːpiːz', 'conus': 'kˈoʊnəs', 'dyskinesia': 'dˌɪskᵻnˈiːʒə', 'chorea': 'kɔːɹˈiːə', 'propofol': 'pɹˈoʊpəfˌɑːl', 'ependymoma': 'ᵻpˌɛndɪmˈoʊmə', 'vestibular': 'vɛstˈɪbjʊlɚ', 'Wernicke': 'vˈɛɹnɪkə', 'Coronal': 'kˈɔːɹənəl', 'axonal': 'ˈæksənəl', 'frontotemporal': 'fɹˌʌntoʊtˈɛmpɚɹəl', 'hydrocephalus': 'hˌaɪdɹoʊsˈɛfələs', 'lacune': 'ləkˈuːn', 'oedema': 'ɪdˈiːmə', 'Charcot-Marie-Tooth': 'ʃɑːɹkˈoʊ mɚɹˈiː tˈuːθ', 'Chiari': 'kiˈɑːɹi', 'Creutzfeldt-Jakob': 'kɹˈɔɪtsfɛlt jˈækoʊb', 'Guillain-Barré': 'ɡiːˈæn bɑːɹˈeɪ', 'empyema': 'ˌɛmpaɪˈiːmə', 'triphasic': 'tɹaɪfˈeɪzɪk', 'records': 'ɹᵻkˈɔːɹdz', 'diffuse': 'dᵻfjˈuːs'}
if __name__ == '__main__':
    k = Kokoro('/tmp/tts/kokoro-v1.0.onnx', '/tmp/tts/voices-v1.0.bin'); ph = lambda t: k.tokenizer.phonemize(t, 'en-us'); M = {ph(w): p for w, p in FIX.items()}
    def phon(t):
        for a, b in SAY: t = re.sub(a, b, t)
        t = ph(t)
        for a in sorted(M, key=len, reverse=True): t = t.replace(a, M[a])
        return t
    if 'check' in sys.argv:
        w = {}; [w.setdefault(x, 0) for t in J.values() for x in re.findall(r"[A-Za-z][A-Za-z'-]{5,}", t)]; print('; '.join(f'{x}={phon(x)}' for x in sorted(w))); sys.exit()
    have = {f[:-4] for f in os.listdir(O) if f.endswith('.m4a')}; old = have - set(J); [os.remove(f'{O}/{x}.m4a') for x in old]; todo = [x for x in J if x not in have]; print(len(J), 'sentences,', len(old), 'removed,', len(todo), 'to record', flush=True)
    for n, x in enumerate(todo):
        s, r = k.create(phon(J[x]), voice='af_heart', speed=.94, is_phonemes=True); b = io.BytesIO(); sf.write(b, s, r, format='WAV')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '-', '-ac', '1', '-c:a', 'aac', '-b:a', '36k', f'{O}/.{x}.m4a'], input=b.getvalue(), check=True); os.replace(f'{O}/.{x}.m4a', f'{O}/{x}.m4a')
        if n % 25 == 0: print(n, flush=True)
    print('done')
