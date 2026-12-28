/* ========== 3. 손동작: 손가락·애플펜슬·트랙패드·키보드 ==========
   한 손가락: 가구 끌기 / 빈 곳 밀기.  두 손가락: 벌려 확대, 가구 위에서 비틀어 회전.  두 손가락 톡: 되돌리기.  세 손가락 톡: 다시 하기. */
const ptrs = new Map(); let drag = null, two = null, maxN = 0, t0 = 0, lpT = null, lastTap = { t: 0 }, penSeen = store.get('pen', false);
const memoTool = { c: '#c2402f', w: 2.6, erase: false }, snap10 = v => S.opt.snap ? Math.round(v / 10) * 10 : Math.round(v);
const local = e => { const r = cT.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };

function pickAt(x, y, touch) { // 손끝에서 가장 가까운 가구. 작은 가구는 여유를 준다
  const k = S.view.k, slack = touch ? 14 : 4; let on = null, near = null, nd = slack + .01;
  [...S.items].sort(byLayer).forEach(it => {
    if (it.hidden) return; const c = toScreen(it.x, it.y), a = -it.rot * Math.PI / 180, dx = x - c.x, dy = y - c.y, lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a), d = Math.hypot(Math.max(0, Math.abs(lx) - it.w * k / 2), Math.max(0, Math.abs(ly) - it.d * k / 2)), small = Math.max(it.w, it.d) * k < 46;
    if (d === 0) { on = it; if (small) { near = it; nd = 0; } } else if (d < nd && (small || !on)) { near = it; nd = d; }
  });
  if (!on) return near; return near && near !== on && Math.max(near.w, near.d) * k < 46 && Math.max(on.w, on.d) * k > 90 && nd < 9 ? near : on;
}
const hitHandle = (p, touch) => handles.map(h => ({ h, d: Math.hypot(h.x - p.x, h.y - p.y) })).filter(q => q.d < (touch ? 25 : 14)).sort((a, b) => a.d - b.d).map(q => q.h)[0];
function select(ids, quiet) { S.sel = ids; need(); placeMini(); if (!quiet) { panelSel(); mark3(); } }

