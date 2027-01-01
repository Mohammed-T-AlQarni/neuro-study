"""Makes the scans of the tutorials (data/tut). Run only to rebuild them. Needs nibabel, scipy, scikit-image, pillow and the source files:
chris_t1/t2/MRA (Chris Rorden, niivue-images, CC BY-NC 4.0), patient29 and others of open_ms_data (Lesjak et al. 2018, CC BY), and the CerebrA atlas
matched to chris_t1 with ANTs (/tmp/chris_lab.nii.gz). Each stack: <name>_<view>.webp, a sheet of slices, and <name>.json with label outlines in percent."""
import nibabel as nib, numpy as np, json, subprocess, sys
from scipy import ndimage as nd
from skimage import measure
from PIL import Image
O = '/home/claude/neuro-study/data/tut/'; GH = '/tmp/gh/'
R = json.loads(subprocess.check_output(['node', '-e', "global.window={};require('/home/claude/neuro-study/brain-data.js');process.stdout.write(JSON.stringify(window.BRAIN.regions))"]))
N = {'Lateral Ventricle': 'lv', 'Inferior Lateral Ventricle': 'ilv', 'Third Ventricle': 'v3', 'Fourth Ventricle': 'v4', 'Thalamus': 'thal', 'Caudate': 'caud', 'Putamen': 'put', 'Pallidum': 'pall', 'Hippocampus': 'hip', 'Amygdala': 'amy', 'Brainstem': 'bs', 'Insula': 'ins', 'Precentral': 'pre', 'Postcentral': 'post', 'Optic Chiasm': 'chi', 'Cerebellum Gray Matter': 'cb', 'Cerebellum White Matter': 'cb', 'Pericalcarine': 'calc', 'Superior Temporal': 'stg', 'Transverse Temporal': 'heschl'}
LAB = {}
for k, v in R.items():
    if v['n'] in N: LAB.setdefault(N[v['n']], []).append(int(k))
    if v['n'].startswith('Vermal'): LAB.setdefault('cb', []).append(int(k))
    g = {'frontal': 'fl', 'parietal': 'pl', 'temporal': 'tl', 'occipital': 'ol'}.get(v['g'])
    if g: LAB.setdefault(g, []).append(int(k))
ras = lambda p: nib.as_closest_canonical(nib.load(p))
def cut(a, ax, i): # picture as on a screen: axial and coronal with the patient's right on the left, sagittal with the front on the left
    x = np.take(a, i, ax)
    if ax == 2: return np.flipud(x.T)[:, ::-1]
    if ax == 1: return np.flipud(x.T)[:, ::-1]
    return np.flipud(x.T)[:, ::-1]
def outlines(m, minarea=14):
    m = nd.zoom(np.pad(m.astype(float), 2), 3, order=1); m = nd.gaussian_filter(m, 1.6); out = []
    for c in measure.find_contours(m, .5):
        c = c / 3 - 2
        a = .5 * abs(np.dot(c[:, 0], np.roll(c[:, 1], 1)) - np.dot(c[:, 1], np.roll(c[:, 0], 1)))
        if a < minarea: continue
        out.append(measure.approximate_polygon(c, .35))
    return out
