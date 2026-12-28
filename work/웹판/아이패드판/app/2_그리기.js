/* ========== 2. 그리기: 평면(선으로 그린 도면) + 가구 + 치수 ==========
   #plan 캔버스에는 평면만, #top 캔버스에는 가구·치수·손잡이. 손가락으로 움직이는 동안은 미리 그린 그림을 옮기고, 멈추면 그 배율로 또렷하게 다시 그린다. */
const FONT = '"Pretendard","Apple SD Gothic Neo","Malgun Gothic",sans-serif', INK = '#2b2622', PRI = '#b5563a', TEAL = '#17718a', AMBER = '#c8690a', GOOD = '#23824d', BAD = '#c8322b', LILAC = '#6d4fc0';
let cP, cT, gP, gT, DPR = 1, SW = 0, SH = 0, RUL = 24, base = null, planT = null, want = { plan: true, top: true }, raf = 0;
const toScreen = (x, y) => ({ x: x * S.view.k + S.view.x, y: y * S.view.k + S.view.y }), toWorld = (cx, cy) => { const r = cT.getBoundingClientRect(); return { x: (cx - r.left - S.view.x) / S.view.k, y: (cy - r.top - S.view.y) / S.view.k }; };
function need(plan) { if (plan) want.plan = true; want.top = true; if (!raf) raf = requestAnimationFrame(frame); }
function frame() { raf = 0; if (!S.type || !SW) return; if (want.plan) drawPlan(); if (want.top) drawTop(); want.plan = want.top = false; }
function sizeStage() {
  const r = $('stage').getBoundingClientRect(); DPR = Math.min(2, window.devicePixelRatio || 1); if (!r.width || !r.height) { SW = 0; return; }
  const w = Math.round(r.width), h = Math.round(r.height); if (w === SW && h === SH && cT.width === Math.round(w * DPR)) return; const old = { w: SW, h: SH };
  SW = w; SH = h; [cP, cT].forEach(c => { c.width = Math.round(w * DPR); c.height = Math.round(h * DPR); c.style.width = w + 'px'; c.style.height = h + 'px'; });
  if (S.type) { if (S.autoFit || !old.w) fit(); else { S.view.x += (w - old.w) / 2; S.view.y += (h - old.h) / 2; need(true); } }
}
/* 평면 그림 정보: 가변벽을 없애면 거기 달린 문도 뺀다 */
function planData(id, vars) { const P = PLAN[id]; P.id = id; P.closet = closetPx(id); P.fam = id.slice(0, 2); return vars === false ? { ...P, door: P.door.filter(d => !onVar(id, d)) } : P; }
const fixDraw = () => ({ closet: S.fix.closet, tall: S.fix.tall, boiler: S.fix.boiler && !boilerReal() });
function planOpt(k, o) { const t = turnOf(); return { k, floor: S.finish.floor, nums: S.opt.nums, vars: showVar, fix: fixDraw(), rot: t.r * Math.PI / 2, flip: !!t.f, ...o }; }
function turnCtx(g, t, k) { const b = baseType(t), o = t.o || NO_TURN, z = turnPt(0, 0, o, b.imgW, b.imgH), e = turnPt(1, 0, o, b.imgW, b.imgH), f = turnPt(0, 1, o, b.imgW, b.imgH); g.transform((e[0] - z[0]) * k, (e[1] - z[1]) * k, (f[0] - z[0]) * k, (f[1] - z[1]) * k, z[0] * k, z[1] * k); }
function baseImg() { // 움직이는 동안 쓸 한 장
  const key = S.type.id + JSON.stringify([turnOf(), S.finish.floor, S.opt.nums, showVar, fixDraw()]); if (base && base.key === key) return base;
  const k = 2.2, c = base ? base.c : document.createElement('canvas'); c.width = Math.ceil(S.type.imgW * k); c.height = Math.ceil(S.type.imgH * k); const g = c.getContext('2d'); g.save(); turnCtx(g, S.type, k); Plan2D.draw(g, planData(S.type.id, showVar), planOpt(k)); g.restore(); return base = { key, c, k };
}
function paper(g) { // 모눈종이: 큰 칸 1m, 작은 칸 10cm(크게 볼 때)
  const v = S.view; g.fillStyle = '#f6f1e8'; g.fillRect(0, 0, SW, SH); if (!S.opt.grid) return;
  const L = (st, c) => { const p = st * v.k; g.strokeStyle = c; g.lineWidth = 1; g.beginPath(); for (let x = ((v.x % p) + p) % p; x < SW; x += p) { const q = Math.round(x) + .5; g.moveTo(q, 0); g.lineTo(q, SH); } for (let y = ((v.y % p) + p) % p; y < SH; y += p) { const q = Math.round(y) + .5; g.moveTo(0, q); g.lineTo(SW, q); } g.stroke(); };
  if (v.k * 100 > 9) L(100, 'rgba(150,122,92,.07)'); else if (v.k * 500 > 18) L(500, 'rgba(150,122,92,.06)'); L(1000, 'rgba(150,122,92,.15)');
}
let moving = 0;
function drawPlan() {
  const v = S.view, kp = v.k * PXM, g = gP; g.setTransform(DPR, 0, 0, DPR, 0, 0); paper(g);
  clearTimeout(planT); planT = null;
  if (performance.now() < moving) { const b = baseImg(); g.imageSmoothingQuality = 'high'; g.drawImage(b.c, v.x, v.y, b.c.width / b.k * kp, b.c.height / b.k * kp); planT = setTimeout(() => { moving = 0; need(true); }, 130); return; }
  g.save(); g.translate(v.x, v.y); turnCtx(g, S.type, kp); Plan2D.draw(g, planData(S.type.id, showVar), planOpt(DPR * kp)); g.restore();
}
const nudge = () => { moving = performance.now() + 110; need(true); };

