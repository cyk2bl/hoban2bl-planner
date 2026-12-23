/* ---- 3D 실사판 5: 집 (벽·창·문·바닥·주방·욕실) ---- */
// 사각형 묶음의 바깥 면만 뽑기 → [x0,z0,x1,z1,nx,nz]
function outline3(rects) {
  const xs = [...new Set(rects.flatMap(r => [r[0], r[0] + r[2]]))].sort((a, b) => a - b), ys = [...new Set(rects.flatMap(r => [r[1], r[1] + r[3]]))].sort((a, b) => a - b), nx = xs.length - 1, ny = ys.length - 1, out = [];
  const G = []; for (let j = 0; j < ny; j++) { G.push([]); for (let i = 0; i < nx; i++) { const x = (xs[i] + xs[i + 1]) / 2, y = (ys[j] + ys[j + 1]) / 2; G[j].push(rects.some(r => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3])); } }
  const g = (i, j) => !!(G[j] && G[j][i]);
  for (let j = 0; j <= ny; j++) for (const s of [-1, 1]) { let st = -1; for (let i = 0; i <= nx; i++) { const f = i < nx && (s < 0 ? g(i, j) && !g(i, j - 1) : g(i, j - 1) && !g(i, j)); if (f && st < 0) st = i; if (!f && st >= 0) { out.push([xs[st], ys[j], xs[i], ys[j], 0, s]); st = -1; } } }
  for (let i = 0; i <= nx; i++) for (const s of [-1, 1]) { let st = -1; for (let j = 0; j <= ny; j++) { const f = j < ny && (s < 0 ? g(i, j) && !g(i - 1, j) : g(i - 1, j) && !g(i, j)); if (f && st < 0) st = j; if (!f && st >= 0) { out.push([xs[i], ys[st], xs[i], ys[j], s, 0]); st = -1; } } }
  return out;
}
const inR = (rs, x, y) => rs.some(r => x > r[0] && x < r[0] + r[2] && y > r[1] && y < r[1] + r[3]);
/* 욕실 기구: 뒤(벽 쪽) = -z */
function toilet3(g, W, D) {
  const T = THREE, m = matCer(), add = (ge, x, y, z) => { const k = new T.Mesh(ge, m); k.position.set(x, y, z); g.add(k); }, s = Math.min(1.15, W / .4), w = .185 * s, l = D * .36;
  add(loftGeo([[0, .11, l * .72, -.02, 2.6], [.12, .115, l * .74, -.02, 2.5], [.28, w * .85, l * .92, .01, 2.3], [.385, w, l, .02, 2.2], [.4, w * .96, l * .97, .02, 2.2], [.4, .001, .001, .02]]), 0, 0, D * .13);
  add(loftGeo([[.402, w * 1.02, l * 1.02, 0, 2.25], [.425, w * 1.02, l * 1.02, 0, 2.25], [.438, w * .94, l * .95, 0, 2.25], [.44, .001, .001, 0]]), 0, 0, D * .15);
  add(softGeo(W * .94, .38, .17, .03), 0, .58, -D / 2 + .09); add(softGeo(W * .98, .03, .185, .012), 0, .785, -D / 2 + .092);
}
function faucet3(g, x, y, z) { const T = THREE, f = matMetal(), a = new T.Mesh(new T.CylinderGeometry(.016, .02, .13, 14), f), b = new T.Mesh(softGeo(.026, .016, .13, .006), f); a.position.set(x, y + .065, z); b.position.set(x, y + .125, z + .055); g.add(a, b); }
function basin3(g, W, D, y) {
  const T = THREE, m = matCer(), k = new T.Mesh(loftGeo([[-.2, W * .16, D * .2, -D * .2, 3], [-.12, W * .34, D * .36, -D * .08, 3], [-.03, W * .49, D * .49, 0, 4], [0, W * .5, D * .5, 0, 4.4], [.004, W * .47, D * .47, 0, 4.2], [-.02, W * .4, D * .34, D * .06, 3], [-.1, W * .28, D * .24, D * .06, 2.4], [-.115, .001, .001, D * .06]]), m); k.position.y = y; g.add(k);
  faucet3(g, 0, y, -D * .37); const p = new T.Mesh(softGeo(.18, y - .2, .15, .05), m); p.position.set(0, (y - .2) / 2, -D * .3); g.add(p);
}
function tub3(g, W, D, h) { const a = W / 2, b = D / 2, s = (h || .55) / .55; g.add(new THREE.Mesh(loftGeo([[0, a, b, 0, 16], [.53 * s, a, b, 0, 16], [.55 * s, a * .992, b * .985, 0, 14], [.55 * s, a * .9, b * .82, 0, 6], [.5 * s, a * .87, b * .77, 0, 5], [.18 * s, a * .78, b * .64, 0, 4], [.13 * s, a * .7, b * .55, 0, 3.5], [.13 * s, .001, .001, 0]], 48), matCer())); }