function begin(e) {
  const p = local(e), touch = e.pointerType !== 'mouse', w = toWorld(e.clientX, e.clientY), base = { touch, sx: p.x, sy: p.y, ex: p.x, ey: p.y, cx: e.clientX, cy: e.clientY, before: snap() };
  if (e.pointerType === 'pen' && !penSeen) { penSeen = true; store.set('pen', true); }
  const pan = () => ({ ...base, type: 'pan', vx: S.view.x, vy: S.view.y });
  if (e.button === 1 || e.button === 2) return drag = pan();
  if (S.tool === 'memo') { if (e.pointerType === 'touch' && penSeen) return drag = pan(); if (memoTool.erase) { drag = { ...base, type: 'erase' }; eraseAt(w); return; } S.live = { c: memoTool.c, w: Math.round(memoTool.w / S.view.k), p: [Math.round(w.x), Math.round(w.y)] }; return drag = { ...base, type: 'ink', id: e.pointerId }; }
  if (S.tool === 'measure') { const s = snapPoint(w); S.live = { x1: s.x, y1: s.y, x2: s.x, y2: s.y }; return drag = { ...base, type: 'measure' }; }
  const h = !S.tool && hitHandle(p, touch), it0 = one();
  if (h && it0) { const a = it0.rot * Math.PI / 180, hx = (h.sx || 0) * it0.w / 2, hy = (h.sy || 0) * it0.d / 2; return drag = { ...base, type: h.h, it: it0, st: { ...it0 }, h, gx: it0.x + hx * Math.cos(a) - hy * Math.sin(a) - w.x, gy: it0.y + hx * Math.sin(a) + hy * Math.cos(a) - w.y, ride: rideOf([it0]), a0: Math.atan2(w.y - it0.y, w.x - it0.x) }; }
  const it = pickAt(p.x, p.y, touch);
  if (!it) return drag = S.tool === 'multi' ? { ...base, type: 'lasso' } : pan();
  if (it.lock) return drag = { ...pan(), tapItem: it };
  drag = { ...base, type: 'move', it, wx: w.x, wy: w.y, ...grab(S.sel.includes(it.id) ? selItems().filter(i => !i.lock && !i.hidden) : [it]) };
  if (touch) { clearTimeout(lpT); lpT = setTimeout(() => { if (drag && drag.type === 'move' && !drag.moved && ptrs.size === 1) { drag.long = true; setTool('multi'); if (!S.sel.includes(it.id)) select([...S.sel, it.id]); toast('여러 개 고르기: 더 고를 가구를 톡톡 누르세요', 2600); } }, 520); }
}
const grab = own => { const grp = [...own, ...riding(rideOf(own))]; return { grp, st: grp.map(i => ({ x: i.x, y: i.y, rot: i.rot, elev: i.elev })), box: own.length > 1 || square(own[0]) ? bboxAll(own) : null }; }; // 옮길 가구 + 그 위에 올려 둔 것
function moveBy(grp, st, box, dx, dy) { // 10mm 단위 + 붙기
  dx = snap10(st[0].x + dx) - st[0].x; dy = snap10(st[0].y + dy) - st[0].y; let g = null;
  if (S.opt.snap && box) { const s = snapBox({ x1: box.x1 + dx, y1: box.y1 + dy, x2: box.x2 + dx, y2: box.y2 + dy }, grp.map(i => i.id)); dx += s.dx; dy += s.dy; g = s.g; }
  grp.forEach((i, n) => { i.x = Math.round((st[n].x + dx) * 10) / 10; i.y = Math.round((st[n].y + dy) * 10) / 10; }); grp.forEach(i => { if ((KIND[i.kind] || {}).sit === 1) autoElev(i); }); return g;
}
function moveOne(e) {
  const d = drag; if (!d) return; const p = local(e), w = toWorld(e.clientX, e.clientY); d.ex = p.x; d.ey = p.y;
  if (!d.moved && Math.hypot(e.clientX - d.cx, e.clientY - d.cy) < (d.touch ? 7 : 3) && !['ink', 'erase', 'measure'].includes(d.type)) return;
  if (!d.moved) { d.moved = true; clearTimeout(lpT); if (d.type === 'move' && !S.sel.includes(d.it.id)) select([d.it.id]); hideMini(); }
  if (d.type === 'pan') { S.view.x = d.vx + e.clientX - d.cx; S.view.y = d.vy + e.clientY - d.cy; S.autoFit = false; nudge(); placeMini(); return; }
  if (d.type === 'ink') { const L = e.getCoalescedEvents ? e.getCoalescedEvents() : []; (L.length ? L : [e]).forEach(q => { const v = toWorld(q.clientX, q.clientY), a = S.live.p, n = a.length; if (Math.hypot(v.x - a[n - 2], v.y - a[n - 1]) * S.view.k > 1.3) a.push(Math.round(v.x), Math.round(v.y)); }); return need(); }
  if (d.type === 'erase') return eraseAt(w);
  if (d.type === 'measure') { const s = snapPoint(w, { x: S.live.x1, y: S.live.y1 }); S.live.x2 = s.x; S.live.y2 = s.y; return need(); }
  if (d.type === 'move') { d.guide = moveBy(d.grp, d.st, d.box, w.x - d.wx, w.y - d.wy); live3(d.grp); return need(); }
  if (d.type === 'rs') {
    const it = d.it, s = d.st, a = s.rot * Math.PI / 180, c = Math.cos(a), n = Math.sin(a), { sx, sy } = d.h, ox = s.x - sx * s.w / 2 * c + sy * s.d / 2 * n, oy = s.y - sx * s.w / 2 * n - sy * s.d / 2 * c, X = w.x + d.gx - ox, Y = w.y + d.gy - oy;
    it.w = Math.max(50, snap10(sx * (X * c + Y * n))); it.d = Math.max(50, snap10(sy * (-X * n + Y * c))); if (it.kind === 'walltv') { it.w = s.w; it.d = s.d; } it.x = ox + sx * it.w / 2 * c - sy * it.d / 2 * n; it.y = oy + sx * it.w / 2 * n + sy * it.d / 2 * c; live3([it], true); panelLive(); return need();
  }
  if (d.type === 'rot') { let r = d.st.rot + (Math.atan2(w.y - d.it.y, w.x - d.it.x) - d.a0) * 180 / Math.PI; const q = Math.round(r / 45) * 45; r = Math.abs(r - q) < 6 ? q : Math.round(r / 5) * 5; d.it.rot = ((r % 360) + 360) % 360; carry(d.ride); live3([d.it, ...riding(d.ride)]); panelLive(); return need(); }
  need();
}
function eraseAt(w) { const r = 13 / S.view.k, n = S.memo.length; S.memo = S.memo.filter(s => { for (let i = 0; i < s.p.length; i += 2) if (Math.hypot(s.p[i] - w.x, s.p[i + 1] - w.y) < r + s.w / 2) return false; return true; }); if (S.memo.length !== n) need(); }
function cancelOne() { // 두 번째 손가락이 닿으면 하던 것은 없던 일로
  clearTimeout(lpT); const d = drag; drag = null; S.live = null; if (!d) return; if (d.type === 'move' && d.moved) { d.grp.forEach((i, n) => Object.assign(i, d.st[n])); live3(d.grp); } if (d.type === 'rs' || d.type === 'rot') { Object.assign(d.it, d.st); unride(d.ride); live3([d.it], true); } if (d.type === 'erase') S.memo = JSON.parse(d.before).m; need();
}
function beginTwo() {
  const [a, b] = [...ptrs.values()], r = cT.getBoundingClientRect(), m = { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top }, it = one(); let on = false;
  if (it && !it.lock && !S.tool) { const q = bbox(it), p1 = toScreen(q.x1, q.y1), p2 = toScreen(q.x2, q.y2), pad = 34, inn = p => p.x - r.left > p1.x - pad && p.x - r.left < p2.x + pad && p.y - r.top > p1.y - pad && p.y - r.top < p2.y + pad; on = inn(a) && inn(b); }
  two = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, a: Math.atan2(b.y - a.y, b.x - a.x), m, view: { ...S.view }, it: on ? it : null, st: on && { ...it }, ride: on ? rideOf([it]) : [], before: snap(), sum: 0 };
}
function moveTwo() {
  const [a, b] = [...ptrs.values()], r = cT.getBoundingClientRect(), d = Math.hypot(a.x - b.x, a.y - b.y) || 1, m = { x: (a.x + b.x) / 2 - r.left, y: (a.y + b.y) / 2 - r.top }; two.sum = Math.max(...[...ptrs.values()].map(p => p.far)); if (two.sum < 10 && !two.go) return; two.go = true; hideMini();
  if (two.it) { // 고른 가구 비틀기 + 옮기기
    let an = (Math.atan2(b.y - a.y, b.x - a.x) - two.a) * 180 / Math.PI, r2 = two.st.rot + an; const q = Math.round(r2 / 90) * 90; r2 = Math.abs(((r2 - q + 540) % 360) - 180) < 8 ? q : Math.round(r2 / 5) * 5; two.it.rot = ((r2 % 360) + 360) % 360; two.it.x = two.st.x; two.it.y = two.st.y; moveBy([two.it], [two.st], square(two.it) ? bbox(two.it) : null, (m.x - two.m.x) / S.view.k, (m.y - two.m.y) / S.view.k); carry(two.ride); live3([two.it, ...riding(two.ride)]); panelLive(); return need();
  }
  const v = two.view, k = clamp(v.k * d / two.d, KMIN, KMAX); S.view = { k, x: m.x - (two.m.x - v.x) * k / v.k, y: m.y - (two.m.y - v.y) * k / v.k }; S.autoFit = false; nudge(); placeMini();
}
function tapOne(e, d) {
  const p = local(e), now = performance.now(), dbl = now - lastTap.t < 330 && Math.hypot(p.x - lastTap.x, p.y - lastTap.y) < 28; lastTap = { t: dbl ? 0 : now, x: p.x, y: p.y };
  if (S.tool === 'measure') { const i = S.measPos ? S.measPos.findIndex(q => q && Math.hypot(q.x - p.x, q.y - p.y) < 30) : -1; if (i >= 0) { const b = snap(); S.measures.splice(i, 1); commit(b); toast('잰 줄을 지웠어요', 1200); } return; }
  const it = d.tapItem || pickAt(p.x, p.y, d.touch);
  if (S.tool === 'multi') { if (it) select(S.sel.includes(it.id) ? S.sel.filter(i => i !== it.id) : [...S.sel, it.id]); ctxBar(); return; }
  const bl = !S.tool && d.type !== 'rs' && d.type !== 'rot' && bulbAt(p.x, p.y, d.touch); if (bl && (!it || bl.d < 15 && !S.sel.includes(it.id))) { if (!dbl) setRoom(bl.n, !roomOn(bl.n), true); return; }
  const f = !S.tool && d.type !== 'rs' && d.type !== 'rot' && fixAt(p.x, p.y, d.touch); if (f && (!it || f.exact && pickAt(p.x, p.y, false) !== it)) { if (!dbl) { if (S.sel.length) select([]); flipFix(f.n); } return; }
  if (it) { select([it.id]); if (dbl) openTab('edit'); return; }
  if (S.sel.length) { select([]); return; }
  if (dbl) { const near = S.view.k < (S.fitK || 0) * 1.25; if (near) { const k = clamp(S.view.k * 2.4, KMIN, KMAX), f = k / S.view.k; flyTo({ k, x: p.x - (p.x - S.view.x) * f, y: p.y - (p.y - S.view.y) * f }); } else flyFit(); }
}
function endOne(e) {
  clearTimeout(lpT); const d = drag; drag = null; if (!d) return; if (e.type === 'pointercancel') { drag = d; cancelOne(); return; }
  if (d.type === 'ink') { const s = S.live; S.live = null; if (s && s.p.length >= 2) S.memo.push(s); commit(d.before); return need(); }
  if (d.type === 'erase') { commit(d.before); return need(); }
  if (d.type === 'measure') { const m = S.live; S.live = null; if (m && Math.hypot(m.x2 - m.x1, m.y2 - m.y1) > 40) { S.measures.push({ x1: Math.round(m.x1), y1: Math.round(m.y1), x2: Math.round(m.x2), y2: Math.round(m.y2) }); commit(d.before); } else tapOne(e, d); return need(); }
  if (d.type === 'lasso' && d.moved) { const a = toWorld(e.clientX, e.clientY), r = cT.getBoundingClientRect(), b = toWorld(d.sx + r.left, d.sy + r.top), x1 = Math.min(a.x, b.x), x2 = Math.max(a.x, b.x), y1 = Math.min(a.y, b.y), y2 = Math.max(a.y, b.y); select([...new Set([...S.sel, ...S.items.filter(i => !i.hidden && i.x > x1 && i.x < x2 && i.y > y1 && i.y < y2).map(i => i.id)])]); ctxBar(); return need(); }
  if (!d.moved) { if (!d.long) tapOne(e, d); return need(); }
  if (d.type !== 'pan') { commit(d.before); sync3(); panelSel(true); } placeMini(); need();
}
function bindStage() {
  const c = cT; c.addEventListener('contextmenu', e => e.preventDefault());
  c.addEventListener('pointerdown', e => {
    if (e.isPrimary) { ptrs.clear(); two = null; maxN = 0; t0 = performance.now(); } closePops(); if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    try { c.setPointerCapture(e.pointerId); } catch (x) {} ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, far: 0 }); maxN = Math.max(maxN, ptrs.size); flyTo.id = 0;
    if (ptrs.size === 1) begin(e); else { cancelOne(); if (ptrs.size === 2) beginTwo(); else if (two) { if (two.it && two.go) { Object.assign(two.it, two.st); unride(two.ride); } two = null; } }
  });
  c.addEventListener('pointermove', e => { const p = ptrs.get(e.pointerId); if (!p) return; p.x = e.clientX; p.y = e.clientY; p.far = Math.max(p.far, Math.hypot(p.x - p.sx, p.y - p.sy)); if (two && ptrs.size === 2) moveTwo(); else if (ptrs.size === 1 && !two && maxN === 1) moveOne(e); });
  const up = e => {
    const p = ptrs.get(e.pointerId); if (!p) return; const all = [...ptrs.values()]; ptrs.delete(e.pointerId);
    if (maxN === 1) { endOne(e); return; }
    if (two && ptrs.size < 2) { const q = two; two = null; if (q.it && q.go) { commit(q.before); sync3(); panelSel(true); } need(true); placeMini(); }
    maxFar = Math.max(maxFar, ...all.map(v => v.far)); if (ptrs.size) return;
    if (e.type === 'pointerup' && maxFar < 10 && performance.now() - t0 < 420) { if (maxN === 2) undo(); else if (maxN === 3) redo(); } maxFar = 0; maxN = 0;
  }; let maxFar = 0;
  c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  c.addEventListener('wheel', e => { e.preventDefault(); const p = local(e), u = e.deltaMode ? 30 : 1; if (e.ctrlKey || e.metaKey) zoomAt(Math.exp(-e.deltaY * u * .01), p.x, p.y); else if (Math.abs(e.deltaY) >= 90 && !e.deltaX) zoomAt(Math.exp(-e.deltaY * u * .0014), p.x, p.y); else { S.view.x -= e.deltaX * u; S.view.y -= e.deltaY * u; S.autoFit = false; nudge(); placeMini(); } }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach(n => document.addEventListener(n, e => e.preventDefault())); // 사파리가 페이지째 키우는 것 막기
  document.addEventListener('dblclick', e => e.preventDefault());
}

