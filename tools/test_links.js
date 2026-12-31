global.window=global;const R=process.cwd() + '/';['c-anat','c-stroke','c-ms','c-epi','c-periph','links','anat-content','stroke-scans','ms-scans','eeg','figs','brain-data','content'].forEach(f=>{const s=require('fs').readFileSync(R+f+'.js','utf8');(0,eval)(s)});
const T={},bs=JSON.parse(require('fs').readFileSync(R+'data/bs.json'));let n=0,bad=0;
for(const k in COURSES){const m=applyLinks(k,COURSES[k]);if(m.length)console.log(k,'MISSING',m);let c=0,li=0;COURSES[k].units.flatMap(u=>u.l).forEach((l,a)=>{li++;l.s.forEach((s,b)=>{const all=[...(s.p+(s.d||'')+((s.q||{}).w||'')).matchAll(/\[\[(.+?)::(.+?)\]\]/g)];if(/\[\[[^\]]*\[\[/.test(s.p))console.log('NEST',k,a+1,b);
 for(const [,w,sp] of all){c++;let ok=true;const e=x=>{bad++;console.log('BAD',k,a+1+'/'+b,w,sp,x)};
  let q;if(q=/^scan:(\w+)/.exec(sp))STSCANS.some(x=>x.key===q[1])||e('scan');else if(q=/^eeg:(\w+)/.exec(sp))EEGV.R[q[1]]||e('eeg');else if(q=/^mri:(\w+)\/(\w+)\/(\d+)/.exec(sp))MSSCANS[q[1]].les.filter(x=>x.c===q[2])[+q[3]]||e('les');else if(q=/^fig:([\w-]+)/.exec(sp))FIGS[q[1]]||e('fig');
  else if(q=/^anat\.html#(.*)/.exec(sp)){const p=q[1].split('/');if(p[0]==='stem'){const o=bs[p[1]-1];const [ks,cu]=(p[2]||'').split('~');[...ks.split('+').filter(x=>x[0]!=='*'),cu].filter(Boolean).forEach(x=>o.L.some(l=>l[0]===x)||e('not on slice '+x+' on '+bs.filter(o=>o.L.some(l=>l[0]===x)).map(o=>o.n)))}
   if(p[0]==='cord'){ANAT.SEG[p[1]]||e('seg');(p[2]||'').split(/[+~]/).filter(Boolean).forEach(x=>ANAT.CT[x]||e('ct '+x))}
   if(p[0]==='paths'){const h=ANAT.PATHS.find(x=>x.k===p[1]);h||e('path');if(p[2]!==undefined&&!h.st[+p[2]])e('st')}
   if(p[0]==='body'&&/^cx:/.test(p[2]||'')){const nm=p[2].slice(5);BRAIN.info[nm]||e('region')}}
  else if(q=/^stroke\.html#(\w+)\/([\w-]+)/.exec(sp)){if(q[1]==='syndromes'&&!DATA.syndromes.some(x=>x.id===q[2]))e('syn');if(q[1]==='map'&&!DATA.vessels.some(x=>x.id===q[2]))e('ves')}
  else if(q=/^brain\.html#atlas\/(.+)/.exec(sp))BRAIN.info[q[1]]||e('atl');
 }})});console.log(k,'links',c,'lectures',li);n+=c}
console.log('total',n,'bad',bad);