/* ---- 화면 이동·확대 ---- */
const KMIN = .018, KMAX = 1.1;
function fit() {
  if (!SW) return; const p = planSize(), pd = S.opt.dims, L = RUL + (pd ? 58 : 18), T = RUL + (pd ? 58 : 18), low = S.vm === 'split' && !document.body.classList.contains('port'), R = low ? 20 : 84, B = low ? 84 : 26, k = Math.min((SW - L - R) / p.w, (SH - T - B) / p.h);
  S.view = { k: clamp(k, KMIN, KMAX), x: L + (SW - L - R - p.w * k) / 2, y: T + (SH - T - B - p.h * k) / 2 }; S.autoFit = true; S.fitK = k; moving = 0; need(true); placeMini();
}
function zoomAt(f, sx, sy) { const v = S.view, k = clamp(v.k * f, KMIN, KMAX); v.x = sx - (sx - v.x) * k / v.k; v.y = sy - (sy - v.y) * k / v.k; v.k = k; S.autoFit = false; nudge(); placeMini(); }
function flyTo(v1) { // 부드럽게 옮겨 가기
  const v0 = { ...S.view }, t0 = performance.now(), id = flyTo.id = Math.random(), quick = matchMedia('(prefers-reduced-motion:reduce)').matches; S.autoFit = !!v1.fit;
  const step = () => { if (flyTo.id !== id) return; const t = quick ? 1 : Math.min(1, (performance.now() - t0) / 260), e = 1 - (1 - t) ** 3, lk = Math.log(v0.k) + (Math.log(v1.k) - Math.log(v0.k)) * e, k = Math.exp(lk), u = Math.abs(v1.k - v0.k) < 1e-6 ? e : (k - v0.k) / (v1.k - v0.k); S.view = { k, x: v0.x + (v1.x - v0.x) * u, y: v0.y + (v1.y - v0.y) * u }; t < 1 ? (nudge(), requestAnimationFrame(step)) : (moving = 0, need(true)); placeMini(); };
  step();
}
function flyFit() { const v = { ...S.view }, a = S.autoFit; fit(); const t = { ...S.view, fit: true }; S.view = v; S.autoFit = a; flyTo(t); }
function flyBox(b, pad) { const w = b.x2 - b.x1 + pad * 2, h = b.y2 - b.y1 + pad * 2, k = clamp(Math.min((SW - RUL - 84) / w, (SH - RUL - 30) / h), KMIN, .45); flyTo({ k, x: (SW + RUL - 60) / 2 - (b.x1 + b.x2) / 2 * k, y: (SH + RUL) / 2 - (b.y1 + b.y2) / 2 * k }); }

