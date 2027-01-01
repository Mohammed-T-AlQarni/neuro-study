/* Which real scan, picture, tracing or model of the site belongs to a question. [text in the question and its right answer, label, what peek.js opens].
   The buttons are shown after the answer. A 1 at the end: only when the answer or its key point says it, not the story alone. */
const R = [
  /* blood and trauma */
  [/layers? (from|of) the (scalp|head)|scalp inward/i, 'From scalp to brain on CT', 'fig:tb-scalp-sdh~Swollen scalp on the left and a thin acute subdural under the bone.'],
  [/chronic traumatic enceph|boxer|wrestler/i, 'Brain of a boxer', 'fig:tb-cte~Brain of a former street boxer.'],
  [/(raised|herniat).{0,60}(uncal|subfalcine|midline|cingulate)|midline shift|subfalcine|cingulate|tonsillar/i, 'Shift and herniation on CT', 'fig:tb-herniation~Left subdural (dashed line), shift (arrow) and herniation of the temporal lobe.'],
  [/putaminal|into the putamen|(intra-?cerebral|intraparenchymal|basal gangli\w*|hypertensive|cerebell\w*|pontine|intracranial).{0,30}(ha?emorrhage|bleed)|charcot-bouchard|hyperdensity in the cerebell|amyloid angiopathy|target of about 140/i, 'Deep bleed on CT', 'fig:ich~Deep haemorrhage in the left basal ganglia: the typical site for high blood pressure.'],
  [/linear skull fracture|skull fracture/i, 'Skull fracture in 3D', 'fig:tb-linear-fx~A long straight fracture line in the frontal bone.'],
  [/\bEDH\b|epidural h|extradural h|lens-shaped|biconvex|middle meningeal/i, 'Epidural on CT', 'lab.html#trauma/ct/ct434/16/0/1'],
  [/chronic subdural|mixed-density crescent/i, 'Mostly dark subdural on CT', 'lab.html#trauma/ct/ct155/17/0/1'],
  [/\bSDH\b|subdural h|crescent|bridging/i, 'Subdural on CT', 'lab.html#trauma/ct/ct61/15/0/1'],
  [/contusion|contre-?coup/i, 'Contusions on CT', 'lab.html#trauma/ct/ct28/5/0/1', 1],
  [/\bDAI\b|axonal injury|retraction ball|shearing of the axons/i, 'Torn axons: MRI', 'fig:tb-dai-swi~SWI: many black dots of old and new blood in the hemispheres (A) and in the brainstem (B).'],
  [/skull base|basilar skull|basal skull|raccoon|battle/i, 'Bruises round the eyes', 'fig:tb-raccoon~Two days after a fall on the back of the head: bruises round both eyes.'],
  [/subarachnoid h|thunderclap|berry|ruptured aneurysm|circle of willis/i, 'Subarachnoid blood on CT', 'fig:sah~Blood in the cisterns in front of the brainstem (A) and in the ventricles (B).'],
  [/E\d ?V\d|\bV4\b|what is (his|her|the) GCS|^GCS \d/i, 'GCS trainer', 'lab.html#trauma/gcs'],
  [/PECARN|indication for CT|who needs (a )?CT/i, 'CT or not?', 'lab.html#trauma/rule'],
  [/cushing reflex|intracranial pressure|perfusion pressure|\bICP\b|\bCPP\b/i, 'Pressure monitor', 'lab.html#trauma/icp/p2'],
  [/uncal/i, 'Third nerve in 3D', 'anat.html#body/cn/tr:CNIII', 1],
  /* stroke */
  [/lateral medullary|\bPICA\b|posterior inferior cerebellar|wallenberg/i, 'Lateral medulla infarct', 'fig:vt-lms~Lateral medullary infarct on MRI.'],
  [/anterior cerebral artery|\bACA\b/i, 'ACA infarct', 'scan:aca'],
  [/posterior cerebral artery|hemianopia|cortical blind/i, 'Occipital infarct', 'scan:pca'],
  [/left (MCA|middle cerebral)|left frontal lobe infarct/i, 'Left MCA infarct', 'scan:lmca'],
  [/\bpontine|ventral pons|locked-in/i, 'Pons infarct', 'scan:pons'],
  [/penumbra|\bCBV\b|\bMTT\b|perfusion CT/i, 'Core and penumbra', 'fig:ctp~Purple: tissue already lost. Green: tissue at risk.'],
  [/dense (MCA|artery)|clot inside the artery/i, 'Dense artery on CT', 'fig:mca-dense~No blood, dense artery.'],
  [/middle cerebral|\bMCA\b|ischa?emic (stroke|infarct)|cytotoxic|DWI|diffusion-w|hypodens|lentiform|insular/i, 'Right MCA infarct', 'scan:rmca'],
  [/sinus thrombosis|venography|empty delta/i, 'Clot in a sinus', 'fig:ha-cord~Fresh clot in a venous sinus.'],
  /* headache */
  [/papill?o?edema|idiopathic intracranial/i, 'Papilloedema', 'fig:ha-papil~Papilloedema, both eyes.'],
  [/giant cell arter|temporal arteritis/i, 'Halo sign', 'fig:ha-halo~Halo sign on ultrasound.'],
  [/with aura|(?<!no |without |out )\baura\b/i, 'How an aura spreads', 'fig:ha-gowers~The aura marches.'],
  [/trigeminal neuralgia/i, 'Artery against the nerve', 'fig:ha-tnmri~Artery against the trigeminal nerve.'],
  [/cluster headache/i, 'Red, watering eye', 'fig:ha-sunct~Red, watering eye in an attack of a related headache.'],
  /* seizures */
  [/absence|3 ?hz|three per second/i, 'Real 3 per second EEG', 'eeg:g3'],
  [/mesial temporal sclerosis|hippocamp(us|al) (sclerosis|atrophy)|temporal lobe epilepsy/i, 'Temporal lobe spikes', 'eeg:t5'],
  [/status epilepticus|focal seizure|tonic-clonic|\bEEG\b|electroenceph/i, 'A real seizure on EEG', 'eeg:szl'],
  [/hippocamp/i, 'Hippocampus in 3D', 'anat.html#body/deep/dp:hippocampus_L'],
  /* MS */
  [/dawson|multiple sclerosis|\bMS\b|oligoclonal|demyelinated plaque/i, 'Real MS lesions on MRI', 'mri:case2/pv/1'],
  [/optic neuritis/i, 'Optic nerve on MRI', 'msfig:2'],
  [/internuclear|\bMLF\b/i, 'The MLF pathway', 'anat.html#paths/mlf'],
  /* infection */
  [/hydrocephalus ex vacuo|cerebral atrophy/i, 'Wide spaces from atrophy', 'fig:tb-ct-atrophy~Wide sulci and ventricles from atrophy.'],
  [/focal cortical dysplasia|transmantle/i, 'Cortical dysplasia', 'fig:fcd~A cortical malformation found with an epilepsy MRI protocol (arrows).'],
  [/cryptococc|india ink/i, 'India ink', 'fig:in-indiaink~Cryptococcus in India ink.'],
  [/tubercul/i, 'TB at the base', 'fig:in-tb-basal~Tuberculous meningitis: enhancement at the base of the brain.'],
  [/herpes simplex|\bHSV\b|aciclovir|acyclovir|viral encephalitis/i, 'HSV on MRI', 'fig:in-hsv~Herpes simplex encephalitis, FLAIR.'],
  [/toxoplas/i, 'Toxoplasmosis', 'fig:in-toxo-target~Toxoplasmosis, target signs.'],
  [/abscess/i, 'Brain abscess', 'fig:in-abscess~Pyogenic brain abscess.'],
  [/mening(itis|ococc)|neisseria|pneumoniae|listeria|CSF pattern|neutrophils/i, 'Read the CSF yourself', 'lab.html#infect/csf/b1'],
  /* spine and cord */
  [/cauda equina|saddle/i, 'Large disc on MRI', 'fig:sc-ces-sag~A large disc at L4/5.'],
  [/central cord/i, 'The centre of the cord', 'fig:sc-central~Narrow neck canal with cord damage.'],
  [/burst fracture/i, 'Burst fracture', 'fig:sc-burst~Burst fracture.'],
  [/(epidural abscess|spondylodiscitis|discitis)/i, 'Spinal infection', 'fig:sc-abscess~Spinal epidural abscess.'],
  [/(spinal|cord) (metasta|compress)|metastatic (spinal|cord)|bone metasta|metasta.{0,40}spin/i, 'Metastasis on the cord', 'fig:sc-mscc-sag~Metastasis pressing on the cord.'],
  [/stenosis.{0,40}(canal|spin|lumbar|recess)|ligamentum flavum|neurogenic claudication|lateral recess/i, 'Narrow canal: real MRI', 'lab.html#cordem/spine/narrow/8/0/1'],
  [/spondylolisthesis/i, 'A slipped vertebra on MRI', 'lab.html#cordem/spine/narrow/8/0/1'],
  [/disc (prolapse|herniation)|herniated disc|discectomy|annulus|extensor hallucis|\bL5\b|\bS1\b|extrusion/i, 'Disc on real MRI', 'lab.html#cordem/spine/disc/7/0/1', 1],
  [/brown-s/i, 'Half the cord', 'anat.html#cord/T8'],
  /* children */
  [/hydroceph|sunset|ventriculostomy|aqueduct|shunt/i, 'Ventricles in 3D', 'anat.html#body/vent/vt:Third Ventricle'],
  [/myelomeningocele|meningocele|spina bifida/i, 'Myelomeningocele', 'fig:sl-mmc~Myelomeningocele.'],
  [/chiari/i, 'Chiari II', 'fig:sl-chiari2~Chiari II malformation.'],
  /* tumours */
  [/neurofibromatosis type 2|\bNF2\b/i, 'NF2 on MRI', 'fig:tu-nf2~Schwannomas on both sides in NF2.'],
  [/neurofibromatosis|\bNF1\b|cafe|café|lisch/i, 'NF1 signs', 'fig:sl-cal-lisch~Café-au-lait macule and Lisch nodules.'],
  [/schwannoma|cerebellopontine/i, 'Vestibular schwannoma', 'fig:tu-vs~Vestibular schwannoma.'],
  [/meningioma|dural tail|extra-axial/i, 'Meningioma', 'fig:tu-mening~Meningioma with a dural tail.'],
  [/medulloblastoma/i, 'Medulloblastoma', 'fig:tu-medullo~Medulloblastoma.'],
  [/pilocytic|rosenthal/i, 'Pilocytic astrocytoma', 'fig:tu-pilo~Pilocytic astrocytoma.'],
  [/ependymoma|ependymal/i, 'Ependymoma', 'fig:tu-ependy~Ependymoma.'],
  [/oligodendroglioma|1p\/19q/i, 'Oligodendroglioma', 'fig:tu-oligo~Oligodendroglioma.', 1],
  [/ha?emangioblastoma|hippel/i, 'Haemangioblastoma', 'fig:tu-hblast~Haemangioblastoma.'],
  [/tuberous/i, 'Tuberous sclerosis', 'fig:tu-tsc~Tuberous sclerosis: nodules.'],
  [/pituitar|acromegal|bitemporal/i, 'Pituitary tumour', 'fig:tu-pit~Pituitary tumour and the chiasm.'],
  [/glioblastoma|palisading|microvascular|butterfly|grade 4|high-grade glioma/i, 'Glioblastoma: real MRI', 'lab.html#tumour/mri/ring/16/1/1'],
  [/metastatic brain|brain metasta/i, 'Brain metastases', 'fig:tu-mets~Brain metastases.'],
  [/lymphoma/i, 'CNS lymphoma', 'fig:tu-pcnsl~Primary CNS lymphoma.'],
  /* degeneration */
  [/alzheimer|amyloid|\btau\b|tangle/i, 'Plaques and tangles', 'fig:dm-plaques~Plaques, tangles and their companions.'],
  [/lewy|synuclein/i, 'Lewy bodies', 'fig:mv-lewy~Lewy bodies.'],
  [/parkinson|nigra|levodopa/i, 'Tremor at rest: real recording', 'lab.html#move/tremor/pdrest'],
  [/huntington|caudate|chorea/i, 'Huntington on MRI', 'fig:mv-hd~Caudate atrophy in Huntington disease.'],
  [/deep brain stimulation/i, 'DBS electrodes', 'fig:mv-dbs~Electrodes for deep brain stimulation.'],
  /* nerve */
  [/guillain|GBS|conduction block/i, 'Conduction block', 'fig:np-ncs-block~Conduction block in a nerve study.'],
  [/carpal tunnel|median nerve/i, 'Median nerve', 'periph.html#atlas/Median'],
  [/diabetic (neuro|poly|periph)|monofilament|distal sensorimotor/i, 'Diabetic nerve', 'fig:np-diab-nerve~Nerve in diabetes.'],
  [/myasthen|ptosis/i, 'Ptosis', 'osce.html#signs/ptosis'],
  [/BPPV|dix-hallpike|epley/i, 'Epley manoeuvre', 'lab.html#vertigo/eyes/ep'],
  [/hoffmann/i, 'Hoffmann sign', 'osce.html#signs/hoff'],
  [/fontanel/i, 'Ventricles in 3D', 'anat.html#body/vent/vt:Third Ventricle'],
];
const HAS = new Set(require('fs').readFileSync('figs.js', 'utf8').match(/"?[a-z][\w-]*"?(?=\s*:\s*\[)/g).map(s => s.replace(/"/g, '')));
module.exports = q => { const t = q.s + ' || ' + q.o[q.a] + ' || ' + (q.k || '') + ' || ' + (q.pt || ''), a = q.o[q.a] + ' || ' + (q.k || ''), out = [];
  const pair = {'lab.html#trauma/ct/ct61/15/0/1': 'lab.html#trauma/ct/ct155/17/0/1', 'scan:rmca': 'scan:lmca', 'eeg:szl': 'eeg:g3'};
  const add = r => { if (pair[r[2]] && out.some(o => o[1] === pair[r[2]])) return; if (out.length < 2 && !out.some(o => o[1] === r[2])) out.push([r[1], r[2]]); };
  R.forEach(r => r[0].test(a) && add(r)); if (!out.length) R.forEach(r => out.length < 1 && !r[3] && r[0].test(t) && add(r));
  return out; };
module.exports.rules = R; module.exports.bad = R.filter(r => /^fig:/.test(r[2]) && !HAS.has(r[2].slice(4).split('~')[0])).map(r => r[2]);
