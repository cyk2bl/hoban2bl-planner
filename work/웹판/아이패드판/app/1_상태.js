/* ========== 1. 상태·평면 방향·저장·계산 ==========
   가구 좌표는 mm, 평면 왼쪽 위가 0,0. 저장은 항상 원래 방향으로 하고 화면에 쓸 때만 돌린다. */
const LS = 'hoban2bl-ipad:', PXM = 17.8, CEIL = CEIL_MM;
const $ = id => document.getElementById(id), SVGNS = 'http://www.w3.org/2000/svg';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), uid = () => Math.random().toString(36).slice(2, 9);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const D = { types: TYPES };
const store = { get(k, d) { try { const v = localStorage.getItem(LS + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(LS + k, JSON.stringify(v)); return true; } catch (e) { toast('저장 공간이 부족해요. 파일로 저장해 두세요', 4000); return false; } }, del(k) { try { localStorage.removeItem(LS + k); } catch (e) {} } };
const OPT0 = { dims: true, real: false, names: true, rooms: true, nums: false, grid: true, doors: true, clear: false, snap: true, gaps: true, photo: true, unit: 'mm' };
const S = {
  type: null, items: [], sel: [], vm: '2d', slot: 'A', view: { x: 0, y: 0, k: .06 }, tool: null,
  opt: Object.assign({}, OPT0, store.get('opt', {})), finish: { floor: 'orig', wall: '#f2f0ea' }, fix: { closet: false, boiler: true },
  measures: [], memo: [], undo: [], redo: [], live: null,
  get mode() { return this.vm === '2d' ? '2d' : '3d'; }, get unit() { return this.opt.unit; }
};
let R3 = null, wallOpacity = 0;
const fmt = v => S.unit === 'cm' ? (Math.round(v) / 10).toLocaleString() : Math.round(v).toLocaleString();
const hideRightMobile = () => {}; // 3D 코드가 부르는 이름 (여기서는 할 일 없음)

/* ---- 축척과 방향 ---- */
const NO_TURN = { f: 0, r: 0 }, turnOf = () => (S.type && S.type.o) || NO_TURN;
const baseMpp = () => ({ x: PXM, y: PXM }), mpp = () => ({ x: PXM, y: PXM });
const baseType = t => D.types.find(x => x.id === t.id) || t;
function planSize(t) { t = t || S.type; return { w: t.imgW * PXM, h: t.imgH * PXM, kx: 1, ky: 1 }; }
function turnPt(x, y, o, W, H) { if (o.f) x = W - x; for (let i = 0; i < o.r; i++) { [x, y] = [H - y, x]; [W, H] = [H, W]; } return [x, y]; }
function unturnPt(x, y, o, W, H) { if (o.r % 2) [W, H] = [H, W]; for (let i = 0; i < o.r; i++) { [x, y] = [y, W - x]; [W, H] = [H, W]; } return [o.f ? W - x : x, y]; }
const baseWH = t => { const b = baseType(t || S.type); return [b.imgW * PXM, b.imgH * PXM]; };
const rePt = (x, y, from, to, W, H) => turnPt(...unturnPt(x, y, from, W, H), to, W, H);
function turnItems(items, from, to, t) {
  if (from.f === to.f && from.r === to.r) return items;
  const [W, H] = baseWH(t);
  return items.map(i => {
    let rot = i.rot - from.r * 90, flip = !!i.flip;
    if (from.f !== to.f) { flip = !flip; rot = -rot; }
    const [x, y] = rePt(i.x, i.y, from, to, W, H), n = { ...i, x, y, rot: (((rot + to.r * 90) % 360) + 360) % 360 };
    if (flip) n.flip = true; else delete n.flip; return n;
  });
}
function turnMemo(m, from, to, t) { if (from.f === to.f && from.r === to.r) return m; const [W, H] = baseWH(t); return m.map(s => { const p = []; for (let i = 0; i < s.p.length; i += 2) p.push(...rePt(s.p[i], s.p[i + 1], from, to, W, H).map(v => Math.round(v * 10) / 10)); return { ...s, p }; }); }
function turnMeas(m, from, to, t) { if (from.f === to.f && from.r === to.r) return m; const [W, H] = baseWH(t); return m.map(q => { const a = rePt(q.x1, q.y1, from, to, W, H), b = rePt(q.x2, q.y2, from, to, W, H); return { ...q, x1: a[0], y1: a[1], x2: b[0], y2: b[1] }; }); }
const turnCache = {};
function turnedType(b, o) {
  if (!o.f && !o.r) return b;
  const key = b.id + o.f + o.r; if (turnCache[key]) return turnCache[key];
  const W = b.imgW * PXM, H = b.imgH * PXM, odd = o.r % 2, P = q => turnPt(q[0], q[1], o, W, H).map(Math.round);
  const box = (x, y, w, h) => { const a = P([x, y]), c = P([x + w, y + h]); return [Math.min(a[0], c[0]), Math.min(a[1], c[1]), Math.abs(a[0] - c[0]), Math.abs(a[1] - c[1])]; };
  const seg = s => { let a = P(s.a), c = P(s.b); if (a[0] + a[1] > c[0] + c[1]) [a, c] = [c, a]; return { ...s, a, b: c }; };
  return turnCache[key] = { ...b, o, imgW: odd ? b.imgH : b.imgW, imgH: odd ? b.imgW : b.imgH,
    walls: b.walls.map(w => box(...w)), real: b.real && b.real.map(seg), marks: b.marks && b.marks.map(k => { const r = box(k.x, k.y, k.w, k.h); return { ...k, x: r[0], y: r[1], w: r[2], h: r[3] }; }),
    dims: (b.dims || []).map(d => { const s = seg(d), hor = Math.abs(s.a[1] - s.b[1]) < 1; return { ...s, a: hor ? [s.a[0], -650] : [-650, s.a[1]], b: hor ? [s.b[0], -650] : [-650, s.b[1]] }; }) };
}
/* 원래 방향 px 상자 → 지금 방향 mm 상자 */
function pxBox(q) { const o = turnOf(), [W, H] = baseWH(), a = turnPt(q[0] * PXM, q[1] * PXM, o, W, H), c = turnPt((q[0] + q[2]) * PXM, (q[1] + q[3]) * PXM, o, W, H); return { x1: Math.min(a[0], c[0]), y1: Math.min(a[1], c[1]), x2: Math.max(a[0], c[0]), y2: Math.max(a[1], c[1]) }; }
const pxPt = (x, y) => { const [W, H] = baseWH(); return turnPt(x * PXM, y * PXM, turnOf(), W, H); };

/* ---- 붙박이장·보일러: 있고 없고 (배치안마다 따로 저장) ----
   붙박이장은 분양 옵션 자리(침실1 구석). 크기는 99㎡에서 잰 1,540×670mm를 모든 타입에 쓴다. [뒤가 닿는 벽 u위·r오른쪽, 방 구석 px, 구석이 왼쪽 l·오른쪽 r] */
const FIX0 = { closet: false, boiler: true, tall: false }, FIXN = { closet: '붙박이장', boiler: '보일러', tall: '키친핏 장' }, FIXZ = { closet: [0, 2250], boiler: [1100, 1850] }, CLW = 1540, CLD = 670;
const CLOSET = { '66A': ['u', 30, 311, 'l'], '66B': ['r', 285, 34, 'r'], '84A': ['u', 832.5, 392.5, 'r'], '84B': ['u', 837, 396.5, 'r'], '84C': ['u', 829.5, 378.1, 'r'], '84D': ['u', 835.3, 378.1, 'r'], '84E': ['u', 836.6, 389.6, 'r'], '84F': ['u', 837.6, 393.1, 'r'], '99A': ['u', 882, 435.4, 'r'], '99B': ['u', 876.3, 435.4, 'r'] };
function closetPx(id) { const [s, x, y, c] = CLOSET[id], w = CLW / PXM, d = CLD / PXM; return s === 'r' ? [x - d, y, d, w, s] : [c === 'l' ? x : x - w, y, w, d, s]; }
/* 99㎡ 보일러는 분양 평면도(오른쪽 벽)와 실측(왼쪽 벽)이 달라서, ‘방 안 치수’를 켜면 실측 자리 하나만 보여 준다 */
const boilerReal = () => S.opt.real && (baseType(S.type).marks || []).find(m => m.t === '보일러') || null, boilerPx = () => { const m = boilerReal(); return m ? [m.x, m.y, m.w, m.h].map(v => v / PXM) : FX3D[S.type.id].boiler.slice(0, 4); };
const fixBox = n => pxBox(n === 'closet' ? closetPx(S.type.id) : boilerPx()), cleanFix = f => ({ closet: !!f && f.closet === true, boiler: !f || f.boiler !== false, tall: !!f && f.tall === true }), fixMoved = f => { const c = cleanFix(f); return Object.keys(FIX0).some(n => c[n] !== FIX0[n]); };
const fixBoxes = n => n === 'tall' ? FX3D[baseType(S.type).id].tall.map(pxBox) : [fixBox(n)]; // 키친핏 장은 두 곳인 타입도 있다
const fixItems = () => Object.keys(FIXZ).filter(n => S.fix[n]).map(n => { const b = fixBox(n), z = FIXZ[n]; return { n, x: (b.x1 + b.x2) / 2, y: (b.y1 + b.y2) / 2, w: b.x2 - b.x1, d: b.y2 - b.y1, rot: 0, elev: z[0], h: z[1] - z[0] }; });
const onFix = (it, f) => !/^door|^curtain|^blind/.test(it.kind) && zHit(it, f) && overlap(it, f);
function flipFix(n) { // 누를 때마다 있음 ↔ 없음
  const b = snap(), on = !S.fix[n]; S.fix = { ...S.fix, [n]: on }; commit(b); const f = on && fixItems().find(f => f.n === n), hit = f && S.items.some(i => !i.hidden && !flat(i) && onFix(i, f)), w = FIXN[n] + josa(FIXN[n]);
  toast(on ? `${w} 넣었어요${hit ? '. 그 자리에 겹친 가구가 있어요' : ''}` : `${w} 뺐어요`, hit ? 3200 : 2200, ['되돌리기', undo]);
}

/* ---- 저장 (타입마다 A·B·C 세 안) ---- */
const SLOTS = ['A', 'B', 'C'], planKey = (id, s) => 'plan:' + id + ':' + s;
const getTurn = id => { const o = store.get('turn:' + id, null); return o ? { f: o.f ? 1 : 0, r: ((o.r | 0) % 4 + 4) % 4 } : NO_TURN; };
function packPlan() { const o = turnOf(); return { items: turnItems(S.items, o, NO_TURN), memo: turnMemo(S.memo, o, NO_TURN), measures: turnMeas(S.measures, o, NO_TURN), finish: S.finish, fix: S.fix }; }
const cleanItems = a => Array.isArray(a) ? a.filter(i => i && KIND[i.kind] && isFinite(i.x) && isFinite(i.y) && i.w > 0 && i.d > 0).map(i => ({ ...i, id: i.id || uid(), rot: +i.rot || 0, h: +i.h || 500, color: /^#[0-9a-f]{6}$/i.test(i.color) ? i.color : KIND[i.kind].color, name: String(i.name || KIND[i.kind].name).slice(0, 40) })) : [];
const readPlan = (id, s) => { const p = store.get(planKey(id, s), null) || {}; return { items: cleanItems(p.items), memo: Array.isArray(p.memo) ? p.memo : [], measures: Array.isArray(p.measures) ? p.measures : [], finish: Object.assign({ floor: 'orig', wall: '#f2f0ea' }, p.finish), fix: cleanFix(p.fix) }; };
const slotCount = (id, s) => id === S.type.id && s === S.slot ? S.items.length : (readPlan(id, s).items.length);
let saveT = null;
function save() { clearTimeout(saveT); saveT = null; if (!S.type) return; store.set(planKey(S.type.id, S.slot), packPlan()); store.set('last', { type: S.type.id, slot: S.slot }); }
function saveSoon() { clearTimeout(saveT); saveT = setTimeout(save, 300); }
addEventListener('pagehide', save); document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

/* ---- 되돌리기 ---- */
const snap = () => JSON.stringify({ i: S.items, m: S.memo, s: S.measures, f: S.fix });
function commit(before) { if (before === snap()) return false; autoElevAll(); S.undo.push(before); if (S.undo.length > 100) S.undo.shift(); S.redo = []; saveSoon(); changed(); return true; }
function hist(a, b, word) { if (!a.length) { toast(word === '되돌리기' ? '더 되돌릴 게 없어요' : '다시 할 게 없어요', 1200); return; } b.push(snap()); const o = JSON.parse(a.pop()); S.items = o.i; S.memo = o.m; S.measures = o.s; S.fix = cleanFix(o.f); S.sel = S.sel.filter(id => S.items.some(i => i.id === id)); saveSoon(); changed(); toast(word, 900); }
const undo = () => hist(S.undo, S.redo, '되돌리기'), redo = () => hist(S.redo, S.undo, '다시 하기');
const byId = id => S.items.find(i => i.id === id), selItems = () => S.sel.map(byId).filter(Boolean), one = () => S.sel.length === 1 ? byId(S.sel[0]) : null;
function edit(fn) { const L = selItems().filter(i => !i.lock); if (!L.length) { if (S.sel.length) toast('잠근 가구예요. 자물쇠를 풀면 바꿀 수 있어요', 1800); return; } const b = snap(), R = rideOf(L); L.forEach(fn); carry(R); commit(b); }
/* 책상·TV장 위에 올려 둔 물건은 가구를 옮기거나 돌릴 때 같이 간다 */
const rideOf = L => { const own = new Set(L.map(i => i.id)); return L.map(i => ({ i, from: { x: i.x, y: i.y, rot: i.rot }, list: riders6(i).filter(r => !own.has(r.o.id) && !r.o.lock && own.add(r.o.id)) })); };
const unride = R => R.forEach(r => r.list.forEach(v => { v.o.x = v.x; v.o.y = v.y; v.o.rot = v.rot; })), carry = R => { unride(R); R.forEach(r => carry6(r.list, r.from, r.i)); }, riding = R => R.flatMap(r => r.list.map(v => v.o));

/* ---- 가구 모양 계산 ---- */
function corners(it) { const a = it.rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), hw = it.w / 2, hd = it.d / 2; return [[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([x, y]) => ({ x: it.x + x * c - y * s, y: it.y + x * s + y * c })); }
function overlap(a, b) {
  const A = corners(a), B = corners(b);
  for (const P of [A, B]) for (let i = 0; i < 4; i++) {
    const p = P[i], q = P[(i + 1) % 4], nx = q.y - p.y, ny = p.x - q.x; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9;
    A.forEach(v => { const t = v.x * nx + v.y * ny; a0 = Math.min(a0, t); a1 = Math.max(a1, t); }); B.forEach(v => { const t = v.x * nx + v.y * ny; b0 = Math.min(b0, t); b1 = Math.max(b1, t); });
    const L = Math.hypot(nx, ny) || 1; if (a1 <= b0 + 1.5 * L || b1 <= a0 + 1.5 * L) return false; // 1.5mm 안쪽은 붙은 것으로 봄
  }
  return true;
}
const flat = i => FLAT.has(i.kind), hung = i => (KIND[i.kind] || {}).elev != null || i.elev > 0, layer3 = i => flat(i) ? 0 : (KIND[i.kind] || {}).elev || i.elev > 0 ? 2 : 1, byLayer = (a, b) => layer3(a) - layer3(b);
const zr = i => [i.elev || 0, (i.elev || 0) + (i.h || 0)], zHit = (a, b) => { const A = zr(a), B = zr(b); return A[0] < B[1] - 1 && B[0] < A[1] - 1; };
function overlapSet() { const s = new Set(), v = S.items.filter(i => !i.hidden && !flat(i)); for (let i = 0; i < v.length; i++) for (let j = i + 1; j < v.length; j++) if (zHit(v[i], v[j]) && !tucked(v[i], v[j]) && overlap(v[i], v[j])) { s.add(v[i].id); s.add(v[j].id); } fixItems().forEach(f => v.forEach(i => { if (onFix(i, f)) s.add(i.id); })); return s; }
const bbox = it => { const C = corners(it); return { x1: Math.min(...C.map(c => c.x)), y1: Math.min(...C.map(c => c.y)), x2: Math.max(...C.map(c => c.x)), y2: Math.max(...C.map(c => c.y)) }; };
const bboxAll = L => L.map(bbox).reduce((a, b) => ({ x1: Math.min(a.x1, b.x1), y1: Math.min(a.y1, b.y1), x2: Math.max(a.x2, b.x2), y2: Math.max(a.y2, b.y2) }));
const square = it => ((Math.round(it.rot) % 90) + 90) % 90 === 0;

/* ---- 벽·창·가변벽 (붙기와 거리 안내) ---- */
let _wr = { key: null, r: [] };
function wallRects() {
  const key = S.type.id + JSON.stringify(turnOf()) + showVar + S.fix.closet; if (_wr.key === key) return _wr.r;
  const r = S.type.walls.map(([x, y, w, h]) => ({ x1: x, y1: y, x2: x + w, y2: y + h, wall: true })), b = baseType(S.type), f = FX3D[b.id];
  if (showVar) (f.var || []).forEach(q => r.push(Object.assign(pxBox(q), { wall: true, what: '가변벽' }))); if (S.fix.closet) r.push(Object.assign(fixBox('closet'), { wall: true, what: '붙박이장' }));
  (f.win || []).forEach(q => { // 창은 양옆 벽면과 같은 면으로 맞춘다
    let x = q[1] * PXM, y = q[2] * PXM, w = q[3] * PXM, h = q[4] * PXM; const hor = w > h, near = (a, c) => Math.abs(a - c) < 90; let d0 = 46, d1 = 46; const best = (d, v) => Math.abs(v) < Math.abs(d) ? v : d;
    b.walls.forEach(([bx, by, bw, bh]) => { if (hor ? (near(bx + bw, x) || near(bx, x + w)) && by < y + h && by + bh > y : (near(by + bh, y) || near(by, y + h)) && bx < x + w && bx + bw > x) { d0 = best(d0, hor ? by - y : bx - x); d1 = best(d1, hor ? by + bh - y - h : bx + bw - x - w); } });
    if (Math.abs(d0) > 45) d0 = 0; if (Math.abs(d1) > 45) d1 = 0; if (hor) { y += d0; h += d1 - d0; } else { x += d0; w += d1 - d0; }
    r.push(Object.assign(pxBox([x / PXM, y / PXM, w / PXM, h / PXM]), { wall: true, what: '창' }));
  });
  _wr = { key, r }; return r;
}
function obstacles(skip) { const no = new Set(skip), me = byId(skip[0]); return wallRects().concat(S.items.filter(o => !no.has(o.id) && !o.hidden && !flat(o) && !(KIND[o.kind] || {}).elev && !(me ? skip6(o, me) : upOn6(o))).map(o => Object.assign(bbox(o), { wall: false }))); }
function snapBox(r, skip) { // 상자를 벽면·다른 가구 변·가운데에 붙일 이동량
  const th = Math.max(80, 11 / S.view.k); let dX = null, dY = null; const g = { x: null, y: null };
  const tx = (e, t) => { const d = t - e; if (Math.abs(d) <= th && (dX === null || Math.abs(d) < Math.abs(dX))) { dX = d; g.x = t; } }, ty = (e, t) => { const d = t - e; if (Math.abs(d) <= th && (dY === null || Math.abs(d) < Math.abs(dY))) { dY = d; g.y = t; } };
  obstacles(skip).forEach(t => {
    const nY = t.y2 >= r.y1 - th && t.y1 <= r.y2 + th, nX = t.x2 >= r.x1 - th && t.x1 <= r.x2 + th;
    if (nY) { tx(r.x1, t.x2); tx(r.x2, t.x1); if (!t.wall) { tx(r.x1, t.x1); tx(r.x2, t.x2); } }
    if (nX) { ty(r.y1, t.y2); ty(r.y2, t.y1); if (!t.wall) { ty(r.y1, t.y1); ty(r.y2, t.y2); } }
    if (!t.wall) { tx((r.x1 + r.x2) / 2, (t.x1 + t.x2) / 2); ty((r.y1 + r.y2) / 2, (t.y1 + t.y2) / 2); }
  });
  return { dx: dX || 0, dy: dY || 0, g };
}
function gapGuides(r, skip) { // 네 변에서 마주 보는 벽·가구까지 거리
  const out = [], E = 2, ov = (a, b, c, d) => Math.min(b, d) - Math.max(a, c), best = {};
  obstacles(skip).forEach(t => {
    const oy = ov(r.y1, r.y2, t.y1, t.y2), ox = ov(r.x1, r.x2, t.x1, t.x2), pick = (k, g) => { if (g >= -E && g < 12000 && (!best[k] || g < best[k].g)) best[k] = { g: Math.max(0, g), t }; };
    if (oy > E) { if (t.x2 <= r.x1 + E) pick('L', r.x1 - t.x2); if (t.x1 >= r.x2 - E) pick('R', t.x1 - r.x2); }
    if (ox > E) { if (t.y2 <= r.y1 + E) pick('T', r.y1 - t.y2); if (t.y1 >= r.y2 - E) pick('B', t.y1 - r.y2); }
  });
  for (const k in best) {
    const b = best[k], t = b.t, what = t.wall ? t.what || '벽' : '가구';
    if (k === 'L' || k === 'R') { const y = (Math.max(r.y1, t.y1) + Math.min(r.y2, t.y2)) / 2; out.push({ k, g: b.g, what, a: { x: k === 'L' ? t.x2 : r.x2, y }, b: { x: k === 'L' ? r.x1 : t.x1, y }, edge: k === 'L' ? [r.x1, r.y1, r.x1, r.y2] : [r.x2, r.y1, r.x2, r.y2] }); }
    else { const x = (Math.max(r.x1, t.x1) + Math.min(r.x2, t.x2)) / 2; out.push({ k, g: b.g, what, a: { x, y: k === 'T' ? t.y2 : r.y2 }, b: { x, y: k === 'T' ? r.y1 : t.y1 }, edge: k === 'T' ? [r.x1, r.y1, r.x2, r.y1] : [r.x1, r.y2, r.x2, r.y2] }); }
  }
  return out;
}
function snapPoint(w, from) { // 재기: 벽·가구 모서리에 달라붙고, 거의 곧으면 곧게
  const th = 13 / S.view.k; let { x, y } = w, sx = false, sy = false;
  if (from) { const a = Math.abs(Math.atan2(y - from.y, x - from.x) * 180 / Math.PI); if (a < 5 || a > 175) { y = from.y; sy = true; } else if (Math.abs(a - 90) < 5) { x = from.x; sx = true; } }
  let bx = th, by = th; const x0 = x, y0 = y;
  obstacles([]).forEach(t => {
    if (!sx && y0 >= t.y1 - th && y0 <= t.y2 + th) [t.x1, t.x2].forEach(v => { const d = Math.abs(v - x0); if (d < bx) { bx = d; x = v; } });
    if (!sy && x0 >= t.x1 - th && x0 <= t.x2 + th) [t.y1, t.y2].forEach(v => { const d = Math.abs(v - y0); if (d < by) { by = d; y = v; } });
  });
  return { x, y, hit: bx < th || by < th };
}

/* ---- 가구 앞뒤에 필요한 자리 ---- */
function clearZones(it) {
  const c = CLEAR[it.kind]; if (!c) return []; const Z = [];
  if (c.b) Z.push({ x: 0, y: it.d, w: it.w, d: c.b, need: c.b }); if (c.t) Z.push({ x: 0, y: -c.t, w: it.w, d: c.t, need: c.t });
  if (c.l) Z.push({ x: -c.l, y: 0, w: c.l, d: it.d, need: c.l, v: 1 }); if (c.r) Z.push({ x: it.w, y: 0, w: c.r, d: it.d, need: c.r, v: 1 });
  const a = it.rot * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
  Z.forEach(z => { const lx = z.x + z.w / 2 - it.w / 2, ly = z.y + z.d / 2 - it.d / 2; z.box = { x: it.x + lx * cs - ly * sn, y: it.y + lx * sn + ly * cs, w: z.w - 20, d: z.d - 20, rot: it.rot };
    z.bad = S.items.some(o => o !== it && !o.hidden && !flat(o) && !(o.kind !== 'walltv' && o.elev > 0) && !tucked(o, it) && overlap(z.box, o)) || wallRects().some(t => overlap(z.box, { x: (t.x1 + t.x2) / 2, y: (t.y1 + t.y2) / 2, w: t.x2 - t.x1, d: t.y2 - t.y1, rot: 0 })); });
  return Z;
}

/* ---- 문 여닫는 자리 ---- */
const onVar = (id, d) => (FX3D[id].var || []).some(q => d[0] > q[0] - 5 && d[0] < q[0] + q[2] + 5 && d[1] > q[1] - 5 && d[1] < q[1] + q[3] + 5); // 가변벽에 달린 문
let _dr = { key: null, r: [] };
function doors() {
  const key = S.type.id + JSON.stringify(turnOf()) + showVar; if (_dr.key === key) return _dr.r;
  const id = S.type.id, norm = a => Math.atan2(Math.sin(a), Math.cos(a));
  const r = PLAN[id].door.filter(d => d[5] !== 'e' && (showVar || !onVar(id, d))).map(d => {
    const h = pxPt(d[0], d[1]), e = pxPt(d[2], d[3]), c = pxPt(d[0] + d[6] * d[4], d[1] + d[7] * d[4]), a0 = Math.atan2(c[1] - h[1], c[0] - h[0]), s = Math.sign(norm(Math.atan2(e[1] - h[1], e[0] - h[0]) - a0)) || 1;
    return { x: h[0], y: h[1], r: d[4] * PXM, a0, s, k: d[5] };
  });
  _dr = { key, r }; return r;
}
function doorHits() { // 문이 90도까지 열릴 때 걸리는 가구
  const V = S.items.filter(i => !i.hidden && !flat(i) && !/^door|^curtain|^blind/.test(i.kind) && (i.elev || 0) < 2050), out = [];
  doors().forEach((d, n) => V.forEach(it => {
    const a = -it.rot * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), hw = it.w / 2 - 15, hd = it.d / 2 - 15; let hit = false;
    for (let i = 1; i <= 18 && !hit; i++) for (let j = 2; j <= 10; j++) { const t = d.a0 + d.s * Math.PI / 2 * i / 18, q = d.r * j / 10, dx = d.x + Math.cos(t) * q - it.x, dy = d.y + Math.sin(t) * q - it.y; if (Math.abs(dx * cs - dy * sn) < hw && Math.abs(dx * sn + dy * cs) < hd) { hit = true; break; } }
    if (!hit) corners({ ...it, w: it.w - 30, d: it.d - 30 }).forEach(c => { const dx = c.x - d.x, dy = c.y - d.y, L = Math.hypot(dx, dy), t = Math.atan2(Math.sin(Math.atan2(dy, dx) - d.a0), Math.cos(Math.atan2(dy, dx) - d.a0)) * d.s; if (L < d.r - 10 && L > 60 && t > .02 && t < Math.PI / 2) hit = true; });
    if (hit) out.push({ door: n, id: it.id });
  }));
  return out;
}

/* ---- 통로 점검: 현관에서 w(mm) 폭으로 걸어 갈 수 있는 바닥 ---- */
const flat4s = v => !v ? [] : typeof v[0] === 'number' ? [v] : v;
function pathCheck(width) {
  const G = 40, p = planSize(), nx = Math.ceil(p.w / G), ny = Math.ceil(p.h / G), f = FX3D[S.type.id], N = nx * ny, floor = new Uint8Array(N), solid = new Uint8Array(N);
  const fill = (A, b, v) => { for (let j = Math.max(0, Math.ceil(b.y1 / G - .5)); j < Math.min(ny, Math.ceil(b.y2 / G - .5)); j++) for (let i = Math.max(0, Math.ceil(b.x1 / G - .5)); i < Math.min(nx, Math.ceil(b.x2 / G - .5)); i++) A[j * nx + i] = v; };
  [...f.foot, ...f.win.filter(q => q[0] === 'D').map(q => q.slice(1))].forEach(q => fill(floor, pxBox(q), 1));
  [f.w, f.win.filter(q => q[0] !== 'D').map(q => q.slice(1)), f.ent, showVar ? f.var : null, f.duct, f.counter, f.isl, S.fix.tall ? f.tall : null, f.shoe, f.pan, f.tub, f.wc, f.basin, f.sinkv, f.ledge, f.ac, S.fix.boiler ? boilerPx() : null, S.fix.closet ? closetPx(S.type.id).slice(0, 4) : null].forEach(v => flat4s(v).forEach(q => fill(solid, pxBox(q), 1)));
  S.items.forEach(it => { // 깔개·커튼·문·머리 위 물건은 지나갈 수 있음
    if (it.hidden || flat(it) || /^door|^curtain|^blind/.test(it.kind) || (it.elev || 0) > 1700 || (it.elev || 0) + it.h < 60) return;
    const b = bbox(it), a = -it.rot * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
    for (let j = Math.max(0, b.y1 / G | 0); j <= Math.min(ny - 1, b.y2 / G | 0); j++) for (let i = Math.max(0, b.x1 / G | 0); i <= Math.min(nx - 1, b.x2 / G | 0); i++) { const dx = (i + .5) * G - it.x, dy = (j + .5) * G - it.y; if (Math.abs(dx * cs - dy * sn) <= it.w / 2 && Math.abs(dx * sn + dy * cs) <= it.d / 2) solid[j * nx + i] = 1; }
  });
  const edt = src => { // 가장 가까운 src 칸까지 거리 제곱
    const INF = 1e8, D2 = new Float32Array(N), M = Math.max(nx, ny), v = new Int32Array(M), z = new Float32Array(M + 1), q = new Float32Array(M); for (let i = 0; i < N; i++) D2[i] = src[i] ? 0 : INF;
    const pass = (n, get, set) => { for (let i = 0; i < n; i++) q[i] = get(i); let k = 0; v[0] = 0; z[0] = -INF; z[1] = INF; for (let i = 1; i < n; i++) { let s; do { const u = v[k]; s = ((q[i] + i * i) - (q[u] + u * u)) / (2 * i - 2 * u); } while (s <= z[k] && --k >= 0); k++; v[k] = i; z[k] = s; z[k + 1] = INF; } k = 0; for (let i = 0; i < n; i++) { while (z[k + 1] < i) k++; set(i, (i - v[k]) ** 2 + q[v[k]]); } };
    for (let x = 0; x < nx; x++) pass(ny, i => D2[i * nx + x], (i, d) => D2[i * nx + x] = d); for (let y = 0; y < ny; y++) pass(nx, i => D2[y * nx + i], (i, d) => D2[y * nx + i] = d); return D2;
  };
  const block = new Uint8Array(N); for (let i = 0; i < N; i++) block[i] = solid[i] || !floor[i] ? 1 : 0;
  const R = Math.max(1, width / 2 / G - .35), dist = edt(block), ok = i => dist[i] >= R * R, seen = new Uint8Array(N), Q = [];
  const h = pxBox(f.hall[0]), hx = (h.x1 + h.x2) / 2 / G | 0, hy = (h.y1 + h.y2) / 2 / G | 0; let s0 = -1, sd = 1e9;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) if (ok(j * nx + i)) { const d = (i - hx) ** 2 + (j - hy) ** 2; if (d < sd && d < 900) { sd = d; s0 = j * nx + i; } }
  if (s0 >= 0) { seen[s0] = 1; Q.push(s0); } for (let k = 0; k < Q.length; k++) { const c = Q[k], x = c % nx; [c - nx, c + nx, x ? c - 1 : -1, x < nx - 1 ? c + 1 : -1].forEach(n => { if (n >= 0 && n < N && !seen[n] && ok(n)) { seen[n] = 1; Q.push(n); } }); }
  const back = Q.length ? edt(seen) : null, out = new Uint8Array(N); let good = 0, bad = 0;
  for (let i = 0; i < N; i++) { if (block[i]) continue; if (back && back[i] <= (R + .7) ** 2) { out[i] = 1; good++; } else { out[i] = 2; bad++; } }
  const no = roomSpots().filter(r => { if (!r.walk) return false; const q = pxPt(r.x, r.y), cx = q[0] / G | 0, cy = q[1] / G | 0; let n = 0; for (let j = -14; j <= 14; j++) for (let i = -14; i <= 14; i++) { const x = cx + i, y = cy + j; if (x >= 0 && y >= 0 && x < nx && y < ny && out[y * nx + x] === 1) n++; } return n < 12; }).map(r => r.n);
  return { G, nx, ny, out, good, bad, no };
}

/* ---- 방 이름 ---- */
const _rs = {};
function roomSpots() { // 원래 방향 px. s = 크기 글(약)
  const id = S.type.id; if (_rs[id]) return _rs[id]; const P = PLAN[id], f = FX3D[id], c = r => [r[0] + r[2] / 2, r[1] + r[3] / 2], L = ROOMS[id].map(([n, x, y, w, d]) => ({ n, x, y, w, d, walk: true })), inn = (r, q) => q[0] > r[0] && q[0] < r[0] + r[2] && q[1] > r[1] && q[1] < r[1] + r[3];
  const lw = P.win.find(w => w[0] === 'L'), dv = { t: [0, 1], b: [0, -1], l: [1, 0], r: [-1, 0] }[lw[5]], lc = [lw[1] + lw[3] / 2, lw[2] + lw[4] / 2]; L.push({ n: '거실', x: lc[0] + dv[0] * 118, y: lc[1] + dv[1] * 118, walk: true });
  const K = { '66A': [474, 92], '66B': [92, 432], '84A': [338, 128], '84B': [342, 130], '84C': [338, 100], '84D': [342, 100], '84E': [344, 108], '84F': [344, 112], '99A': [418, 182], '99B': [412, 182] }[id]; L.push({ n: '주방', x: K[0], y: K[1], walk: true });
  const tub = c(P.tub[0]); P.bath.forEach(r => { if (inn(r, tub)) L.push({ n: '공용욕실', x: c(r)[0], y: r[3] > r[2] ? r[1] + r[3] * .62 : c(r)[1], small: 1 }); }); const m = P.bath.filter(r => !inn(r, tub)).sort((a, b) => b[2] * b[3] - a[2] * a[3])[0]; L.push({ n: '부부욕실', x: c(m)[0], y: c(m)[1], small: 1 });
  const ac = c(P.ac[0]), bo = c(P.boiler[0]), bl = [...P.bal].filter(r => r[2] * r[3] > 3000).sort((a, b) => b[2] * b[3] - a[2] * a[3]); let u = 0;
  bl.forEach(r => { const n = inn(r, ac) ? '실외기실' : inn(r, bo) || (id === '99B' && r[1] < 200) ? '다용도실' : '발코니'; if (n === '다용도실' && u++) return; L.push({ n, x: c(r)[0], y: c(r)[1] + (n === '실외기실' ? r[3] * .3 : 0), small: 1 }); });
  const h = P.hall[0]; L.push({ n: '현관', x: c(h)[0], y: c(h)[1], small: 1 });
  return _rs[id] = L;
}