function house3(T, f, group) {
  const g = new T.Group(), H = M(CEIL), U = v => v * PX, tone = f.tone, W3 = R3.wallMat, CAP = R3.capMat;
  const box = (x, z, w, d, y0, y1, m, r) => { const k = new T.Mesh(softGeo(w, y1 - y0, d, r == null ? .004 : r), m); k.position.set(x + w / 2, (y0 + y1) / 2, z + d / 2); g.add(k); return k; };
  const bx = (q, y0, y1, m, r, gr) => { gr = gr || 0; return box(U(q[0]) - gr, U(q[1]) - gr, U(q[2]) + 2 * gr, U(q[3]) + 2 * gr, y0, y1, m, r); };
  const inset = (q, v) => [q[0] + v, q[1] + v, q[2] - 2 * v, q[3] - 2 * v];
  const quads = (list, m) => { const P = [], N = [], uv = []; list.forEach(([a, b, c, d, n, t]) => [a, b, c, a, c, d].forEach(v => { P.push(...v); N.push(...n); const q = t(v); uv.push(q[0], q[1]); })); const k = new T.Mesh(geoOf3(P, N, uv), m); g.add(k); return k; };
  const floor = (rects, y, m, swap) => quads(rects.map(([a, b, w, h]) => { const x0 = U(a), z0 = U(b), x1 = U(a + w), z1 = U(b + h); return [[x0, y, z0], [x0, y, z1], [x1, y, z1], [x1, y, z0], [0, 1, 0], v => swap ? [v[2], v[0]] : [v[0], v[2]]]; }), m);
  const under = (rects, y, m) => quads(rects.map(([a, b, w, h]) => { const x0 = U(a), z0 = U(b), x1 = U(a + w), z1 = U(b + h); return [[x0, y, z1], [x0, y, z0], [x1, y, z0], [x1, y, z1], [0, -1, 0], v => [v[0], v[2]]]; }), m);
  const wallFaces = (rects, y0, y1, m) => quads(outline3(rects).map(([a, b, c, d, nx, nz]) => { const rev = nx < 0 || nz > 0, A = rev ? [U(a), U(b)] : [U(c), U(d)], B = rev ? [U(c), U(d)] : [U(a), U(b)]; return [[A[0], y0, A[1]], [B[0], y0, B[1]], [B[0], y1, B[1]], [A[0], y1, A[1]], [nx, 0, nz], v => [v[0] + v[2], v[1]]]; }), m);
  const put = (q, side, build) => { const o = new T.Group(), w = U(q[2]), d = U(q[3]), s = side === 'l' || side === 'r'; build(o, s ? d : w, s ? w : d); o.position.set(U(q[0]) + w / 2, 0, U(q[1]) + d / 2); o.rotation.y = { u: 0, r: -Math.PI / 2, l: Math.PI / 2, d: Math.PI }[side]; g.add(o); };
  /* 바닥 */
  const wood = mt3('floor' + tone, { map: tex3('planks' + tone, 2048, 1024, [2.4, 1.2], drawPlanks(tone)), bumpMap: tex3('planksB', 2048, 1024, [2.4, 1.2], drawPlanks(0, 1), { data: 1 }), bumpScale: 1.1, roughness: .42, envMapIntensity: .5 });
  const bathF = mt3('bathF', { map: tex3('tileD', 512, 512, [.6, .6], drawTile(2, [128, 127, 126], '#a5a4a2', .1)), roughness: .5 }), balF = mt3('balF', { map: tex3('tileL', 512, 512, [.6, .6], drawTile(2, [205, 198, 190], '#efece7', .07)), roughness: .62 });
  const grey = f.dir || (tone && !f.isl), hallF = mt3('hallF' + (grey ? 1 : 0), { map: grey ? tex3('marG', 512, 512, [.6, .6], drawMarble([150, 149, 147], '215,215,212', 'rgba(110,110,108,.7)')) : tex3('marW', 512, 512, [.6, .6], drawMarble([236, 233, 227], '150,146,138', 'rgba(190,186,178,.8)')), roughness: .2 });
  floor(f.foot, 0, wood, f.dir); floor(f.bath, .003, bathF); floor(f.bal, .003, balF); floor(f.hall, .003, hallF); floor(f.sill, .006, matTop(tone));
  // 천장: 아래에서 볼 때만 보이는 면 (위에서 보면 저절로 사라짐)
  const ceil = mt3('ceil', { color: '#f7f5f1', roughness: 1, envMapIntensity: 1.15 }); ceil.userData.noCast = true; under(f.foot, H - .005, ceil);
  /* 벽 + 창 */
  wallFaces(f.w, 0, H, W3); const caps = [...f.w];
  const frame = matPaint('#f4f4f1', .4), gl = matGlass(), HEAD = 2.2, SILL = { L: .12, N: .9, K: 1.12, B: .95, D: .06, V: 1.05 };
  f.win.forEach(([k, x, y, w, h]) => {
    const hor = w > h, y0 = SILL[k], r = [[x, y, w, h]]; wallFaces(r, 0, y0, W3); wallFaces(r, HEAD, H, W3); under(r, HEAD, W3); caps.push(r[0]);
    box(U(x) + .001, U(y) - .015, U(w) - .002, U(h) + .03, y0 - .02, y0 + .012, matTop(0));
    const L = U(hor ? w : h), th = U(hor ? h : w), o = new T.Group(), A = (ww, hh, dd, a, b, c, m) => { const q = new T.Mesh(softGeo(ww, hh, dd, .004), m); q.position.set(a, b, c); o.add(q); return q; }, hh = HEAD - y0, d = Math.min(.12, th * .6);
    A(L, .045, d, 0, y0 + .03, 0, frame); A(L, .045, d, 0, HEAD - .0225, 0, frame); [-1, 1].forEach(s => A(.045, hh, d, s * (L / 2 - .0225), y0 + hh / 2, 0, frame));
    if (k === 'V') for (let q = y0 + .1; q < HEAD - .06; q += .075) A(L - .08, .012, .07, 0, q, 0, matPaint('#8f9599', .5)).rotation.x = .6;
    else { const n = L > 2.6 ? 3 : 2, pw = (L - .09) / n; for (let i = 0; i < n; i++) { const cx = -L / 2 + .045 + pw * (i + .5), cz = (i % 2 ? 1 : -1) * d * .22, a = pw + .03, hy = y0 + hh / 2; [-1, 1].forEach(s => { A(.045, hh - .09, .035, cx + s * (a / 2 - .0225), hy, cz, frame); A(a, .05, .035, cx, hy + s * (hh / 2 - .07), cz, frame); }); A(a - .08, hh - .18, .008, cx, hy, cz, gl); } }
    o.position.set(U(x + w / 2), 0, U(y + h / 2)); if (!hor) o.rotation.y = Math.PI / 2; g.add(o);
  });
  caps.push(f.ent); wallFaces([f.ent], 2.12, H, W3); under([f.ent], 2.12, W3); floor([f.ent], .008, matTop(1));
  floor(caps, H, CAP); // 자른 면
  /* 걸레받이 */
  const bb = matPaint(tone ? '#efece5' : '#e9e3d8', .5), noB = [...f.bath, ...f.bal, ...f.hall, ...f.shoe, ...f.pan, ...f.counter, ...f.tall, ...f.win.map(q => q.slice(1))];
  outline3(f.w).forEach(([a, b, c, d, nx, nz]) => { const mx = (a + c) / 2 + nx * 3, my = (b + d) / 2 + nz * 3; if (!inR(f.foot, mx, my) || inR(noB, mx, my) || inR(f.w, mx, my)) return; const L = nz ? U(c - a) : U(d - b); if (L < .06) return; const k = new T.Mesh(softGeo(nz ? L : .012, .07, nz ? .012 : L, .003), bb); k.position.set(U((a + c) / 2) + nx * .006, .035, U((b + d) / 2) + nz * .006); g.add(k); });
  /* 문 */
  f.door.forEach(([hx, hy, ex, ey, L, k]) => {
    const o = new T.Group(), w = U(L), m = k === 'e' ? matPaint('#4b4038', .4) : matPaint(tone ? '#f1eee8' : '#e2d8c9', .45), h = 2.08, A = (ww, hh, dd, a, b, c, mm, r) => { const q = new T.Mesh(softGeo(ww, hh, dd, r || .005), mm); q.position.set(a, b, c); o.add(q); };
    if (k === 'g') { [.03, w - .03].forEach(x => A(.06, h, .04, x, h / 2, 0, frame)); [.05, 1.0, h - .04].forEach(y => A(w, .08, .04, w / 2, y, 0, frame)); A(w - .1, h - .1, .008, w / 2, h / 2, 0, gl); }
    else { A(w, h, .042, w / 2, h / 2 + .01, 0, m); if (k === 'i') [.52, 1.5].forEach((y, i) => [-1, 1].forEach(s => A(w - .24, i ? .95 : .7, .008, w / 2, y, s * .021, m, .003))); }
    [-1, 1].forEach(s => { A(.025, .025, .05, w - .07, 1, s * .04, matMetal()); if (k === 'e') A(.025, .4, .02, w - .07, 1, s * .07, matMetal('#8c8780')); else A(.12, .018, .018, w - .12, 1, s * .06, matMetal()); });
    o.position.set(U(hx), 0, U(hy)); o.rotation.y = -Math.atan2(ey - hy, ex - hx); g.add(o);
  });
  /* 수납: 신발장·팬트리·키큰장 */
  const cab = matPaint(tone ? '#f2f1ed' : '#e6ded1', .42), gap = matPaint('#6d675f', .9);
  const seams = (q, y0, y1, step) => { const x = U(q[0]), z = U(q[1]), w = U(q[2]), d = U(q[3]), hor = w > d, L = hor ? w : d, n = Math.max(1, Math.round(L / step)); for (let i = 1; i < n; i++) { const t = L * i / n; [0, 1].forEach(s => { if (hor) box(x + t - .002, z + (s ? d - .001 : -.002), .004, .003, y0 + .01, y1 - .01, gap, .0005); else box(x + (s ? w - .001 : -.002), z + t - .002, .003, .004, y0 + .01, y1 - .01, gap, .0005); }); } };
  f.shoe.forEach(q => { const p = inset(q, .6); bx(p, .3, 1.02, cab); bx(p, 1.34, 2.25, cab); bx(p, .02, .3, gap, .004, -.04); bx(p, 1.02, 1.05, matTop(tone)); seams(p, .3, 1.02, .42); seams(p, 1.34, 2.25, .42); bx(p, 1.05, 1.34, matPaint('#cfc6b8', .7), .004, -.05); });
  const rr = rng3(5); f.pan.forEach(q => { const hor = q[2] > q[3], L = U(hor ? q[2] : q[3]); [.05, .5, .95, 1.4, 1.85].forEach((y, i) => { bx(q, y, y + .022, cab, .003); if (i < 4) for (let t = .08; t < L - .14; t += .24) { if (rr() < .3) continue; const s = .13 + rr() * .07, h = .12 + rr() * .2, c = matPaint(['#d9cdb9', '#b9a58a', '#e9e6df', '#a8b0a4', '#c4b7a6'][rr() * 5 | 0], .85); box(U(q[0]) + (hor ? t : U(q[2]) / 2 - s / 2), U(q[1]) + (hor ? U(q[3]) / 2 - s / 2 : t), s, s, y + .022, y + .022 + h, c, .01); } }); });
  f.tall.forEach(q => { const p = inset(q, .5); bx(p, .06, 2.25, cab, .005); bx(p, 0, .06, gap, .003, -.02); seams(p, .06, 2.25, .62); });
  /* 주방 */
  f.counter.forEach(q => { const p = inset(q, .4); bx(p, .1, .83, cab, .005, -.012); bx(p, 0, .1, gap, .003, -.05); bx(p, .83, .86, matTop(tone), .006, .004); seams(inset(p, .7), .1, .83, .55); });
  if (f.isl) { bx(f.isl, 0, .82, matMarble(), .006, -.004); bx(f.isl, .82, .86, matMarble(), .006, .004); }
  f.upper.forEach(q => { const p = inset(q, .4); bx(p, 1.48, 2.24, cab, .005); seams(p, 1.48, 2.24, .45); });
  if (f.sink) {
    const [x, y, w, h] = f.sink, st = matMetal('#b9bdc0'), a = U(w) / 2, b = U(h) / 2, k = new T.Mesh(loftGeo([[.861, a, b, 0, 14], [.868, a * .985, b * .98, 0, 14], [.867, a * .92, b * .88, 0, 12], [.8635, a * .9, b * .85, 0, 10], [.8632, .02, .02, 0, 2]], 40), st); k.position.set(U(x) + a, 0, U(y) + b); g.add(k);
    const dk = new T.Mesh(loftGeo([[.8642, a * .86, b * .8, 0, 9], [.8642, .01, .01, 0, 2]], 32), matPaint('#6d7276', .35)); dk.position.copy(k.position); g.add(dk);
    // 수전은 가까운 벽 쪽에
    const side = [[0, -1], [1, 0], [-1, 0], [0, 1]].map(d => { let n = 0; while (n < 40 && !inR(f.w, x + w / 2 + d[0] * (w / 2 + n), y + h / 2 + d[1] * (h / 2 + n)) && !f.win.some(q => inR([q.slice(1)], x + w / 2 + d[0] * (w / 2 + n), y + h / 2 + d[1] * (h / 2 + n)))) n++; return [n, d]; }).sort((p, q) => p[0] - q[0])[0][1];
    const fx = U(x) + a + side[0] * a * .9, fz = U(y) + b + side[1] * b * .9, p = new T.Mesh(new T.CylinderGeometry(.013, .017, .3, 14), matMetal()); p.position.set(fx, 1.01, fz); g.add(p);
    const t = new T.Mesh(new T.TorusGeometry(.07, .011, 10, 18, Math.PI), matMetal()); t.position.set(fx - side[0] * .07, 1.16, fz - side[1] * .07); if (side[1]) t.rotation.y = Math.PI / 2; g.add(t);
  }
  if (f.cook) { const [x, y, w, h] = f.cook; bx(f.cook, .86, .872, matPaint('#17181a', .12), .004); [[.3, .3, .085], [.72, .3, .065], [.3, .72, .065], [.72, .72, .085]].forEach(([a, b, r]) => { const k = new T.Mesh(new T.TorusGeometry(r, .0022, 6, 28), matPaint('#8f9396', .4)); k.rotation.x = Math.PI / 2; k.position.set(U(x + w * a), .873, U(y + h * b)); g.add(k); }); }
  if (f.hood) bx(f.hood, 1.42, 1.48, matMetal('#aeb2b5'), .006);
  /* 욕실 */
  if (f.tub) put(f.tub, 'u', (o, W, D) => { const i = new T.Group(); tub3(i, Math.max(W, D) - .01, Math.min(W, D) - .01); if (W < D) i.rotation.y = Math.PI / 2; o.add(i); });
  f.wc.forEach(([x, y, w, h, s]) => put([x, y, w, h], s, (o, W, D) => toilet3(o, W * .92, D * .98)));
  f.basin.forEach(([x, y, w, h, s]) => put([x, y, w, h], s, (o, W, D) => basin3(o, W, D, .82)));
  f.ledge.forEach(q => { bx(q, 0, 1.08, matPaint('#d9d6d1', .5), .004); bx(q, 1.08, 1.105, matTop(0), .004, .006); const m = q[2] < q[3] ? [q[0] + 1, q[1] + 3, q[2] - 2, q[3] * .55] : [q[0] + q[2] * .42, q[1] + 1, q[2] * .55, q[3] - 2]; bx(m, 1.3, 2.02, matMirror(), .004); });
  if (f.sinkv) { const [a, b, c, d, x, y, w, h] = f.sinkv; bx([a, b, c, d], .1, .8, cab, .005, -.01); bx([a, b, c, d], .8, .83, matTop(1), .005); const k = new T.Mesh(loftGeo([[.83, U(w) * .42, U(h) * .42, 0, 6], [.95, U(w) * .5, U(h) * .5, 0, 7], [.955, U(w) * .46, U(h) * .45, 0, 6], [.87, U(w) * .4, U(h) * .38, 0, 5], [.865, .001, .001, 0]]), matCer()); k.position.set(U(x + w / 2), 0, U(y + h / 2)); g.add(k); bx([a + 6, b + .5, c - 12, 2], 1.15, 2.0, matMirror(), .003); }
  if (f.shower) { const [x, y, w, h, s] = f.shower; put([x, y, w, h], s, (o, W, D) => { const A = (ge, a, b, c) => { const k = new T.Mesh(ge, matMetal()); k.position.set(a, b, c); o.add(k); }; A(softGeo(W * .8, .05, .07, .01), 0, 1, -D / 2 + .05); A(new T.CylinderGeometry(.011, .011, 1.1, 10), 0, 1.55, -D / 2 + .06); A(new T.CylinderGeometry(.011, .011, .26, 10).rotateX(Math.PI / 2), 0, 2.08, -D / 2 + .18); A(new T.CylinderGeometry(.11, .11, .012, 28), 0, 2.06, -D / 2 + .3); }); }
  (f.glass || []).forEach(q => { const w = U(q[2]), d = U(q[3]), hor = w > d; box(U(q[0]), U(q[1]), hor ? w * .55 : .01, hor ? .01 : d * .55, .02, 1.95, gl, .002); box(U(q[0]), U(q[1]) - .004, hor ? w * .55 : .018, hor ? .018 : d * .55, 1.95, 1.965, matMetal(), .003); });
  /* 실외기·보일러 */
  if (f.ac) { bx(f.ac, .08, .95, matPaint('#d8dad9', .5), .02); const [x, y, w, h] = f.ac, k = new T.Mesh(new T.CylinderGeometry(.24, .24, .02, 32), matPaint('#8d9295', .5)); k.position.set(U(x + w / 2), .955, U(y + h / 2)); g.add(k); }
  if (f.boiler) bx(f.boiler, 1.1, 1.85, matPaint('#eceeee', .4), .015);
  group.add(bake3(g));
}
function varWalls3(T, f, group) { // 가변벽 (평면 그림의 빨간 점선 자리)
  const g = new T.Group(), H = M(CEIL), U = v => v * PX;
  (f.var || []).forEach(([x, y, w, h]) => { const k = new T.Mesh(new T.BoxGeometry(U(w), H - .002, U(h)), R3.wallMat), c = new T.Mesh(new T.PlaneGeometry(U(w), U(h)).rotateX(-Math.PI / 2), R3.capMat); k.position.set(U(x + w / 2), H / 2, U(y + h / 2)); c.position.set(U(x + w / 2), H, U(y + h / 2)); g.add(k, c); });
  const o = bake3(g); o.visible = showVar; group.add(o); R3.varG = o;
}