/* ---- 글자 상자 ---- */
function pill(g, x, y, txt, o) { // o: fill,color,stroke,size,rot,w
  const fs = o.size || 11; g.save(); g.translate(x, y); if (o.rot) g.rotate(o.rot * Math.PI / 180); g.font = `700 ${fs}px ${FONT}`; const w = o.w || g.measureText(txt).width + fs * 1.1, h = fs + 8 * (o.u || 1);
  g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, h / 2); g.fillStyle = o.fill || '#fff'; g.fill(); if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = o.u || 1; g.stroke(); }
  g.fillStyle = o.color || INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 0, fs * .06); g.restore(); return w;
}
let haloN = false; // 밤에는 글자를 밝게
function halo(g, x, y, txt, fs, col, w) { g.font = `${w || 700} ${fs}px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round'; g.lineWidth = fs * .3; g.strokeStyle = haloN ? 'rgba(20,26,48,.82)' : 'rgba(255,253,249,.9)'; g.strokeText(txt, x, y); g.fillStyle = haloN ? '#fbf0dc' : col; g.fillText(txt, x, y); }
const lineTo = (g, a, b, c, w, dash) => { g.strokeStyle = c; g.lineWidth = w; g.setLineDash(dash || []); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); g.setLineDash([]); };

/* ---- 치수 ---- */
const parseMM = s => parseInt(String(s).replace(/[^0-9]/g, ''), 10) || 0, REAL_C = '#c2402f';
function drawDims(g, ts, u, live) { // 평면 바깥 위쪽·왼쪽 치수줄
  const t = S.type; if (!t.dims || !t.dims.length) return; const o = ts(0, 0), C = '#8d8377', H = [], V = [];
  t.dims.forEach(d => Math.abs(d.a[1] - d.b[1]) < 1 ? H.push([d.a[0], d.b[0], parseMM(d.text)]) : V.push([d.a[1], d.b[1], parseMM(d.text)]));
  const chain = (S1, hor) => {
    if (!S1.length) return; const P = v => hor ? ts(v, 0).x : ts(0, v).y, edge = hor ? o.y : o.x, l1 = edge - 20 * u, l2 = edge - 43 * u, pt = (a, at) => hor ? { x: a, y: at } : { x: at, y: a };
    const pts = [...new Set(S1.flatMap(s => [s[0], s[1]]))], lo = Math.min(...pts), hi = Math.max(...pts), tick = (q, at) => lineTo(g, pt(q, at - 4.5 * u), pt(q, at + 4.5 * u), C, 1.2 * u);
    pts.forEach(v => lineTo(g, pt(P(v), l2 - 4 * u), pt(P(v), edge - 4 * u), 'rgba(141,131,119,.4)', .8 * u));
    if (t.est) { lineTo(g, pt(P(lo), l1), pt(P(hi), l1), C, u); lineTo(g, pt(P(lo), l2), pt(P(hi), l2), C, u); [lo, hi].forEach(v => tick(P(v), l2)); } else S1.forEach(s => lineTo(g, pt(P(s[0]), l1), pt(P(s[1]), l1), C, u));
    pts.forEach(v => tick(P(v), l1));
    const lab = (a, b, at, mm, bold) => { const len = Math.abs(P(b) - P(a)), s = fmt(mm), fs = (bold ? 11.5 : 10.5) * u; g.font = `700 ${fs}px ${FONT}`; if (len < g.measureText(s).width + 8 * u) return; const q = pt((P(a) + P(b)) / 2, at); pill(g, q.x, q.y, s, { size: fs, fill: 'rgba(246,241,232,.97)', color: bold ? INK : '#5a5148', rot: hor ? 0 : -90, u }); };
    S1.forEach(([a, b, mm]) => lab(a, b, l1, mm)); if (t.est) lab(lo, hi, l2, S1.reduce((s, x) => s + x[2], 0), true);
  };
  chain(H, true); chain(V, false);
}
function drawReal(g, ts, u, live) { // 방 안 치수 (99㎡는 실측, 나머지는 도면·환산값). 글자표끼리 안 겹치는 자리를 찾는다
  const t = S.type; if (!t.real) return;
  (t.marks || []).forEach(m => { if (m.t === '붙박이장' || m.t === '보일러' && !S.fix.boiler) return; const a = ts(m.x, m.y), b = ts(m.x + m.w, m.y + m.h), w = b.x - a.x, h = b.y - a.y, fs = 10 * u, v = h > w; g.fillStyle = 'rgba(255,226,92,.9)'; g.fillRect(a.x, a.y, w, h); g.strokeStyle = '#a87f00'; g.lineWidth = u; g.setLineDash([4 * u, 3 * u]); g.strokeRect(a.x, a.y, w, h); g.setLineDash([]); g.font = `700 ${fs}px ${FONT}`; if ((v ? h : w) < g.measureText(m.t).width + 4 || Math.min(w, h) < fs) return; g.save(); g.translate((a.x + b.x) / 2, (a.y + b.y) / 2); if (v) g.rotate(-Math.PI / 2); g.fillStyle = '#6d5300'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(m.t, 0, 0); g.restore(); });
  const used = [...(S.opt.rooms ? roomBox : []), ...fixLab], free = q => !used.some(o => Math.abs(q.x - o.x) < (q.w + o.w) / 2 && Math.abs(q.y - o.y) < (q.h + o.h) / 2), labs = []; let hid = 0;
  const W = (s, f) => { g.font = `700 ${f}px ${FONT}`; return g.measureText(s).width + f * 1.1; };
  t.real.map(r => { const a = ts(...r.a), b = ts(...r.b); return { r, a, b, L: Math.hypot(b.x - a.x, b.y - a.y), hor: Math.abs(a.y - b.y) < 1 }; }).sort((m, n) => n.L - m.L).forEach(({ r, a, b, L, hor }) => {
    const num = (r.ap ? '약 ' : '') + fmt(r.mm), fs = 10.5 * u, w0 = W(num, fs), h0 = fs + 8 * u, cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2; let put = null;
    if (L >= w0 + 8 * u) for (const k of [.5, .4, .6, .3, .7, .2, .8]) { const q = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k, w: hor ? w0 : h0, h: hor ? h0 : w0, fs, txt: num, rot: hor ? 0 : -90 }; if (free(q)) { put = q; break; } }
    if (!put && live && S.view.k < .035) { hid++; return; }
    if (!put) { const f2 = 9.5 * u, h = f2 + 8 * u; out: for (const s of r.label ? [num + ' ' + r.label, num] : [num]) { const w = W(s, f2), up = h / 2 + 4 * u, sd = w / 2 + 4 * u; for (const [x, y] of hor ? [[0, up], [0, -up], [w / 2, up], [-w / 2, up], [L / 2 + sd, 0], [-L / 2 - sd, 0], [0, up + h], [0, -up - h]] : [[sd, 0], [-sd, 0], [sd, h * .7], [sd, -h * .7], [-sd, h * .7], [-sd, -h * .7], [0, L / 2 + up], [0, -L / 2 - up]]) { const q = { x: cx + x, y: cy + y, w, h, fs: f2, txt: s, rot: 0 }; if (free(q)) { put = q; break out; } } } }
    if (!put) { hid++; return; } used.push(put); labs.push(put); lineTo(g, a, b, REAL_C, 1.2 * u);
    const ar = Math.min(6 * u, L / 3), dx = hor ? ar : 0, dy = hor ? 0 : ar, nx = hor ? 0 : ar * .5, ny = hor ? ar * .5 : 0; g.beginPath(); g.moveTo(a.x + dx + nx, a.y + dy + ny); g.lineTo(a.x, a.y); g.lineTo(a.x + dx - nx, a.y + dy - ny); g.moveTo(b.x - dx + nx, b.y - dy + ny); g.lineTo(b.x, b.y); g.lineTo(b.x - dx - nx, b.y - dy - ny); g.stroke();
  });
  labs.forEach(q => pill(g, q.x, q.y, q.txt, { size: q.fs, fill: 'rgba(255,253,249,.94)', stroke: 'rgba(194,64,47,.32)', color: REAL_C, rot: q.rot, u })); return hid;
}
function drawMeasure(g, m, ts, u, live) {
  const a = ts(m.x1, m.y1), b = ts(m.x2, m.y2), dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L * 7 * u, ny = dx / L * 7 * u; lineTo(g, a, b, 'rgba(255,255,255,.85)', 4.5 * u); lineTo(g, a, b, TEAL, 2 * u, live ? [7 * u, 4 * u] : null);
  [a, b].forEach(q => lineTo(g, { x: q.x - nx, y: q.y - ny }, { x: q.x + nx, y: q.y + ny }, TEAL, 2 * u)); let an = Math.atan2(dy, dx) * 180 / Math.PI; if (an > 90) an -= 180; if (an < -90) an += 180; const r = an * Math.PI / 180;
  const q = { x: (a.x + b.x) / 2 + Math.sin(r) * 15 * u, y: (a.y + b.y) / 2 - Math.cos(r) * 15 * u }; pill(g, q.x, q.y, `${fmt(Math.hypot(m.x2 - m.x1, m.y2 - m.y1))} ${S.unit}`, { size: 12.5 * u, fill: TEAL, color: '#fff', rot: an, u }); return q;
}

/* ---- 가구 ---- */
function drawItem(g, it, ts, k) {
  const c = ts(it.x, it.y), sp = sprite(it, k); g.save(); g.translate(c.x, c.y); g.rotate(it.rot * Math.PI / 180); if (it.flip) g.scale(-1, 1);
  if (sp) { const sx = it.w / sp.w * k, sy = it.d / sp.d * k; g.imageSmoothingQuality = 'high'; g.drawImage(sp.c, sp.x0 * sx, sp.y0 * sy, sp.pw * sx, sp.ph * sy); }
  else { g.fillStyle = it.color; g.strokeStyle = shade(it.color, -.35); g.lineWidth = 1; g.beginPath(); g.roundRect(-it.w * k / 2, -it.d * k / 2, it.w * k, it.d * k, Math.min(6, it.w * k * .1)); g.fill(); g.stroke(); }
  g.restore();
}
function boxPath(g, it, ts) { const P = corners(it).map(p => ts(p.x, p.y)); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); return P; }
function drawFurniture(g, ts, k, u, o) { // o.live 화면용, o.names 이름
  const ord = [...S.items].filter(i => !i.hidden).sort(byLayer), ov = o.live ? overlapSet() : new Set(), hits = o.live && S.opt.doors ? doorHits() : [], hd = new Set(hits.map(h => h.door));
  if (o.only === 'items') { ord.forEach(it => drawItem(g, it, ts, k)); return; }
  if (S.opt.doors && o.live) doors().forEach((d, n) => { const bad = hd.has(n), c = ts(d.x, d.y), r = d.r * k; g.beginPath(); g.moveTo(c.x, c.y); g.arc(c.x, c.y, r, d.a0, d.a0 + d.s * Math.PI / 2, d.s < 0); g.closePath(); g.fillStyle = bad ? 'rgba(200,50,43,.16)' : 'rgba(23,113,138,.055)'; g.fill(); g.strokeStyle = bad ? 'rgba(200,50,43,.8)' : 'rgba(23,113,138,.38)'; g.lineWidth = bad ? 1.6 : 1; g.setLineDash([5, 4]); g.beginPath(); g.arc(c.x, c.y, r, d.a0, d.a0 + d.s * Math.PI / 2, d.s < 0); g.stroke(); g.setLineDash([]); });
  const zs = []; if (S.opt.clear && o.live) ord.forEach(it => clearZones(it).forEach(z => zs.push([it, z])));
  const zone = ([it, z]) => { const c = ts(it.x, it.y); g.save(); g.translate(c.x, c.y); g.rotate(it.rot * Math.PI / 180); const x = (z.x - it.w / 2) * k, y = (z.y - it.d / 2) * k, w = z.w * k, h = z.d * k, C = z.bad ? BAD : GOOD; g.fillStyle = z.bad ? 'rgba(200,50,43,.12)' : 'rgba(35,130,77,.08)'; g.fillRect(x, y, w, h); g.strokeStyle = C; g.lineWidth = 1.2; g.setLineDash([5, 4]); g.strokeRect(x, y, w, h); g.setLineDash([]); if (Math.min(w, h) > 17) { g.translate(x + w / 2, y + h / 2); let a = it.rot + (z.v ? -90 : 0); g.rotate(z.v ? -Math.PI / 2 : 0); a = ((a % 360) + 360) % 360; if (a > 90 && a <= 270) g.rotate(Math.PI); g.fillStyle = C; g.font = `700 11px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText((z.bad ? '좁아요 ' : '') + fmt(z.need), 0, 0); } g.restore(); };
  zs.filter(z => !z[1].bad).forEach(zone);
  ord.forEach(it => { if (o.only !== 'marks') drawItem(g, it, ts, k); if (ov.has(it.id)) { boxPath(g, it, ts); g.fillStyle = 'rgba(200,50,43,.13)'; g.fill(); g.strokeStyle = BAD; g.lineWidth = 2; g.setLineDash([6, 4]); g.stroke(); g.setLineDash([]); } });
  zs.filter(z => z[1].bad).forEach(zone);
  if (o.names) ord.forEach(it => { const b = bbox(it), w = (b.x2 - b.x1) * k, h = (b.y2 - b.y1) * k, on = o.live && S.sel.includes(it.id), fs = clamp(Math.min(w, h) * .2, 10 * u, 13.5 * u), c = ts(it.x, it.y); g.font = `700 ${fs}px ${FONT}`; const tw = g.measureText(it.name).width; if (!on && (tw > w * 1.25 && tw > h * 1.3 || Math.min(w, h) < 15 * u)) return; g.save(); g.translate(c.x, c.y); if (tw > w * 1.05 && h > w * 1.3) g.rotate(-Math.PI / 2); halo(g, 0, 0, it.name, fs, INK); g.restore(); });
  if (o.live) ord.forEach(it => { if (it.lock) { const b = bbox(it), q = ts(b.x2, b.y1); lockMark(g, q.x - 9, q.y + 9); } });
  if (o.live && hits.length) [...hd].forEach(n => { const d = doors()[n], a = d.a0 + d.s * Math.PI / 4, q = ts(d.x + Math.cos(a) * d.r * .62, d.y + Math.sin(a) * d.r * .62); pill(g, q.x, q.y, '문에 걸려요', { size: 11, fill: BAD, color: '#fff' }); });
}
function lockMark(g, x, y) { g.fillStyle = 'rgba(43,38,34,.82)'; g.beginPath(); g.arc(x, y, 8, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.4; g.beginPath(); g.arc(x, y - 1.2, 2.2, Math.PI, 0); g.stroke(); g.fillStyle = '#fff'; g.fillRect(x - 3.1, y - 1, 6.2, 4.4); }
function drawMemo(g, ts, k) { S.memo.concat(S.live && S.live.p ? [S.live] : []).forEach(s => { const p = s.p, n = p.length; if (n < 2) return; g.strokeStyle = s.c; g.lineCap = g.lineJoin = 'round'; g.lineWidth = Math.max(1.2, s.w * k); g.beginPath(); let a = ts(p[0], p[1]); g.moveTo(a.x, a.y); if (n === 2) g.lineTo(a.x + .1, a.y); for (let i = 2; i < n - 2; i += 2) { const b = ts(p[i], p[i + 1]), c = ts(p[i + 2], p[i + 3]); g.quadraticCurveTo(b.x, b.y, (b.x + c.x) / 2, (b.y + c.y) / 2); } if (n > 2) { a = ts(p[n - 2], p[n - 1]); g.lineTo(a.x, a.y); } g.stroke(); g.lineCap = 'butt'; }); }
let roomBox = [];
function drawRooms(g, ts, k, u) {
  const boxes = S.items.map(i => { const b = bbox(i), p = ts(b.x1, b.y1), q = ts(b.x2, b.y2); return [Math.min(p.x, q.x), Math.min(p.y, q.y), Math.max(p.x, q.x), Math.max(p.y, q.y)]; }), hit = (x, y, w, h) => boxes.some(b => x + w / 2 > b[0] && x - w / 2 < b[2] && y + h / 2 > b[1] && y - h / 2 < b[3]);
  roomBox = []; roomSpots().forEach((r, i) => {
    const big = !r.small, fs = big ? clamp(k * 230, 12 * u, 17 * u) : 11 * u; if (r.small && k < .045 * u) return;
    g.font = `800 ${fs}px sans-serif`; const nw = g.measureText(r.n).width * 1.08, at = (dx, dy) => { const q = pxPt(r.x + dx, r.y + dy); return ts(q[0], q[1]); };
    // 가구에 가리면 방 안에서 빈 자리를 찾고, 없으면 크기 글을 빼고, 그래도 없으면 쓰지 않는다
    const W = (r.w || 2200) / PXM * .3, H = (r.d || 1800) / PXM * .3, tries = [[0, 0], [0, -.5], [0, .5], [0, -1], [0, 1], [-.6, 0], [.6, 0], [-.7, -.8], [.7, -.8], [-.7, .8], [.7, .8]], find = (w, h) => { for (const [i, j] of big ? tries : tries.slice(0, 1)) { const c = at(i * W, j * H); if (!hit(c.x, c.y, w, h)) return c; } return null; };
    let sz = r.w && r.w * k > 72 * u, c = find(sz ? Math.max(nw, 72 * u) : nw, fs + (sz ? 18 * u : 2)); if (!c && sz) { sz = false; c = find(nw, fs + 2); } if (!c) return;
    halo(g, c.x, c.y - (sz ? 7 * u : 0), r.n, fs, big ? '#5b4a3a' : '#6f6459', 800); roomBox.push({ i, x: c.x, y: c.y, w: Math.max(nw, sz ? 70 * u : 0) + 4, h: fs + (sz ? 20 * u : 4) });
    if (sz) { const odd = turnOf().r % 2, w = odd ? r.d : r.w, d = odd ? r.w : r.d; halo(g, c.x, c.y + 10 * u, `약 ${(w / 1000).toFixed(1)}×${(d / 1000).toFixed(1)}m`, 10.5 * u, '#85786a', 600); }
  });
}

/* ---- 붙박이장·보일러 이름표. 없앤 자리는 점선으로 남겨 두고 누르면 다시 생긴다 (저장하는 그림에는 안 나옴) ---- */
let fixLab = [];
function drawFix(g, ts, k, u, live) {
  fixLab = []; Object.keys(FIX0).forEach(n => fixBoxes(n).forEach(b => { let put = false; // 키친핏 장은 뺐을 때 점선도 안 남긴다
    const on = S.fix[n]; if (!on && (!live || n === 'tall')) return; const a = ts(b.x1, b.y1), c = ts(b.x2, b.y2), w = c.x - a.x, h = c.y - a.y, v = h > w * 1.15, L = Math.max(w, h), D = Math.min(w, h), x = a.x + w / 2, y = a.y + h / 2;
    if (on && n === 'boiler' && boilerReal()) return; if (!on) { g.fillStyle = 'rgba(255,250,243,.72)'; g.strokeStyle = 'rgba(181,86,58,.85)'; g.lineWidth = 1.4; g.setLineDash([5, 4]); g.beginPath(); g.roundRect(a.x + .7, a.y + .7, w - 1.4, h - 1.4, 4); g.fill(); g.stroke(); g.setLineDash([]); }
    for (const [s, f] of on ? [[FIXN[n], 11.5], [FIXN[n], 9.5]] : [['+ ' + FIXN[n], 11.5], ['+ ' + FIXN[n], 9.5], ['+', 15]]) {
      const fs = f * u; g.font = `700 ${fs}px ${FONT}`; const tw = g.measureText(s).width; if (tw > L - 3 * u || fs > D - 1) continue;
      g.save(); g.translate(x, y); if (v) g.rotate(-Math.PI / 2); if (on) halo(g, 0, 0, s, fs, '#5b4a3a', 700); else { g.fillStyle = PRI; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, 0, fs * .05); } g.restore(); fixLab.push({ x, y, w: (v ? fs : tw) + 4, h: (v ? tw : fs) + 4 }); put = s.length > 1; if (put) break;
    }
    if (put || w * h < 60 * u * u || !on && !live) return; const s = (on ? '' : '+ ') + FIXN[n], fs = 10.5 * u, sp = n === 'boiler' && roomSpots().find(r => r.n.startsWith('다용도실')); if (!sp) return; // 자리가 좁으면 이름을 방 안쪽 바로 옆에 쓴다
    g.font = `700 ${fs}px ${FONT}`; const tw = g.measureText(s).width, c0 = pxPt(sp.x, sp.y), q = ts(c0[0], c0[1]), bw = tw + 6 * u, bh = fs + 5 * u, clear = o => ![...(S.opt.rooms ? roomBox : []), ...fixLab].some(z => Math.abs(o.x - z.x) < (o.w + z.w) / 2 && Math.abs(o.y - z.y) < (o.h + z.h) / 2);
    const dx = Math.sign(q.x - x) || 1, dy = Math.sign(q.y - y) || 1, ax = dx * (w / 2 + bw / 2 + 2 * u), ay = dy * (h / 2 + bh / 2 + u);
    for (const [ox, oy] of v ? [[ax, 0], [ax, -dy * L / 2], [ax, dy * L / 2], [0, ay]] : [[0, ay], [ax, 0], [dx * L / 2, ay], [dx * L, ay]]) { const o = { x: x + ox, y: y + oy, w: bw, h: bh }; if (!clear(o)) continue; halo(g, o.x, o.y, s, fs, on ? '#5b4a3a' : PRI, 700); fixLab.push(o); return; }
  }));
}
function fixAt(x, y, touch) { // 누른 자리의 붙박이장·보일러. 보일러는 작아서 손끝 여유를 준다
  let r = null, best = 1e9; const min = touch ? 21 : 9; Object.keys(FIX0).forEach(n => { if (n === 'tall' && !S.fix.tall) return; fixBoxes(n).forEach(b => {
    const a = toScreen(b.x1, b.y1), c = toScreen(b.x2, b.y2), dx = Math.max(a.x - x, x - c.x, 0), dy = Math.max(a.y - y, y - c.y, 0); if (dx <= Math.max(5, min - (c.x - a.x) / 2) && dy <= Math.max(5, min - (c.y - a.y) / 2) && dx + dy < best) { best = dx + dy; r = { n, exact: !dx && !dy }; }
  }); }); return r;
}