/* ---- 목록에서 끌어다 놓기 ---- */
function newItem(src, x, y) { // src: 목록의 가구나 '내 가구'
  const c = KIND[src.kind], it = { id: uid(), kind: src.kind, name: src.name, x: Math.round(x / 10) * 10, y: Math.round(y / 10) * 10, w: src.w, d: src.d, h: src.h, rot: 0, color: src.color }; if (src.mods) it.mods = src.mods; if (src.elev != null) it.elev = src.elev; else if (c.elev != null) it.elev = c.elev; if (src.kind === 'walltv') applyInch(it, src.inch || c.inch || 55); return it;
}
function remember(src) { if (src.mine) return; const r = store.get('recent', []).filter(k => k !== src.kind); r.unshift(src.kind); store.set('recent', r.slice(0, 12)); }
function addCenter(src) {
  const at3 = S.vm === '3d' && moved3() && !WK3.on; if (S.vm === '3d' && !at3) setView('split'); // 3D에서 가운데를 맞춰 두었으면 그 자리에 바로 놓는다
  const b = snap(), r = cT.getBoundingClientRect(), c = at3 ? { x: R3.ctl.target.x * 1000, y: R3.ctl.target.z * 1000 } : toWorld(r.left + (SW + RUL) / 2, r.top + (SH + RUL) / 2), p = planSize(), it = newItem(src, clamp(c.x, 300, p.w - 300), clamp(c.y, 300, p.h - 300));
  for (let i = 0; i < 30 && S.items.some(o => !o.hidden && overlap(o, it) && !flat(o) && !flat(it) && !skip6(o, it)); i++) { const a = i * 2.4, q = 180 + i * 60; it.x = Math.round((c.x + Math.cos(a) * q) / 10) * 10; it.y = Math.round((c.y + Math.sin(a) * q) / 10) * 10; }
  S.items.push(it); remember(src); if (S.tool) setTool(null); commit(b); select([it.id]); return it;
}
function bindCard(el, src) {
  let q = null, holdT = 0; const ghost = $('ghost'), wide = () => !document.body.classList.contains('port');
  const place = e => {
    const r = cT.getBoundingClientRect(), lift = q.touch ? 46 : 0, x = e.clientX, y = e.clientY - lift, over = SW && x > r.left + 6 && x < r.right && y > r.top && y < r.bottom && (S.vm !== '3d');
    if (over) { if (!q.it) { const w = toWorld(x, y); q.it = newItem(src, w.x, w.y); S.items.push(q.it); S.sel = [q.it.id]; } ghost.style.display = 'none'; const w = toWorld(x, y), it = q.it; it.x = w.x; it.y = w.y; drag = { type: 'move', moved: true, touch: true, guide: moveBy([it], [{ x: w.x, y: w.y }], square(it) ? bbox(it) : null, 0, 0) }; need(); live3([it]); }
    else { if (q.it) { S.items = S.items.filter(i => i !== q.it); S.sel = []; q.it = null; drag = null; need(); } ghost.style.display = 'block'; ghost.style.transform = `translate(${e.clientX}px,${e.clientY - lift}px) translate(-50%,-50%)`; }
  };
  el.addEventListener('pointerdown', e => { if (e.button) return; q = { x: e.clientX, y: e.clientY, touch: e.pointerType !== 'mouse', id: e.pointerId, before: snap(), sel: S.sel }; clearTimeout(holdT); if (q.touch) holdT = setTimeout(() => { if (q && !q.on) { q.held = true; el.classList.add('held'); } }, 260); });
  el.addEventListener('touchmove', e => { if (q && (q.on || q.held)) e.preventDefault(); }, { passive: false });
  el.addEventListener('pointermove', e => {
    if (!q || e.pointerId !== q.id) return; const dx = e.clientX - q.x, dy = e.clientY - q.y;
    if (!q.on) { const go = !q.touch || q.held ? Math.hypot(dx, dy) > 6 : wide() ? dx > 9 && dx > Math.abs(dy) * .8 : -dy > 9 && Math.abs(dy) > Math.abs(dx) * .8; if (!go) return; q.on = true; try { el.setPointerCapture(q.id); } catch (x) {} if (S.tool) setTool(null); hideMini(); el.classList.add('lift'); ghost.innerHTML = ''; const cv = el.querySelector('canvas,img'); if (cv) { const n = document.createElement('canvas'); n.width = cv.width || 200; n.height = cv.height || 150; try { n.getContext('2d').drawImage(cv, 0, 0, n.width, n.height); } catch (x) {} ghost.appendChild(n); } else ghost.innerHTML = el.querySelector('.pic').innerHTML; }
    e.preventDefault(); place(e);
  });
  const end = e => {
    if (!q || e.pointerId !== q.id) return; const d = q; q = null; clearTimeout(holdT); el.classList.remove('lift', 'held'); ghost.style.display = 'none'; if (!d.on) { if (e.type === 'pointerup' && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 9) { const it = addCenter(src); toast(`${it.name}을(를) 가운데에 놓았어요`.replace(/을\(를\)/, josa(it.name)), 1300); } return; }
    drag = null; if (d.it && e.type !== 'pointercancel') { remember(src); commit(d.before); sync3(); select([d.it.id]); } else { S.items = JSON.parse(d.before).i; select(d.sel); sync3(); } need();
  };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('contextmenu', e => e.preventDefault());
}
const josa = s => { const c = String(s).trim().slice(-1).charCodeAt(0); return c >= 0xac00 && c <= 0xd7a3 && (c - 0xac00) % 28 ? '을' : '를'; };

