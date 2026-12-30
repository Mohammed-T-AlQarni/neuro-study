/* 3D nervous system. Surfaces: ICBM 2009c template and CerebrA labels (brain), PAM50 (cord). Fibres: HCP1065 population tractography. Engine: three.js. */
window.CNS3D = (() => {
  const SYS = () => window.ANAT.SYS;
  let data = null, loading = null;
  const V = (p) => new T3.Vector3(p[0], p[2], -p[1]);
  async function load(onp) {
    if (data) return data;
    if (loading) return loading;
    loading = (async () => {
      const r = await fetch('data/cns.b64.txt'); if (!r.ok) throw new Error('3D data ' + r.status);
      const total = +r.headers.get('content-length') || 4215000, rd = r.body.getReader(), ch = []; let got = 0;
      for (;;) { const {done, value} = await rd.read(); if (done) break; ch.push(value); got += value.length; onp && onp(Math.min(1, got / total)); }
      const txt = await new Blob(ch).text(), bin = atob(txt.trim()), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
      const buf = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
      const n = new DataView(buf).getUint32(0, true), man = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
      data = {man, buf, o: 4 + n}; return data;
    })();
    return loading;
  }
  const geoCache = {};
  function geo(k) {
    if (geoCache[k]) return geoCache[k];
    const e = data.man.mesh[k], q = data.man.q, raw = new Int16Array(data.buf, data.o + e.v, e.n * 3), p = new Float32Array(e.n * 3);
    for (let i = 0; i < e.n; i++) { p[i * 3] = raw[i * 3] * q; p[i * 3 + 1] = raw[i * 3 + 2] * q; p[i * 3 + 2] = -raw[i * 3 + 1] * q; }
    const idx = e.b ? new Uint32Array(data.buf, data.o + e.i, e.t * 3) : new Uint16Array(data.buf, data.o + e.i, e.t * 3);
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(p, 3)); g.setIndex(new T3.BufferAttribute(idx, 1)); g.computeVertexNormals();
    if (e.l !== undefined) g.userData.lab = new Uint8Array(data.buf, data.o + e.l, e.n);
    return geoCache[k] = g;
  }
  const trkCache = {};
  function trkGeo(k) {
    if (trkCache[k]) return trkCache[k];
    const e = data.man.trk[k], q = data.man.q, raw = new Int16Array(data.buf, data.o + e.v, e.p * 3), cnt = new Uint16Array(data.buf, data.o + e.c, e.n);
    const seg = new Float32Array((e.p - e.n) * 6); let a = 0, w = 0;
    for (const c of cnt) { for (let i = 0; i < c - 1; i++) for (const j of [a + i, a + i + 1]) { seg[w++] = raw[j * 3] * q; seg[w++] = raw[j * 3 + 2] * q; seg[w++] = -raw[j * 3 + 1] * q; } a += c; }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(seg, 3)); return trkCache[k] = g;
  }
  const glassMat = (col, op, rim) => new T3.ShaderMaterial({transparent: true, depthWrite: false, side: T3.FrontSide,
    uniforms: {c: {value: new T3.Color(col)}, a: {value: op}, r: {value: rim}},
    vertexShader: 'varying vec3 n;varying vec3 v;void main(){vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
    fragmentShader: 'uniform vec3 c;uniform float a;uniform float r;varying vec3 n;varying vec3 v;void main(){float f=1.-abs(dot(normalize(n),normalize(v)));gl_FragColor=vec4(c,a+r*pow(f,2.4));}'});
  /* outlines. A seam is a thin ribbon laid on the surface wherever the label changes; a hull is a slightly larger copy seen from behind */
  const seamCache = {};
  function seam(k, lab, w, key, cuts) {
    if (key && seamCache[key]) return seamCache[key];
    const g = geo(k), p = g.attributes.position.array, nn = g.attributes.normal.array, ix = g.index.array, out = [], lift = .12 + w * .16;
    const mid = (a, b) => { let t = .5; if (cuts) { const za = p[a * 3 + 1], zb = p[b * 3 + 1], c = cuts.find(z => (za - z) * (zb - z) <= 0); if (c !== undefined && za !== zb) t = (c - za) / (zb - za); }
      const o = []; for (let d = 0; d < 3; d++) o.push(p[a * 3 + d] + (p[b * 3 + d] - p[a * 3 + d]) * t); for (let d = 0; d < 3; d++) o.push(nn[a * 3 + d] + (nn[b * 3 + d] - nn[a * 3 + d]) * t); return o; };
    const put = (A, B) => { let dx = B[0] - A[0], dy = B[1] - A[1], dz = B[2] - A[2]; const L = Math.hypot(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L; const nx = (A[3] + B[3]) / 2, ny = (A[4] + B[4]) / 2, nz = (A[5] + B[5]) / 2; let sx = dy * nz - dz * ny, sy = dz * nx - dx * nz, sz = dx * ny - dy * nx; const S = Math.hypot(sx, sy, sz) || 1, h = w / 2, e = w * .3; sx *= h / S; sy *= h / S; sz *= h / S;
      const P = (Q, u, q) => [Q[0] + Q[3] * lift + dx * u * e + sx * q, Q[1] + Q[4] * lift + dy * u * e + sy * q, Q[2] + Q[5] * lift + dz * u * e + sz * q], a = P(A, -1, 1), b = P(A, -1, -1), c = P(B, 1, 1), d = P(B, 1, -1); out.push(...a, ...b, ...c, ...b, ...d, ...c); };
    for (let i = 0; i < ix.length; i += 3) { const a = ix[i], b = ix[i + 1], c = ix[i + 2], la = lab[a], lb = lab[b], lc = lab[c]; if (la === lb && lb === lc) continue; const m = []; if (la !== lb) m.push(mid(a, b)); if (lb !== lc) m.push(mid(b, c)); if (la !== lc) m.push(mid(a, c)); if (m.length === 2) put(m[0], m[1]); else { const q = m[0].map((_, j) => (m[0][j] + m[1][j] + m[2][j]) / 3); m.forEach(x => put(x, q)); } }
    const o = new T3.BufferGeometry(); o.setAttribute('position', new T3.BufferAttribute(new Float32Array(out), 3)); if (key) seamCache[key] = o; return o;
  }
  const hullMat = (col, w, op) => new T3.ShaderMaterial({side: T3.BackSide, transparent: op < 1, uniforms: {c: {value: new T3.Color(col)}, w: {value: w}, a: {value: op}}, vertexShader: 'uniform float w;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*w,1.);}', fragmentShader: 'uniform vec3 c;uniform float a;void main(){gl_FragColor=vec4(c,a);}'});
  const solidMat = (o) => new T3.MeshStandardMaterial(Object.assign({roughness: .62, metalness: .02}, o));

  function make(host) {
    const ren = new T3.WebGLRenderer({antialias: true, alpha: true, powerPreference: 'high-performance'});
    ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.setClearColor(0, 0); host.appendChild(ren.domElement);
    const scene = new T3.Scene(), cam = new T3.PerspectiveCamera(30, 1, 1, 4000), ctl = new T3.OrbitControls(cam, ren.domElement);
    ctl.enableDamping = true; ctl.dampingFactor = .12; ctl.minDistance = 25; ctl.maxDistance = 2200;
    scene.add(new T3.HemisphereLight(0xffffff, 0x3a3a42, 1.5)); const key = new T3.DirectionalLight(0xffffff, 1.9); cam.add(key); key.position.set(-120, 160, 60); scene.add(cam);
    const parts = {}, fx = new T3.Group(), deco = new T3.Group(), mk = new T3.Group(), hv = new T3.Group(); scene.add(fx, deco, mk, hv); let after = null;
    let dirty = true, alive = true, tween = null, anim = null;
    const redraw = () => { dirty = true; };
    ctl.addEventListener('change', redraw);
    const size = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); redraw(); };
    const ro = new ResizeObserver(size); ro.observe(host); size();
    const loop = t => { if (!alive) return; requestAnimationFrame(loop); if (!host.isConnected) return;
      if (tween) { const k = Math.min(1, (t - tween.t0) / tween.ms), e = 1 - Math.pow(1 - k, 3); cam.position.lerpVectors(tween.p0, tween.p1, e); ctl.target.lerpVectors(tween.q0, tween.q1, e); if (k >= 1) tween = null; dirty = true; }
      if (anim) { anim(t); dirty = true; }
      if (ctl.update()) dirty = true;
      if (dirty) { dirty = false; ren.render(scene, cam); if (after) after(); } };
    requestAnimationFrame(loop);
    const mesh = (k, mat, id) => { const n = id || k; if (parts[n]) { scene.remove(parts[n]); parts[n].material.dispose(); } const m = new T3.Mesh(geo(k), mat); m.name = n; parts[n] = m; scene.add(m); redraw(); return m; };
    const api = {
      parts, scene, cam, ctl, redraw, el: ren.domElement,
      solid: (k, col, o = {}) => mesh(k, solidMat(Object.assign({color: col}, o))),
      glass: (k, col = '#ffffff', a = .03, r = .5) => { const m = mesh(k, glassMat(col, a, r)); m.renderOrder = 5; m.userData.glass = 1; return m; },
      paint: (k, fn) => { const g = geo(k), n = g.attributes.position.count, c = new Float32Array(n * 3), p = g.attributes.position.array, l = g.userData.lab; for (let i = 0; i < n; i++) { const q = fn(l ? l[i] : 0, p[i * 3], -p[i * 3 + 2], p[i * 3 + 1]); c[i * 3] = q[0]; c[i * 3 + 1] = q[1]; c[i * 3 + 2] = q[2]; }
        const g2 = g; g2.setAttribute('color', new T3.BufferAttribute(c, 3)); return mesh(k, solidMat({color: 0xffffff, vertexColors: true})); },
      paintV: (k, fn) => { const g = geo(k), n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const q = fn(i); c[i * 3] = q[0]; c[i * 3 + 1] = q[1]; c[i * 3 + 2] = q[2]; } g.setAttribute('color', new T3.BufferAttribute(c, 3)); return mesh(k, solidMat({color: 0xffffff, vertexColors: true})); },
      lines: (k, col, op = .4) => { const n = 't:' + k; if (parts[n]) scene.remove(parts[n]); const m = new T3.LineSegments(trkGeo(k), new T3.LineBasicMaterial({color: col, transparent: true, opacity: op, depthWrite: false, blending: T3.AdditiveBlending})); m.name = n; m.renderOrder = 3; parts[n] = m; scene.add(m); redraw(); return m; },
      drop: k => { if (parts[k]) { scene.remove(parts[k]); parts[k].material.dispose(); delete parts[k]; redraw(); } },
      clear: () => { Object.keys(parts).forEach(api.drop); fx.clear(); deco.clear(); mk.clear(); hv.clear(); anim = null; },
      has: k => !!parts[k], geo, seamInto(grp, k, lab, w, col, op, key, cuts) { const m = new T3.Mesh(seam(k, lab, w, key, cuts), new T3.MeshBasicMaterial({color: col, transparent: true, opacity: op, side: T3.DoubleSide, depthWrite: false})); m.renderOrder = 2; grp.add(m); redraw(); return m; },
      hullInto(grp, k, w, col, op = 1, on) { let q = geo(k); if (on) { const ix = q.index.array, n = []; for (let i = 0; i < ix.length; i += 3) if (on[ix[i]] && on[ix[i + 1]] && on[ix[i + 2]]) n.push(ix[i], ix[i + 1], ix[i + 2]); const h = new T3.BufferGeometry(); h.setAttribute('position', q.attributes.position); h.setAttribute('normal', q.attributes.normal); h.setIndex(n); q = h; } const m = new T3.Mesh(q, hullMat(col, w, op)); m.renderOrder = 1; grp.add(m); redraw(); return m; },
      /* light up the vertices where on(i) is true */
      fillInto(grp, k, on, col, op) { const g = geo(k), ix = g.index.array, n = on ? [] : null; if (on) for (let i = 0; i < ix.length; i += 3) if (on[ix[i]] && on[ix[i + 1]] && on[ix[i + 2]]) n.push(ix[i], ix[i + 1], ix[i + 2]); const q = new T3.BufferGeometry(); q.setAttribute('position', g.attributes.position); q.setAttribute('normal', g.attributes.normal); q.setIndex(on ? n : g.index); const m = new T3.Mesh(q, new T3.MeshBasicMaterial({color: col, transparent: true, opacity: op, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2})); m.renderOrder = 1; grp.add(m); redraw(); return m; },
      linesInto(grp, k, col, op) { const m = new T3.LineSegments(trkGeo(k), new T3.LineBasicMaterial({color: col, transparent: true, opacity: op, depthWrite: false, depthTest: false, blending: T3.AdditiveBlending})); m.renderOrder = 4; grp.add(m); redraw(); return m; },
      deco, mk, hv, set after(f) { after = f; redraw(); }, project(v) { const q = v.clone().project(cam); return [(q.x + 1) / 2 * host.clientWidth, (1 - q.y) / 2 * host.clientHeight, q.z]; }, V,
      trkMid(k) { const p = trkGeo(k).attributes.position.array, n = p.length / 3, o = [0, 0, 0]; let c = 0; for (let i = 0; i < n; i += 7) { o[0] += p[i * 3]; o[1] += p[i * 3 + 1]; o[2] += p[i * 3 + 2]; c++; } o.forEach((_, j) => { o[j] /= c; }); let b = 0, m = 1e9; for (let i = 0; i < n; i += 3) { const d = Math.hypot(p[i * 3] - o[0], p[i * 3 + 1] - o[1], p[i * 3 + 2] - o[2]); if (d < m) { m = d; b = i; } } return new T3.Vector3(p[b * 3], p[b * 3 + 1], p[b * 3 + 2]); },
      /* view: centre in brain mm, height to fit, direction from [left-right, front-back, up] */
      look(c, h, dir = [-1, .55, .25], ms = 900) { const q1 = V(c), d = new T3.Vector3(dir[0], dir[2], -dir[1]).normalize(), dist = h / 2 / Math.tan(cam.fov * Math.PI / 360) * Math.max(1, 1.05 / Math.max(.35, cam.aspect) * .62 + .3), p1 = q1.clone().addScaledVector(d, dist);
        if (!ms || matchMedia('(prefers-reduced-motion:reduce)').matches) { cam.position.copy(p1); ctl.target.copy(q1); ctl.update(); redraw(); return; }
        tween = {t0: performance.now(), ms, p0: cam.position.clone(), p1, q0: ctl.target.clone(), q1}; },
      get eye() { return (tween ? tween.p1 : cam.position).clone(); },
      pan(c, h, ms = 800) { const d = cam.position.clone().sub(ctl.target).normalize(); api.look(c, h, [d.x, -d.z, d.y], ms); },
      pick(ev, noLines) { const r = ren.domElement.getBoundingClientRect(), m = new T3.Vector2((ev.clientX - r.left) / r.width * 2 - 1, -(ev.clientY - r.top) / r.height * 2 + 1), rc = new T3.Raycaster(); rc.setFromCamera(m, cam); rc.params.Line = {threshold: 1.6};
        let hit = rc.intersectObjects(Object.values(parts).filter(o => o.isMesh && !o.userData.glass), false)[0]; if (!noLines) { const ln = rc.intersectObjects(Object.values(parts).filter(o => o.isLineSegments && o.material.opacity > .05), false)[0]; if (ln && (!hit || ln.distance < hit.distance + 1.5)) return {k: ln.object.name, line: 1, mm: [ln.point.x, -ln.point.z, ln.point.y]}; } if (!hit) return null;
        const g = hit.object.geometry, lab = g.userData.lab ? g.userData.lab[hit.face.a] : 0; return {k: hit.object.name, lab, v: hit.face.a, mm: [hit.point.x, -hit.point.z, hit.point.y]}; },
      fx,
      /* a route = list of {p:[mm points], dash} ; runs light pulses along it */
      route(segs, col, marks = []) {
        fx.clear(); const all = [];
        segs.forEach(s => { const pts = s.p.map(V); all.push(...pts); if (s.dash) { const g = new T3.BufferGeometry().setFromPoints(new T3.CatmullRomCurve3(pts).getPoints(60)), l = new T3.Line(g, new T3.LineDashedMaterial({color: col, dashSize: 3, gapSize: 2.4, transparent: true, opacity: .9})); l.computeLineDistances(); fx.add(l); }
          else fx.add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts), Math.max(40, pts.length * 4), .75, 7), new T3.MeshBasicMaterial({color: col, transparent: true, opacity: .95}))); });
        const curve = new T3.CatmullRomCurve3(all, false, 'centripetal'), L = curve.getLength(), N = Math.max(3, Math.round(L / 95)), bl = [];
        const cv = document.createElement('canvas'); cv.width = cv.height = 64; const x = cv.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.25, 'rgba(255,255,255,.75)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
        const tex = new T3.CanvasTexture(cv);
        for (let i = 0; i < N; i++) { const s = new T3.Sprite(new T3.SpriteMaterial({map: tex, transparent: true, depthWrite: false, depthTest: false, blending: T3.AdditiveBlending})); s.scale.setScalar(9); s.renderOrder = 9; bl.push(s); fx.add(s); }
        const still = matchMedia('(prefers-reduced-motion:reduce)').matches, place = t => bl.forEach((s, i) => s.position.copy(curve.getPointAt(((t / (L * 11)) + i / N) % 1)));
        place(0); api.play = on => { anim = on && !still ? place : null; redraw(); }; api.play(true);
        const pts = curve.getSpacedPoints(600); api.at = z => { let b = pts[0], m = 1e9; for (const p of pts) { const d = Math.abs(p.y - z); if (d < m) { m = d; b = p; } } return [b.x, -b.z, b.y]; };
        api.dots = marks.map((z, i) => { const m = new T3.Mesh(new T3.SphereGeometry(1.7, 18, 12), new T3.MeshBasicMaterial({color: 0xffffff})); m.position.copy(V(api.at(z))); m.renderOrder = 8; fx.add(m); return m; }); redraw(); },
      dispose() { alive = false; ro.disconnect(); ctl.dispose(); ren.dispose(); ren.domElement.remove(); }};
    return api;
  }
  return {load, make, get man() { return data && data.man; }};
})();