/* ---- 벽걸이 TV 보는 거리 ---- */
function drawTv(g, it) {
  const s = tvSize(it.inch || 55), a = it.rot * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), W2 = (x, y) => { const lx = x - it.w / 2, ly = y - it.d / 2; return toScreen(it.x + lx * cs - ly * sn, it.y + lx * sn + ly * cs); }, far = s.diag * 1.5, sp = it.w * .9, P = [W2(0, it.d), W2(-sp, it.d + far), W2(it.w + sp, it.d + far), W2(it.w, it.d)];
  g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.fillStyle = 'rgba(109,79,192,.08)'; g.fill();
  [[s.diag, '가까이 '], [far, '멀리 ']].forEach(([dd, n]) => { const e = sp * dd / far, p = W2(-e, it.d + dd), q = W2(it.w + e, it.d + dd); lineTo(g, p, q, LILAC, 1.4, [6, 4]); pill(g, (p.x + q.x) / 2, (p.y + q.y) / 2, `보기 좋은 거리 ${n}${(dd / 1000).toFixed(1)}m`, { size: 11, fill: '#fff', stroke: LILAC, color: LILAC }); });
}

/* ---- 고른 가구 손잡이 ---- */
const HR = 15; let handles = [];
function drawSel(g) {
  handles = []; const L = selItems().filter(i => !i.hidden); if (!L.length) return; const it = L.length === 1 ? L[0] : null, busy = drag && drag.moved;
  L.forEach(i => { boxPath(g, i, toScreen); g.strokeStyle = '#fff'; g.lineWidth = 4.5; g.stroke(); g.strokeStyle = PRI; g.lineWidth = 2.2; g.stroke(); });
  if (!it) { const b = bboxAll(L), a = toScreen(b.x1, b.y1), c = toScreen(b.x2, b.y2); g.strokeStyle = 'rgba(181,86,58,.6)'; g.lineWidth = 1.3; g.setLineDash([6, 4]); g.strokeRect(a.x - 8, a.y - 8, c.x - a.x + 16, c.y - a.y + 16); g.setLineDash([]); return; }
  if (it.kind === 'walltv') drawTv(g, it);
  if (S.opt.gaps && square(it)) drawGaps(g, bbox(it), [it.id]);
  if (it.lock) return;
  const P = corners(it).map(p => toScreen(p.x, p.y)), a = it.rot * Math.PI / 180, hw = it.w * S.view.k / 2, hd = it.d * S.view.k / 2, gx = Math.max(hw + 11, 30) - hw, gy = Math.max(hd + 11, 30) - hd, c = toScreen(it.x, it.y), at = (x, y) => ({ x: c.x + x * Math.cos(a) - y * Math.sin(a), y: c.y + x * Math.sin(a) + y * Math.cos(a) });
  if (!busy || drag.type === 'rot') { const p = at(0, -hd), q = at(0, -hd - gy - 30); lineTo(g, p, q, PRI, 1.6); g.fillStyle = '#fff'; g.strokeStyle = PRI; g.lineWidth = 2; g.beginPath(); g.arc(q.x, q.y, HR, 0, 7); g.fill(); g.stroke(); g.lineWidth = 1.8; g.beginPath(); g.arc(q.x, q.y, 6.2, -.6, 4.2); g.stroke(); g.fillStyle = PRI; g.beginPath(); const e = { x: q.x + Math.cos(-.6) * 6.2, y: q.y + Math.sin(-.6) * 6.2 }; g.moveTo(e.x + 3.6, e.y + 1.2); g.lineTo(e.x - 3.8, e.y + .4); g.lineTo(e.x + 1.4, e.y - 5); g.closePath(); g.fill(); handles.push({ h: 'rot', x: q.x, y: q.y }); if (busy) pill(g, q.x, q.y - 28, Math.round(it.rot) + '°', { size: 13, fill: PRI, color: '#fff' }); }
  if (!busy || drag.type === 'rs') { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([sx, sy]) => { const q = at(sx * (hw + gx), sy * (hd + gy)), p = at(sx * hw, sy * hd); lineTo(g, p, q, 'rgba(181,86,58,.55)', 1); g.fillStyle = '#fff'; g.strokeStyle = PRI; g.lineWidth = 2; g.save(); g.translate(q.x, q.y); g.rotate(a); g.beginPath(); g.roundRect(-7, -7, 14, 14, 4); g.fill(); g.stroke(); g.restore(); handles.push({ h: 'rs', sx, sy, x: q.x, y: q.y }); });
    const w = at(0, hd + gy + 16), d = at(hw + gx + 24, 0); pill(g, w.x, w.y, '가로 ' + fmt(it.w), { size: 11.5, fill: PRI, color: '#fff' }); pill(g, d.x, d.y, '깊이 ' + fmt(it.d), { size: 11.5, fill: PRI, color: '#fff' }); }
}
function drawGaps(g, r, skip) {
  const G = gapGuides(r, skip), a0 = toScreen(r.x1, r.y1), a1 = toScreen(r.x2, r.y2), cx = (a0.x + a1.x) / 2, cy = (a0.y + a1.y) / 2, W = a1.x - a0.x, H = a1.y - a0.y, gx = Math.max(W / 2 + 11, 30), gy = Math.max(H / 2 + 11, 30), used = [{ x: cx, y: cy, w: W, h: H }, { x: cx, y: cy + gy + 16, w: 84, h: 22 }, { x: cx + gx + 24, y: cy, w: 84, h: 22 }, { x: cx, y: cy - gy - 30, w: 34, h: 34 }];
  G.forEach(q => {
    if (q.g <= 15) { lineTo(g, toScreen(q.edge[0], q.edge[1]), toScreen(q.edge[2], q.edge[3]), GOOD, 4.5); return; }
    const C = q.g < 600 ? AMBER : TEAL, a = toScreen(q.a.x, q.a.y), b = toScreen(q.b.x, q.b.y); if (Math.hypot(b.x - a.x, b.y - a.y) < 6) return; const hor = q.k === 'L' || q.k === 'R'; lineTo(g, a, b, C, 1.5, [5, 3]); [a, b].forEach(p => lineTo(g, hor ? { x: p.x, y: p.y - 6 } : { x: p.x - 6, y: p.y }, hor ? { x: p.x, y: p.y + 6 } : { x: p.x + 6, y: p.y }, C, 1.6));
    const s = `${q.what} ${fmt(q.g)}`; g.font = `700 12px ${FONT}`; const w = g.measureText(s).width + 14, h = 21, cs = []; [(q.k === 'L' || q.k === 'T') ? .42 : .58, .5, .25, .75].forEach(f => [0, -1, 1, -2, 2].map(n => n * (h + 3)).forEach(o => cs.push({ x: a.x + (b.x - a.x) * f + (hor ? 0 : o * 2.2), y: a.y + (b.y - a.y) * f + (hor ? o : 0) })));
    const p = cs.find(c => !used.some(u => Math.abs(u.x - c.x) < (u.w + w) / 2 + 2 && Math.abs(u.y - c.y) < (u.h + h) / 2 + 2)); if (!p) return; used.push({ ...p, w, h }); pill(g, p.x, p.y, s, { size: 12, fill: '#fff', stroke: C, color: C });
  });
}