/* ---- 가구 명령 ---- */
const rot90 = k => edit(i => { i.rot = (((Math.round(i.rot / 90) * 90 === i.rot ? i.rot : Math.round(i.rot)) + k) % 360 + 360) % 360; });
const flipSel = () => edit(i => { if (i.flip) delete i.flip; else i.flip = true; });
function delSel() { const L = S.items.filter(i => S.sel.includes(i.id)); if (!L.length) return; if (L.every(i => i.lock)) return toast('잠근 가구예요. 자물쇠를 풀고 지우세요', 1800); const b = snap(), n = L.filter(i => !i.lock).length; S.items = S.items.filter(i => !S.sel.includes(i.id) || i.lock); S.sel = []; commit(b); select([]); toast(`${n}개를 지웠어요`, 2600, ['되돌리기', undo]); }
function dupSel() { const L = selItems(); if (!L.length) return; const b = snap(), N = L.map(i => { const n = { ...JSON.parse(JSON.stringify(i)), id: uid(), x: i.x + 250, y: i.y + 250 }; delete n.lock; return n; }); S.items.push(...N); commit(b); select(N.map(i => i.id)); }
function lockSel() { const L = selItems(); if (!L.length) return; const b = snap(), on = !L.every(i => i.lock); L.forEach(i => { if (on) i.lock = true; else delete i.lock; }); commit(b); select(S.sel); toast(on ? '제자리에 잠갔어요' : '잠금을 풀었어요', 1300); }
function order(front) { const b = snap(), s = new Set(S.sel), a = S.items.filter(i => s.has(i.id)), r = S.items.filter(i => !s.has(i.id)); S.items = front ? [...r, ...a] : [...a, ...r]; commit(b); }
function align(k) {
  const L = selItems().filter(i => !i.lock); if (L.length < 2) return; const b = snap(), R = rideOf(L), B = L.map(i => ({ i, b: bbox(i) })), A = bboxAll(L);
  if (k === 'h' || k === 'v') { const lo = k === 'h' ? 'x1' : 'y1', hi = k === 'h' ? 'x2' : 'y2', ax = k === 'h' ? 'x' : 'y'; if (B.length < 3) return toast('간격 맞추기는 3개부터 돼요', 1600); B.sort((p, q) => p.b[lo] - q.b[lo]); const sum = B.reduce((s, q) => s + q.b[hi] - q.b[lo], 0), gap = (A[hi] - A[lo] - sum) / (B.length - 1); let at = A[lo]; B.forEach(q => { q.i[ax] += at - q.b[lo]; at += q.b[hi] - q.b[lo] + gap; }); }
  else B.forEach(({ i, b: q }) => { if (k === 'l') i.x += A.x1 - q.x1; if (k === 'r') i.x += A.x2 - q.x2; if (k === 'c') i.x += (A.x1 + A.x2 - q.x1 - q.x2) / 2; if (k === 't') i.y += A.y1 - q.y1; if (k === 'b') i.y += A.y2 - q.y2; if (k === 'm') i.y += (A.y1 + A.y2 - q.y1 - q.y2) / 2; });
  carry(R); commit(b); select(S.sel);
}
function bindKeys() { // 매직 키보드
  addEventListener('keydown', e => {
    if (/^(input|textarea|select)$/i.test(e.target.tagName || '')) return; const m = e.metaKey || e.ctrlKey, k = e.key.toLowerCase();
    if (m && k === 'z') { e.preventDefault(); return e.shiftKey ? redo() : undo(); } if (m && k === 'y') { e.preventDefault(); return redo(); } if (m && k === 'd') { e.preventDefault(); return dupSel(); } if (m && k === 'a') { e.preventDefault(); return select(S.items.filter(i => !i.hidden).map(i => i.id)); } if (m) return;
    if (k === 'delete' || k === 'backspace') { e.preventDefault(); return delSel(); } if (k === 'r') return rot90(e.shiftKey ? -90 : 90); if (k === 'escape') { if (S.tool) return setTool(null); return select([]); }
    const a = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k]; if (a && S.sel.length && !WK3.on) { e.preventDefault(); const s = e.shiftKey ? 100 : 10; edit(i => { i.x += a[0] * s; i.y += a[1] * s; }); placeMini(); }
  });
}
