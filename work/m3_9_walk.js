/* ---- 3D 실사판 9: 집 안 걸어 다니기 (사람 눈높이) ----
   끌면 고개 돌리기, 바닥을 톡 누르면 그쪽으로 걷기, 버튼·화살표·WASD·바퀴·두 손가락으로 앞뒤. 벽·붙박이·가구는 못 지나감. */
const WALK3 = { eye: 1.55, r: .2, v: 1.35, turn: 1.6 }; // 눈높이 m, 몸 반지름 m, 걷는 빠르기 m/s, 도는 빠르기 rad/s
const WK3 = { on: false, x: 0, z: 0, yaw: 0, pitch: 0, vf: 0, vs: 0, vt: 0, push: 0, step: [0, 0, 0], held: {}, keys: new Set(), ptr: new Map(), goal: null, solids: null, foot: null, hint: 0 };
const flat4 = v => !v ? [] : typeof v[0] === 'number' ? [v.slice(0, 4)] : v.map(q => q.slice(0, 4));
function solids3() { // 부딪히는 것들: 가운데(m), 반 크기, 방향
  const f = (window.FX3D || {})[S.type.id] || {}, L = [], F = [], toBox = q => { const a = R3.toW(q[0], q[1]), b = R3.toW(q[0] + q[2], q[1] + q[3]); return { x: (a[0] + b[0]) / 2, z: (a[1] + b[1]) / 2, hw: Math.abs(a[0] - b[0]) / 2, hd: Math.abs(a[1] - b[1]) / 2, c: 1, s: 0 }; };
  [f.w, (f.win || []).filter(q => q[0] !== 'D').map(q => q.slice(1)), f.ent, showVar ? f.var : null, f.duct, f.counter, f.isl, f.tall, f.shoe, f.pan, f.tub, f.wc, f.basin, f.sinkv, f.ledge, f.ac, f.boiler].forEach(v => flat4(v).forEach(q => L.push(toBox(q))));
  [f.foot, (f.win || []).filter(q => q[0] === 'D').map(q => q.slice(1))].forEach(v => flat4(v).forEach(q => F.push(toBox(q))));
  S.items.forEach(it => { // 문·커튼처럼 얇은 것, 깔개, 머리 위에 걸린 것은 지나감
    if (it.hidden || FLAT.has(it.kind) || /^door|curtain/.test(it.kind) || Math.min(it.w, it.d) < 200 || (it.elev || 0) > 1700 || (it.elev || 0) + it.h < 150) return;
    const a = it.rot * Math.PI / 180; L.push({ x: M(it.x), z: M(it.y), hw: M(it.w) / 2, hd: M(it.d) / 2, c: Math.cos(a), s: Math.sin(a), item: 1 });
  });
  WK3.solids = L; WK3.foot = F;
}
function sd3(b, x, z) { // 상자까지 거리(안쪽이면 음수)와 밀어낼 방향
  const dx = x - b.x, dz = z - b.z, lx = dx * b.c + dz * b.s, lz = -dx * b.s + dz * b.c, qx = Math.abs(lx) - b.hw, qz = Math.abs(lz) - b.hd; let d, nx, nz;
  if (qx > 0 && qz > 0) { d = Math.hypot(qx, qz); nx = qx / d * Math.sign(lx); nz = qz / d * Math.sign(lz); }
  else if (qx > qz) { d = qx; nx = Math.sign(lx) || 1; nz = 0; } else { d = qz; nx = 0; nz = Math.sign(lz) || 1; }
  return [d, nx * b.c - nz * b.s, nx * b.s + nz * b.c];
}
const inFoot3 = (x, z) => WK3.foot.some(b => sd3(b, x, z)[0] <= .01);
const free3 = (x, z, r) => inFoot3(x, z) && WK3.solids.every(b => sd3(b, x, z)[0] >= (r || WALK3.r) - .002);
function near3(x, z) { // 가구 속이면 가장 가까운 빈자리에서 시작
  if (free3(x, z)) return [x, z];
  for (let r = .1; r < 6; r += .1) for (let i = 0, n = Math.ceil(r * 40); i < n; i++) { const a = i / n * 6.2832, p = [x + Math.cos(a) * r, z + Math.sin(a) * r]; if (free3(...p)) return p; }
  return [x, z];
}
function go3(dx, dz) { // 조금씩 가며 부딪히면 벽을 따라 미끄러짐
  if (!WK3.solids) solids3();
  const n = Math.ceil(Math.hypot(dx, dz) / .04); if (!n) return 0; dx /= n; dz /= n; const x0 = WK3.x, z0 = WK3.z;
  const stuck = WK3.solids.filter(b => sd3(b, WK3.x, WK3.z)[0] < WALK3.r - .01), L = stuck.length ? WK3.solids.filter(b => !stuck.includes(b)) : WK3.solids; // 가구를 몸 위에 놓았을 때는 빠져나올 수 있게
  for (let i = 0; i < n; i++) {
    let x = WK3.x + dx, z = WK3.z + dz;
    for (let k = 0; k < 4; k++) { let hit = false; L.forEach(b => { const [d, nx, nz] = sd3(b, x, z), p = WALK3.r - d; if (p > 1e-4) { x += nx * p; z += nz * p; hit = true; } }); if (!hit) break; }
    if (Math.hypot(x - WK3.x, z - WK3.z) > .12 || !inFoot3(x, z) || L.some(b => sd3(b, x, z)[0] < WALK3.r - .004)) break;
    WK3.x = x; WK3.z = z;
  }
  return Math.hypot(WK3.x - x0, WK3.z - z0);
}
/* 누르고 있으면 계속, 톡 누르면 한 걸음(40cm)이나 한 번 돌기(20°) */
const STEP3 = { f: [0, 1], b: [0, -1], r: [1, 1], l: [1, -1], tl: [2, 1], tr: [2, -1] };
function press3(k) { if (WK3.keys.has(k)) return; WK3.keys.add(k); const q = STEP3[k]; if (q && WK3.step[q[0]] * q[1] < 0) WK3.step[q[0]] = 0; WK3.held[k] = [performance.now(), WK3.x, WK3.z, WK3.yaw, q ? Math.abs(WK3.step[q[0]]) : 0]; if (k !== 'fast') { WK3.goal = null; WK3.push = 0; } }
function release3(k, cancel) {
  if (!WK3.keys.delete(k)) return; const h = WK3.held[k], q = STEP3[k]; delete WK3.held[k]; if (cancel || !h || !q || performance.now() - h[0] > 450) return;
  const [i, dir] = q, full = i === 2 ? .35 : .4, moved = i === 2 ? Math.abs(WK3.yaw - h[3]) : Math.hypot(WK3.x - h[1], WK3.z - h[2]), done = Math.max(0, moved - (h[4] - Math.abs(WK3.step[i]))), max = 1.6; WK3[['vf', 'vs', 'vt'][i]] = 0;
  WK3.step[i] = Math.max(-max, Math.min(max, (WK3.step[i] * dir > 0 ? WK3.step[i] : 0) + dir * Math.max(0, full - done)));
}
const fov3 = () => R3.cam.aspect < 1 ? 76 : 64;
function pose3() { const c = R3.cam, f = fov3(); if (c.fov !== f) { c.fov = f; c.updateProjectionMatrix(); } c.position.set(WK3.x, WALK3.eye, WK3.z); c.rotation.set(WK3.pitch, WK3.yaw, 0, 'YXZ'); }
function walkOn(x, z, yaw) {
  solids3(); [WK3.x, WK3.z] = near3(x, z); Object.assign(WK3, { on: true, yaw, pitch: -.07, vf: 0, vs: 0, vt: 0, push: 0, step: [0, 0, 0], held: {}, goal: null }); WK3.keys.clear(); WK3.ptr.clear(); R3.ctl.enabled = false; pose3(); walkUI(true);
}
function walkOff() { if (!WK3.on) return; WK3.on = false; WK3.keys.clear(); WK3.ptr.clear(); WK3.goal = null; if (WK3.ring) WK3.ring.visible = false; if (R3) R3.ctl.enabled = true; walkUI(); }
function walkUI(hint) {
  const on = WK3.on && S.mode === '3d'; $('walkpad').classList.toggle('show', on); $('bCamEye').classList.toggle('on', on); if (!on) WK3.keys.clear();
  clearTimeout(WK3.hint); $('walkhint').classList.toggle('show', !!(on && hint)); if (on && hint) { if (innerWidth <= 900) hideRightMobile(); WK3.hint = setTimeout(() => $('walkhint').classList.remove('show'), 6000); }
}
function walk3(dt) {
  dt = Math.min(.14, dt); const K = WK3.keys, h = k => K.has(k) ? 1 : 0, fast = h('fast') ? 1.8 : 1;
  let f = h('f') - h('b'), s = h('r') - h('l'), t = h('tl') - h('tr'); if (f && s) { f *= .71; s *= .71; }
  const ease = (a, b) => { const v = a + (b - a) * Math.min(1, dt * 11); return Math.abs(v - b) < .004 ? b : v; };
  WK3.vf = ease(WK3.vf, f * fast); WK3.vs = ease(WK3.vs, s * fast); WK3.vt = ease(WK3.vt, t);
  WK3.yaw += WK3.vt * WALK3.turn * dt; if (f || s || WK3.push) WK3.goal = null;
  const V = WALK3.v * dt, sn = Math.sin(WK3.yaw), cs = Math.cos(WK3.yaw); let a = WK3.vf * V, b = WK3.vs * V;
  if (WK3.push) { const p = Math.sign(WK3.push) * Math.min(Math.abs(WK3.push), V * 2.2); a += p; WK3.push -= p; if (Math.abs(WK3.push) < .002) WK3.push = 0; }
  const take = (i, m) => { const v = WK3.step[i]; if (!v) return 0; const p = Math.sign(v) * Math.min(Math.abs(v), m); WK3.step[i] = Math.abs(v - p) < .002 ? 0 : v - p; return p; };
  a += take(0, V * 1.15); b += take(1, V * 1.15); WK3.yaw += take(2, WALK3.turn * dt * 1.2);
  if (a || b) go3(-sn * a + cs * b, -cs * a - sn * b);
  if (WK3.goal) {
    const g = WK3.goal, dx = g.x - WK3.x, dz = g.z - WK3.z, d = Math.hypot(dx, dz), v = Math.min(d, V * 1.5 * Math.min(1, d / .5 + .2)), m = d > .02 ? go3(dx / d * v, dz / d * v) : 0;
    g.slow = m < v * .25 ? (g.slow || 0) + dt : 0; if (d <= .03 || g.slow > .25) WK3.goal = null;
  }
  if (WK3.ring) WK3.ring.visible = !!WK3.goal;
  pose3();
}
function tap3(cx, cy) { // 누른 바닥으로 걷기. 벽이나 하늘을 누르면 그쪽으로 몇 걸음
  const r = R3.renderer.domElement.getBoundingClientRect(), c = R3.cam; c.updateMatrixWorld();
  const p = V3((cx - r.left) / r.width * 2 - 1, 1 - (cy - r.top) / r.height * 2, .5).unproject(c).sub(c.position), l = Math.hypot(p.x, p.z) || 1; let d = p.y < 0 ? l * WALK3.eye / -p.y : 9; d = Math.min(d, p.y < -.02 * l ? 9 : 2);
  WK3.push = 0; WK3.step = [0, 0, 0]; WK3.goal = { x: c.position.x + p.x / l * d, z: c.position.z + p.z / l * d };
  if (!WK3.ring) { const T = THREE; WK3.ring = new T.Mesh(new T.RingGeometry(.1, .15, 36).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0xb5563a, transparent: true, opacity: .8, depthWrite: false })); WK3.ring.position.y = .03; R3.scene.add(WK3.ring); }
  WK3.ring.position.set(WK3.goal.x, .03, WK3.goal.z); WK3.ring.visible = true;
}
function bindWalk3(cv) {
  const P = WK3.ptr, gap = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }; let moved = false, d0 = 0;
  cv.addEventListener('pointerdown', e => {
    if (!WK3.on || (e.pointerType === 'mouse' && e.button > 0)) return; if (e.isPrimary) { P.clear(); moved = false; } if (P.size > 1) return;
    try { cv.setPointerCapture(e.pointerId); } catch (x) {} P.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY }); if (P.size === 2) { moved = true; d0 = gap(); }
  });
  cv.addEventListener('pointermove', e => {
    const p = P.get(e.pointerId); if (!WK3.on || !p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y;
    if (!moved && Math.hypot(e.clientX - p.sx, e.clientY - p.sy) < (e.pointerType === 'mouse' ? 4 : 8)) return; moved = true; p.x = e.clientX; p.y = e.clientY;
    if (P.size === 2) { const d = gap(); WK3.push = Math.max(-2, Math.min(2, WK3.push + (d - d0) * .012)); d0 = d; return; }
    const k = R3.cam.fov * Math.PI / 180 / cv.clientHeight * (e.pointerType === 'mouse' ? 1.2 : 1.6); WK3.yaw += dx * k; WK3.pitch = Math.max(-1.25, Math.min(1.1, WK3.pitch + dy * k)); // 화면을 손으로 잡아 끄는 느낌
  });
  const up = e => { const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); if (WK3.on && e.type === 'pointerup' && !moved) tap3(e.clientX, e.clientY); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { if (!WK3.on) return; e.preventDefault(); const u = e.deltaMode ? 30 : 1; WK3.push = Math.max(-2, Math.min(2, WK3.push - e.deltaY * u * .003)); }, { passive: false });
}
const KEY3 = { ArrowUp: 'f', KeyW: 'f', ArrowDown: 'b', KeyS: 'b', ArrowLeft: 'tl', ArrowRight: 'tr', KeyQ: 'tl', KeyE: 'tr', KeyA: 'l', KeyD: 'r', ShiftLeft: 'fast', ShiftRight: 'fast' };
function keys3() { // 걷는 동안 화살표는 가구가 아니라 사람을 움직임
  addEventListener('keydown', e => { const k = KEY3[e.code]; if (!k || !WK3.on || S.mode !== '3d' || e.ctrlKey || e.metaKey || e.altKey || /^(input|textarea|select)$/i.test(e.target.tagName || '')) return; press3(k); if (k !== 'fast') { e.preventDefault(); e.stopPropagation(); } }, true);
  addEventListener('keyup', e => { const k = KEY3[e.code]; if (k) release3(k); }, true); addEventListener('blur', () => WK3.keys.clear());
  $('walkpad').querySelectorAll('button').forEach(b => {
    const k = b.dataset.w, off = e => { release3(k, e.type !== 'pointerup' && e.type !== 'keyup'); b.classList.remove('hold'); };
    b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) {} press3(k); b.classList.add('hold'); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => b.addEventListener(n, off)); b.addEventListener('contextmenu', e => e.preventDefault());
    b.addEventListener('keydown', e => { if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); e.stopPropagation(); press3(k); } }); b.addEventListener('keyup', off); b.addEventListener('blur', off);
  });
}