def sheet(name, vols, ax, idx, box, zoom, lab=None, q=82, cols=6):
    y0, y1, x0, x1 = box; h, w = y1 - y0, x1 - x0
    for v, (a, lo, hi, gam) in vols.items():
        W = Image.new('L', (cols * round(w * zoom), -(-len(idx) // cols) * round(h * zoom)))
        for n, i in enumerate(idx):
            s = np.clip((cut(a, ax, i)[y0:y1, x0:x1] - lo) / (hi - lo), 0, 1) ** gam * 255
            W.paste(Image.fromarray(s.astype(np.uint8)).resize((round(w * zoom), round(h * zoom)), Image.LANCZOS), (n % cols * round(w * zoom), n // cols * round(h * zoom)))
        W.save(f'{O}{name}_{v}.webp', quality=q, method=6)
    L = {}
    if lab is not None:
        for key, ids in (LAB if isinstance(lab, np.ndarray) else {}).items():
            big = key in ('fl', 'pl', 'tl', 'ol', 'cb')
            for n, i in enumerate(idx):
                m = np.isin(cut(lab, ax, i), ids)
                if big: m = nd.binary_closing(np.pad(m, 9), iterations=6)[9:-9, 9:-9]
                p = [[[round(float((c[1] - x0 + .5) / w * 100), 1), round(float((c[0] - y0 + .5) / h * 100), 1)] for c in q2] for q2 in outlines(m, 60 if big else 14)]
                if p: L.setdefault(key, {})[n] = p
    json.dump({'N': len(idx), 'cols': cols, 'W': round(w * zoom), 'H': round(h * zoom), 'v': list(vols), 'L': L}, open(f'{O}{name}.json', 'w'), separators=(',', ':'))
    print(name, len(idx), (w, h), {k: len(x) for k, x in L.items()})
def tight(a, ax, idx, thr, pad=4):
    m = np.max([cut(a, ax, i) for i in idx], 0) > thr; m = nd.binary_opening(m, iterations=2); ys, xs = np.where(m); return max(0, ys.min() - pad), min(m.shape[0], ys.max() + pad), max(0, xs.min() - pad), min(m.shape[1], xs.max() + pad)
MSC = {'case1': 'ms1', 'case2': 'ms2', 'case3': 'ms3'}
if __name__ == '__main__':
    what = sys.argv[1:]
    if not what or 'h' in what:
        t1 = ras(GH + 'neurolabusc_niivue-images/chris_t1.nii.gz').get_fdata(); t2 = ras(GH + 'neurolabusc_niivue-images/chris_t2.nii.gz').get_fdata(); lb = ras('/tmp/chris_lab.nii.gz').get_fdata().round().astype(int)
        p = lambda a, x: float(np.percentile(a[a > a.mean()], x)); V = {'t1': (t1, 0, p(t1, 99.3), 1), 't2': (t2, 0, p(t2, 99.2), .85)}; th = p(t1, 20) * .5
        ix = list(range(36, 180, 4)); sheet('hax', V, 2, ix, tight(t1, 2, ix, th), 2.2, lb)
        ix = list(range(14, 176, 7)) ; mid = t1.shape[0] // 2; ix = sorted(set(list(range(mid - 77, mid + 78, 7)))); sheet('hsag', V, 0, ix, tight(t1, 0, ix, th), 2.2, lb)
        ix = list(range(24, 236, 8)); sheet('hcor', V, 1, ix, tight(t1, 1, ix, th), 2.2, lb)

    M = GH + 'open_ms_data/cross_sectional/MNI/%s/%s_N4_noneck_reduced_winsor_regtoFLAIR_brain_N4_regtoMNI.nii.gz'
    def four(pt, name, lab, ix, LB=None):
        V = {}
        for v, f, hi, g in (('t1', 'T1', 99.6, 1), ('t2', 'T2', 99.3, .8), ('flair', 'FLAIR', 99.9, 1), ('t1c', 'T1POST', 99.85 if LB is None else 99.7, .8)):
            a = ras(M % (pt, f)).get_fdata(); q = a[a > 0]; lo = float(np.percentile(q, 1)) * .35; V[v] = (a, lo, float(np.percentile(q, hi)), g)
        sheet(name, V, 2, ix, tight(V['t2'][0], 2, ix, V['t2'][2] * .1), 2.6, lab)
    if not what or 'm' in what:
        from nibabel.processing import resample_from_to
        import base64, gzip
        ref = ras(M % ('patient29', 'T1')); c = nib.Nifti1Image.from_bytes(gzip.decompress(base64.b64decode(open('/home/claude/neuro-study/data/cerebra.b64.txt').read())))
        four('patient29', 'max', np.asarray(resample_from_to(c, ref, order=0).dataobj).round().astype(int), list(range(32, 140, 4)))
    b64 = lambda n: ras_img(nib.Nifti1Image.from_bytes(__import__('gzip').decompress(__import__('base64').b64decode(open('/home/claude/neuro-study/data/' + n + '.b64.txt').read()))))
    ras_img = nib.as_closest_canonical
    if not what or 'ms' in what: # the lesions carry the place given by the MS page: 1 beside the ventricles, 2 near the cortex, 3 brainstem and cerebellum, 4 deep white matter
        from nibabel.processing import resample_from_to
        import re
        src = dict(re.findall(r'"(case\d)": {"src": "p(\d+)"', open('/home/claude/neuro-study/ms-scans.js').read()))
        for cs, nm in MSC.items():
            pt = 'patient' + src[cs]; ref = ras(M % (pt, 'T1')); L = np.asarray(resample_from_to(b64(f'ms_{cs}_les'), ref, order=0).dataobj).round().astype(int)
            LAB.clear(); LAB.update({'pv': [1], 'jc': [2], 'it': [3], 'dw': [4]}); four(pt, nm, L, list(range(28, 142, 3)), 1)
    if not what or 'pair' in what: # the same brain twice: old scan and new scan, with the places the experts called new or bigger
        V = {}; 
        for v, n in (('old', 't1'), ('new', 't2')): a = b64(f'ms_pair4_{n}'); V[v] = (a.get_fdata(), 0, 255, 1)
        L = b64('ms_pair4_chg').get_fdata().round().astype(int); print('pair', L.shape, a.header.get_zooms(), np.unique(L)); LAB.clear(); LAB.update({'grow': [1]}); st = max(1, round(3 / a.header.get_zooms()[2])); d = V['new'][0]; ix = [i for i in range(d.shape[2]) if (d[:, :, i] > 30).mean() > .1][::st]; sheet('pair', V, 2, ix, tight(d, 2, ix, 30), 380 / d.shape[0], L)
    if not what or 'st' in what:
        for k in ('lmca', 'rmca', 'lac', 'pons', 'pca', 'cereb'):
            V = {}
            for v in ('dwi', 'adc'):
                try: a = b64(f'st_{k}_{v}')
                except FileNotFoundError: continue
                d = a.get_fdata(); V[v] = (d, 0, 255, 1)
            L = b64(f'st_{k}_les').get_fdata().round().astype(int); z = a.header.get_zooms(); LAB.clear(); LAB.update({'inf': [1]}); print(k, d.shape, z, L.max(), d.max())
            st = max(1, round(5 / z[2])); nz = [i for i in range(d.shape[2]) if (V['dwi'][0][:, :, i] > 40).mean() > .08]; ix = nz[::st]; sheet('st_' + k, V, 2, ix, tight(V['dwi'][0], 2, ix, 40), 400 / d.shape[0], L)
    if not what or 'mra' in what: # the artery scan, seen from 24 directions (brightest point along each line of sight)
        a = ras(GH + 'neurolabusc_niivue-images/chris_MRA.nii.gz'); d = a.get_fdata(); z = a.header.get_zooms(); d = nd.zoom(d, [q / .6 for q in z], order=1); hi = np.percentile(d[d > 0], 99.7) if (d > 0).mean() < .5 else np.percentile(d, 99.9); print(d.shape, hi)
        fr = []
        for n in range(24): r = nd.rotate(d, n * 15, axes=(0, 1), reshape=True, order=1); fr.append(np.flipud(r.max(1).T)[:, ::-1])
        top = np.flipud(d.max(2).T)[:, ::-1]; w = max(f.shape[1] for f in fr + [top]); h = max(f.shape[0] for f in fr + [top]); g = 2.2; G = lambda x: np.clip(x / hi, 0, 1) ** .9 * 255
        def sh(fs, nm, cols):
            h2 = max(f.shape[0] for f in fs); w2 = max(f.shape[1] for f in fs); W = Image.new('L', (cols * round(w2 * g), -(-len(fs) // cols) * round(h2 * g)))
            for n, f in enumerate(fs): im = Image.fromarray(G(f).astype(np.uint8)).resize((round(f.shape[1] * g), round(f.shape[0] * g)), Image.LANCZOS); W.paste(im, (n % cols * round(w2 * g) + (round(w2 * g) - im.width) // 2, n // cols * round(h2 * g)))
            W.save(f'{O}{nm}_mra.webp', quality=82, method=6); json.dump({'N': len(fs), 'cols': cols, 'W': round(w2 * g), 'H': round(h2 * g), 'v': ['mra'], 'L': {}}, open(f'{O}{nm}.json', 'w')); print(nm, W.size)
        sh(fr, 'mra', 6); sh([top], 'mratop', 1)