/* ---- 자(눈금): 위·왼쪽 가장자리. 고른 가구가 차지한 칸을 색으로 ---- */
function drawRuler(g) {
  const v = S.view, st = [100, 200, 500, 1000, 2000].find(s => s * v.k >= 38) || 5000, sub = st / (st === 200 || st === 2000 ? 4 : 5), L = selItems(), b = L.length ? bboxAll(L) : null;
  g.fillStyle = 'rgba(255,253,249,.96)'; g.fillRect(0, 0, SW, RUL); g.fillRect(0, 0, RUL, SH);
  if (b) { g.fillStyle = 'rgba(181,86,58,.2)'; const p = toScreen(b.x1, b.y1), q = toScreen(b.x2, b.y2); g.fillRect(Math.max(RUL, p.x), 0, Math.max(0, q.x - Math.max(RUL, p.x)), RUL); g.fillRect(0, Math.max(RUL, p.y), RUL, Math.max(0, q.y - Math.max(RUL, p.y))); }
  g.fillStyle = '#7b6f62'; g.font = `600 9.5px ${FONT}`; g.strokeStyle = '#b9ab9a'; g.lineWidth = 1; g.beginPath(); const lab = m => st >= 1000 ? m / 1000 + 'm' : S.unit === 'cm' ? m / 10 : m;
  for (let i = Math.ceil((RUL - v.x) / v.k / sub); i * sub * v.k + v.x < SW; i++) { const x = Math.round(i * sub * v.k + v.x) + .5, m = i * sub, big = Math.abs(m % st) < 1e-6; g.moveTo(x, RUL); g.lineTo(x, RUL - (big ? 9 : 4)); if (big) { g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(lab(m), x + 3, 3); } }
  for (let i = Math.ceil((RUL - v.y) / v.k / sub); i * sub * v.k + v.y < SH; i++) { const y = Math.round(i * sub * v.k + v.y) + .5, m = i * sub, big = Math.abs(m % st) < 1e-6; g.moveTo(RUL, y); g.lineTo(RUL - (big ? 9 : 4), y); if (big) { g.save(); g.translate(3, y + 3); g.rotate(Math.PI / 2); g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText(lab(m), 0, 0); g.restore(); } }
  g.stroke(); g.fillStyle = '#fffdf9'; g.fillRect(0, 0, RUL, RUL); g.strokeStyle = '#e0d5c6'; g.beginPath(); g.moveTo(RUL + .5, RUL); g.lineTo(RUL + .5, SH); g.moveTo(RUL, RUL + .5); g.lineTo(SW, RUL + .5); g.stroke(); g.fillStyle = '#9a8c7c'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(S.unit === 'cm' ? 'cm' : 'mm', RUL / 2, RUL / 2);
}
let pathImg = null;
function drawPath(g) { const r = S.path; if (!r) return; if (!pathImg || pathImg.r !== r) { const c = document.createElement('canvas'); c.width = r.nx; c.height = r.ny; const x = c.getContext('2d'), d = x.createImageData(r.nx, r.ny); for (let i = 0; i < r.out.length; i++) if (r.out[i]) { const q = r.out[i] === 1 ? [35, 130, 77, 74] : [210, 60, 40, 150]; d.data.set(q, i * 4); } x.putImageData(d, 0, 0); pathImg = { r, c }; } const a = toScreen(0, 0); g.imageSmoothingEnabled = true; g.drawImage(pathImg.c, a.x, a.y, r.nx * r.G * S.view.k, r.ny * r.G * S.view.k); }

