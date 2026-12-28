/* ========== 4. 가구 그림: 3D 모형을 위에서 찍어 평면도에, 비스듬히 찍어 목록에 쓴다 ==========
   안 되는 기기에서는 선 그림으로 자동으로 바뀐다. */
KIND.boxy || (CATALOG.push({ kind: 'boxy', cat: 'mine', name: '네모 가구', w: 1000, d: 500, h: 800, color: '#cbb59a' }, { kind: 'roundy', cat: 'mine', name: '둥근 가구', w: 700, d: 700, h: 700, color: '#cbb59a' }), CATALOG.slice(-2).forEach(c => KIND[c.kind] = c));
ICON2.boxy = q => q.R(0, 0, q.w, q.d, q.color, 14, 1.4) + q.R(q.m * .08, q.m * .08, q.w - q.m * .16, q.d - q.m * .16, q.lt, 8, .7);
ICON2.roundy = q => `<ellipse cx="${q.w / 2}" cy="${q.d / 2}" rx="${q.w / 2}" ry="${q.d / 2}" fill="${q.color}" ${q.L} stroke-width="1.4"/>`;
MODEL3.boxy = q => q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, .012); MODEL3.roundy = q => q.loft([[0, q.W / 2 - .01, q.D / 2 - .01], [.01, q.W / 2, q.D / 2], [q.H - .012, q.W / 2, q.D / 2], [q.H, q.W / 2 - .012, q.D / 2 - .012], [q.H, .001, .001]], 0, 0, 0, q.base, 48);
let SP = null; const sprites = new Map(), jobs = []; let jobT = 0;
function spInit() { // 그림 찍는 작은 스튜디오
  if (SP !== null) return SP; try {
    const T = THREE, r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.outputColorSpace = T.SRGBColorSpace; r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = .82; r.setPixelRatio(1); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap; r.setClearColor(0, 0);
    const s = new T.Scene(); s.environment = env3(T, r); const sun = new T.DirectionalLight(0xfff1de, 2.6), hemi = new T.HemisphereLight(0xf4f7ff, 0xd9cdbd, .75); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0006; sun.shadow.normalBias = .012; s.add(sun, sun.target, hemi);
    const gd = new T.Mesh(new T.PlaneGeometry(30, 30).rotateX(-Math.PI / 2), new T.ShadowMaterial({ opacity: .24 })); gd.receiveShadow = true; s.add(gd);
    SP = { T, r, s, sun, gd, top: new T.OrthographicCamera(-1, 1, 1, -1, .01, 20), per: new T.PerspectiveCamera(24, 4 / 3, .05, 60) };
    r.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); SP = false; });
  } catch (e) { SP = false; } return SP;
}
const plainItem = it => ({ ...it, x: 0, y: 0, rot: 0, flip: false, elev: 0 });
function spModel(it) { const g = furniture3D(SP.T, plainItem(it)); g.traverse(n => { if (n.isMesh) { n.castShadow = n.receiveShadow = true; } }); SP.s.add(g); g.updateMatrixWorld(true); const b = new SP.T.Box3().setFromObject(g); return { g, b }; }
function spClean(g) { SP.s.remove(g); const w = new SP.T.Group(); w.add(g); clearGroup(w); }
function spSun(b, dir) { const c = b.getCenter(new SP.T.Vector3()), r = b.getSize(new SP.T.Vector3()).length() / 2 + .3, l = SP.sun, s = l.shadow.camera; l.position.copy(c).addScaledVector(dir, r + 6); l.target.position.copy(c); s.left = s.bottom = -r; s.right = s.top = r; s.near = .5; s.far = 2 * r + 10; s.updateProjectionMatrix(); }
/* 위에서 본 그림. 평면에 놓이는 크기(mm)와 함께 돌려준다 */
function shotTop(it, q) {
  const { T, r, s, top, gd } = SP, { g, b } = spModel(it), w = it.w / 1000, d = it.d / 1000, x0 = Math.min(-w / 2, Math.max(b.min.x, -w)) - .02, x1 = Math.max(w / 2, Math.min(b.max.x, w)) + .02, z0 = Math.min(-d / 2, Math.max(b.min.z, -d * 1.6)) - .02, z1 = Math.max(d / 2, Math.min(b.max.z, d * 1.6)) + .02, W = x1 - x0, H = z1 - z0, k = Math.min(q * 1000, 900 / Math.max(W, H)), pw = Math.max(8, Math.round(W * k)), ph = Math.max(8, Math.round(H * k));
  gd.visible = false; spSun(b, new T.Vector3(-.34, 1, -.26).normalize()); r.setSize(pw, ph, false); top.left = -W / 2; top.right = W / 2; top.top = H / 2; top.bottom = -H / 2; top.position.set((x0 + x1) / 2, b.max.y + 2, (z0 + z1) / 2); top.up.set(0, 0, -1); top.lookAt((x0 + x1) / 2, 0, (z0 + z1) / 2); top.far = b.max.y + 6; top.updateProjectionMatrix(); r.render(s, top); spClean(g);
  const pad = flat(it) ? 0 : Math.round(60 * k / 1000), c = document.createElement('canvas'); c.width = pw + pad * 2; c.height = ph + pad * 2; const x = c.getContext('2d'); if (pad) { x.shadowColor = 'rgba(45,30,18,.5)'; x.shadowBlur = pad * .8; x.shadowOffsetY = pad * .12; } x.drawImage(r.domElement, pad, pad); const mm = 1000 / k;
  return { c, w: it.w, d: it.d, x0: x0 * 1000 - pad * mm, y0: z0 * 1000 - pad * mm, pw: c.width * mm, ph: c.height * mm };
}
/* 비스듬히 본 그림 (목록용) */
function shotCard(it, cv) {
  const { T, r, s, per, gd } = SP, { g, b } = spModel(it), W = cv.width, H = cv.height, c = b.getCenter(new T.Vector3()); gd.visible = true; spSun(b, new T.Vector3(-.5, 1, .42).normalize()); r.setSize(W, H, false); per.aspect = W / H; per.updateProjectionMatrix();
  const thin = Math.min(it.w, it.d) < 160 && it.h > 700, dir = new T.Vector3(thin ? .3 : -.62, thin ? .35 : .66, 1).normalize(), v = new T.Vector3(); let R = 4; for (let i = 0; i < 10; i++) { per.position.copy(c).addScaledVector(dir, R); per.lookAt(c); per.updateMatrixWorld(); let m = 0; [b.min, b.max].forEach(p => [b.min, b.max].forEach(q => [b.min, b.max].forEach(u => { v.set(p.x, q.y, u.z).project(per); m = Math.max(m, Math.abs(v.x) / .86, Math.abs(v.y) / .84); }))); R *= clamp(m, .5, 2); } per.position.copy(c).addScaledVector(dir, R); per.lookAt(c);
  r.render(s, per); spClean(g); const x = cv.getContext('2d'); x.clearRect(0, 0, W, H); x.drawImage(r.domElement, 0, 0);
}
/* 선 그림 (실사를 끄거나 아직 못 찍었을 때) */
function lineShot(it, key) {
  const pad = Math.max(it.w, it.d) * .06 + (it.kind.startsWith('dine') || /^door/.test(it.kind) || it.kind === 'vanity' ? 480 : 40), k = Math.min(.3, 900 / (Math.max(it.w, it.d) + pad * 2)), W = Math.round((it.w + pad * 2) * k), H = Math.round((it.d + pad * 2) * k), im = new Image(), e = { c: null, w: it.w, d: it.d, x0: -it.w / 2 - pad, y0: -it.d / 2 - pad, pw: it.w + pad * 2, ph: it.d + pad * 2, line: true };
  cbIt = it; im.onload = () => { e.c = im; need(); }; im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="${SVGNS}" width="${W}" height="${H}" viewBox="${-pad} ${-pad} ${it.w + pad * 2} ${it.d + pad * 2}">${iconSVG(it.kind, it.w, it.d, it.color)}</svg>`); cbIt = null; return e;
}
const spKey = it => [it.kind, Math.round(it.w), Math.round(it.d), Math.round(it.h), (it.mods || '') + (it.open ? 'o' : '') + (it.off ? 'x' : '') + (it.lc || '') + (it.mt || ''), it.color, isTv(it) ? 'v' : ''].join('|'), isTv = it => (SAME[it.kind] || it.kind) === 'tv' && isFinite(it.x) && tvOn6(it), TOPLINE = /^(door|glassW|curtain|blind)/; // 문·커튼은 여닫는 표시가 있는 선 그림이 알아보기 쉽다
function sprite(it, k) {
  const id = spKey(it), photo = S.opt.photo && SP !== false && !TOPLINE.test(it.kind), q = k * DPR > .2 ? .42 : .24, e = sprites.get(id) || {}; if (!sprites.has(id)) sprites.set(id, e);
  if (sprites.size > 260) { const f = sprites.keys().next().value; if (f !== id) sprites.delete(f); }
  if (photo) { if ((e.q || 0) < q && !e.job && !(drag && drag.type === 'rs')) { e.job = true; const cp = { ...it, _tv: isTv(it), _cut: 1 }; addJob(() => { e.job = false; if (!spInit()) return need(); try { e.photo = shotTop(cp, q); e.q = q; } catch (x) { console.error(x); e.q = 9; } need(); }, true); } if (e.photo) return e.photo; for (const [n, v] of sprites) if (v.photo && n.startsWith(it.kind + '|') && n.endsWith(it.color + '|' + (isTv(it) ? 'v' : ''))) return v.photo; }
  if (!e.line) e.line = lineShot(it); return e.line.c ? e.line : null;
}
function addJob(fn, first) { first ? jobs.unshift(fn) : jobs.push(fn); if (!jobT) jobT = setTimeout(runJobs, 16); }
function runJobs() { jobT = 0; const t = performance.now(); while (jobs.length && performance.now() - t < 14) jobs.shift()(); if (jobs.length) jobT = setTimeout(runJobs, drag || two ? 120 : 20); }
/* 목록 카드 그림: 화면에 보일 때만 찍는다 */
const cardIO = 'IntersectionObserver' in window ? new IntersectionObserver(L => L.forEach(e => { const el = e.target; el._see = e.isIntersecting; if (!e.isIntersecting || el._done) return; el._done = true; addJob(() => { if (!el.isConnected) return; if (!el._see) { el._done = false; cardIO.unobserve(el); cardIO.observe(el); return; } if (!spInit()) return; const c = document.createElement('canvas'); c.width = 264; c.height = 198; try { shotCard({ ...el._src, id: 'x', x: 0, y: 0, rot: 0, _peek: 1 }, c); el.querySelector('.pic').replaceChildren(c); cardPics.set(el._key, c); } catch (x) { console.error(el._src.kind, x); } }); }), { rootMargin: '120px' }) : null, cardPics = new Map();
function cardPic(el, src) { el._src = src; el._key = spKey(src); const p = el.querySelector('.pic'), c = cardPics.get(el._key); if (c) { const n = document.createElement('canvas'); n.width = c.width; n.height = c.height; n.getContext('2d').drawImage(c, 0, 0); p.replaceChildren(n); return; } p.innerHTML = cardSVG(src); if (cardIO && SP !== false) cardIO.observe(el); }