function drawTop() {
  const g = gT, k = S.view.k; g.setTransform(DPR, 0, 0, DPR, 0, 0); g.clearRect(0, 0, SW, SH); const nt = haloN = night(); if (nt) { g.fillStyle = 'rgba(52,62,104,.13)'; g.fillRect(0, 0, SW, SH); drawFurniture(g, toScreen, k, 1, { live: true, only: 'items' }); drawNight(g, toScreen, k); }
  if (S.opt.rooms) drawRooms(g, toScreen, k, 1); drawFix(g, toScreen, k, 1, true); if (S.path) drawPath(g);
  if (S.opt.real) S.hid = drawReal(g, toScreen, 1, true);
  drawFurniture(g, toScreen, k, 1, { live: true, names: S.opt.names, only: nt ? 'marks' : '' }); if (S.opt.dims) drawDims(g, toScreen, 1, true); if (nt) drawBulbs(g, toScreen); haloN = false;
  S.measPos = S.measures.map(m => drawMeasure(g, m, toScreen, 1)); if (S.live && S.live.x1 != null) drawMeasure(g, S.live, toScreen, 1, true);
  if (drag && drag.guide) { const q = drag.guide; if (q.x != null) lineTo(g, { x: q.x * k + S.view.x, y: 0 }, { x: q.x * k + S.view.x, y: SH }, 'rgba(181,86,58,.45)', 1, [4, 4]); if (q.y != null) lineTo(g, { x: 0, y: q.y * k + S.view.y }, { x: SW, y: q.y * k + S.view.y }, 'rgba(181,86,58,.45)', 1, [4, 4]); }
  if (S.vm !== '3d') drawSel(g); drawMemo(g, toScreen, k);
  if (drag && drag.type === 'lasso') { g.fillStyle = 'rgba(181,86,58,.1)'; g.strokeStyle = PRI; g.lineWidth = 1.5; g.setLineDash([6, 4]); const x = Math.min(drag.sx, drag.ex), y = Math.min(drag.sy, drag.ey), w = Math.abs(drag.ex - drag.sx), h = Math.abs(drag.ey - drag.sy); g.fillRect(x, y, w, h); g.strokeRect(x, y, w, h); g.setLineDash([]); }
  drawMe(g); drawRuler(g);
}
