/* ---- 3D 실사판 7: 가구 ---- */
const FAB3 = new Set(['sofa1', 'sofa2', 'sofa3', 'sofa4', 'sofaL', 'sofaM', 'lounge', 'beanbag', 'footb', 'chairA', 'pouf', 'sofabed', 'daybed', 'petbed', 'rug', 'bedK', 'bedQ', 'bedSS', 'bedS', 'bedH', 'campch', 'curtain', 'tent', 'stroller', 'hamper', 'ottoman']);
const LEA3 = new Set(['recliner', 'massage', 'gaming', 'sofaR']);
const PNT3 = new Set(['fridge', 'fridge1', 'kimchi', 'dishw', 'washer', 'dryer', 'wtower', 'styler', 'purifier', 'aircon', 'robot', 'treadmill', 'bike', 'walltv', 'door1', 'door3', 'doorS', 'doorW', 'doorF', 'glassW', 'builtin', 'ward3', 'ward4', 'wardS', 'rack', 'hanger', 'syshanger', 'trolley', 'lamp', 'island', 'range', 'piano', 'oventw', 'winec', 'dehum', 'fan', 'cooler', 'desktop', 'sinkP', 'bikeR', 'slide', 'litter', 'yoga', 'pendant', 'pendant3', 'ceill', 'tlamp', 'arcl', 'rollb', 'fishtank', 'firep', 'dryrack', 'chair', ...Object.keys(ELEC6).filter(k => k !== 'massage')]);
function kit3(T, g, it) { // 모델 하나를 만들 때 쓰는 도구 모음
  const W = M(it.w), D = M(it.d), H = M(it.h), c = it.color, k = it.kind, stone = ['dineC6', 'tableC', 'dineR2', 'tableR', 'sidet'].includes(k) && hsl3(c).l > .8;
  const mk = LEA3.has(k) ? matLeather : FAB3.has(k) ? matFab : PNT3.has(k) ? (x => matPaint(x, .42)) : matWood;
  const base = stone ? matMarble() : mk(c), dark = mk(shade(c, -.2)), light = mk(shade(c, .4));
  const put = (ge, x, y, z, m) => { const b = new T.Mesh(ge, m || base); b.position.set(x, y, z); g.add(b); return b; };
  const q = { W, D, H, T, g, it, color: c, base, dark, light, white: matPaint('#f8f8f6', .5), black: matPaint('#2b2f33', .45), put,
    mat: x => matPaint(x, .6), paint: x => matPaint(x || c, .5), wood: x => matWood(x || c), fab: x => matFab(x || c), leather: x => matLeather(x || c), metal: x => matMetal(x), glass: matGlass, mirror: matMirror, sheer: matSheer, glow: (x, k2) => matGlow(x, k2),
    boxAt: (w, h, d, x, y, z, m, r) => { w = Math.max(.004, w); h = Math.max(.002, h); d = Math.max(.004, d); const s = Math.min(w, h, d), soft = (m || base).userData.soft; return put(softGeo(w, h, d, r != null ? r : soft ? Math.min(.05, s * .42) : s > .02 ? Math.min(.007, s * .2) : s * .1, soft && s > .07 && r == null ? s * .06 : 0), x, y, z, m); },
    soft: (w, h, d, x, y, z, m, r, p) => put(softGeo(Math.max(.01, w), Math.max(.01, h), Math.max(.01, d), r == null ? Math.min(w, h, d) * .4 : r, p == null ? Math.min(w, h, d) * .1 : p), x, y, z, m),
    cyl: (r, h, x, y, z, m) => put(new T.CylinderGeometry(r, r, h, r > .06 ? 40 : 16), x, y, z, m),
    cone: (r0, r1, h, x, y, z, m) => put(new T.CylinderGeometry(r1, r0, h, 36), x, y, z, m),
    ball: (r, x, y, z, m) => put(new T.SphereGeometry(r, 28, 20), x, y, z, m),
    tube: (pts, r, m) => { const v = pts.map(p => V3(p[0], p[1], p[2])), l = []; for (let i = 1; i < v.length; i++) if (v[i].distanceTo(v[i - 1]) > 1e-5) l.push(tubeGeo(v[i - 1], v[i], r, r, 10)); v.forEach(p => { const s = new T.SphereGeometry(r, 10, 8); s.translate(p.x, p.y, p.z); l.push(s); }); return put(mergeGeo(l), 0, 0, 0, m); },
    loft: (rings, x, y, z, m, seg) => put(loftGeo(rings, seg), x, y, z, m) };
  return q;
}
const hsl3 = c => { const h = {}; new THREE.Color(c).getHSL(h, THREE.SRGBColorSpace); return h; };
const tint3 = c => hsl3(c).l > .72 ? shade(c, -.12) : shade(c, .25);
/* 공통 부품 */
function seat3s(q, x0, w, d, z, n, o) { // 앉는 자리: 폭 w 를 n 칸으로
  const s = q.H * .5, bk = Math.min(.2, d * .24), p = w / n; o = o || {};
  for (let i = 0; i < n; i++) { const x = x0 + p * (i + .5); q.soft(p - .012, s * .42, d - bk * .7, x, s * .82, z + bk * .35, q.base, .045, .018); if (!o.noBack) q.soft(p - .03, q.H * .52, bk * .95, x, s * 1.02 + q.H * .25, z - d / 2 + bk * .95, q.base, .06, .03).rotation.x = -.12; }
}
function legs3s(q, w, d, h, x, z, m) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => q.cone(.012, .018, h, x + a * (w / 2 - .07), h / 2, z + b * (d / 2 - .07), m || q.wood('#6f5643'))); }
function pillow3(q, w, x, y, z, c, ry) { const p = q.soft(w, .13, w, x, y, z, q.fab(c), .06, .03); p.rotation.set(1.22, ry || 0, 0, 'YXZ'); return p; }
function sofa3s(q, n) {
  const arm = Math.min(.17, q.W * .12), s = q.H * .5, lh = .1;
  q.boxAt(q.W - .02, s * .45, q.D - .03, 0, lh + s * .22, 0, q.dark, .03); legs3s(q, q.W, q.D, lh, 0, 0); q.soft(q.W - .02, q.H * .74, .13, 0, lh + q.H * .37, -q.D / 2 + .07, q.base, .05, .006);
  [-1, 1].forEach(a => q.soft(arm, q.H * .66, q.D - .02, a * (q.W / 2 - arm / 2), lh + q.H * .33, 0, q.base, .05, .008)); seat3s(q, -q.W / 2 + arm, q.W - 2 * arm, q.D - .04, 0, n);
  if (n > 1) { pillow3(q, .42, -q.W / 2 + arm + .24, s + .27, -q.D * .1, tint3(q.color), .25); pillow3(q, .38, q.W / 2 - arm - .22, s + .25, -q.D * .1, '#c98f6b', -.25); }
}
function bedding3(q, x, w, z0, d, y, o) { // 매트리스 + 이불 + 베개. z0 = 머리 쪽 끝
  o = o || {}; const mh = o.mh || .22, zc = z0 + d / 2, two = w >= 1.35, cov = o.cover || shade(q.color, hsl3(q.color).l > .75 ? -.04 : .35), pw = two ? Math.min(.68, w * .43) : Math.min(.62, w * .72);
  q.soft(w, mh, d, x, y + mh / 2, zc, q.fab('#f6f4ef'), .05, .008); const t = y + mh, dv = d * .66;
  q.soft(w + .07, .085, dv, x, t + .025, z0 + d - dv / 2 + .02, q.fab(cov), .04, .02); [-1, 1].forEach(a => q.soft(.035, mh * .8, dv - .02, x + a * (w / 2 + .02), t - mh * .36, z0 + d - dv / 2 + .02, q.fab(cov), .015, 0)); q.soft(w + .06, mh * .8, .035, x, t - mh * .36, z0 + d + .025, q.fab(cov), .015, 0);
  q.soft(w + .075, .06, .26, x, t + .06, z0 + d - dv + .13, q.fab('#fbfaf6'), .028, .008); // 접은 이불깃
  const n = two ? 2 : 1; for (let i = 0; i < n; i++) { const px = x + (two ? (i ? 1 : -1) * w * .235 : 0); q.soft(pw, .15, .42, px, t + .1, z0 + .27, q.fab('#fdfcf9'), .07, .03).rotation.x = .24; q.soft(pw * .86, .13, .36, px, t + .16, z0 + .4, q.fab(tint3(cov)), .06, .025).rotation.x = .5; }
  if (!o.plain) q.soft(w + .09, .03, d * .2, x, t + .085, z0 + d * .84, q.fab('#b98d6a'), .012, .004);
}
function bed3s(q) {
  const wood = q.wood('#a98563'), hb = Math.max(q.H * 2.1, .95), ph = Math.max(.12, q.H - .24);
  q.boxAt(q.W, ph * .62, q.D - .03, 0, ph * .69, .01, wood, .012); q.boxAt(q.W * .86, ph * .4, q.D * .9, 0, ph * .2, 0, q.black);
  q.boxAt(q.W, hb, .05, 0, hb / 2, -q.D / 2 + .025, wood, .012); const n = Math.max(2, Math.round(q.W / .45)), p = (q.W - .06) / n; for (let i = 0; i < n; i++) q.soft(p - .008, hb * .5, .07, -q.W / 2 + .03 + p * (i + .5), hb * .7, -q.D / 2 + .075, q.fab(shade(q.color, -.1)), .03, .008);
  bedding3(q, 0, q.W - .08, -q.D / 2 + .11, q.D - .17, ph, { mh: q.H - ph });
}
// 문짝·서랍 앞판. rows = [높이비율, 칸수, 'd'문/'r'서랍]
function fronts3(q, o) {
  o = o || {}; const f = o.foot == null ? .06 : o.foot, y1 = q.H - (o.top || .02), z = q.D / 2, x0 = -q.W / 2, me = q.metal(o.metal || '#a9a39a');
  q.boxAt(q.W, q.H - f, q.D - .02, 0, f + (q.H - f) / 2, -.01, o.body || q.base, .006); if (f) q.boxAt(q.W - .05, f, q.D - .08, 0, f / 2, -.01, q.black);
  let y = f; const tot = o.rows.reduce((a, r) => a + r[0], 0);
  o.rows.forEach(([k, n, ty]) => { const h = (y1 - f) * k / tot, w = q.W / n; for (let i = 0; i < n; i++) { const cx = x0 + w * (i + .5); q.boxAt(w - .005, h - .005, .019, cx, y + h / 2, z - .009, o.front || q.base, .003); if (o.none) continue; if (ty === 'r') q.boxAt(Math.min(.16, w * .4), .012, .018, cx, y + h - .045, z + .009, me); else { const s = n === 1 ? 1 : i % 2 ? -1 : 1; q.boxAt(.012, Math.min(.32, h * .4), .018, cx + s * (w / 2 - .04), Math.min(y + h / 2, Math.max(1.05, y + h * .3)), z + .009, me); } } y += h; });
}
function books3(q, x0, x1, y, z, d, h, r) { let x = x0; const C = ['#b9785a', '#e4ddd2', '#5f7386', '#8d9a7b', '#d9b98a', '#3f4a55', '#c9c2b8', '#a65a4a']; while (x < x1 - .02) { const t = .018 + r() * .03, bh = h * (.62 + r() * .3); if (x + t > x1) break; q.boxAt(t - .002, bh, d * (.65 + r() * .2), x + t / 2, y + bh / 2, z, q.paint(C[r() * C.length | 0]), .002); x += t; if (r() < .08) x += .07; } }
function shelf3s(q) {
  const t = .022, n = Math.max(1, Math.round(q.H / .36)), st = (q.H - t) / n, m = Math.max(1, Math.round(q.W / .85)), sw = q.W / m, r = rng3(q.it.w + 7); q.boxAt(q.W - .01, q.H - .01, .008, 0, q.H / 2, -q.D / 2 + .006, q.dark);
  for (let i = 0; i <= n; i++) q.boxAt(q.W, t, q.D, 0, i * st + t / 2, 0, q.base); for (let j = 0; j <= m; j++) q.boxAt(t, q.H, q.D, -q.W / 2 + Math.min(q.W - t / 2, Math.max(t / 2, j * sw)), q.H / 2, 0, q.base);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const x = -q.W / 2 + j * sw + t, k = r(); if (k < .62) books3(q, x + .01, x + (sw - 2 * t) * (.45 + r() * .5), i * st + t, 0, q.D * .8, st - t, r); else if (k < .85) q.boxAt(sw * .5, st * .55, q.D * .75, x + sw * .45, i * st + t + st * .275, 0, q.fab('#cdbda4'), .015); else q.loft([[0, .04, .04], [.06, .07, .07], [.13, .05, .05], [.16, .03, .03]], x + sw * .4, i * st + t, 0, q.paint('#e8e4dc')); }
}
function chair3s(q, x, z, ry, c) { // 식탁 의자
  const G = q.g, o = new q.T.Group(); q.g = o; const k = kit3(q.T, o, q.it), m = c || k.wood(shade(q.color, hsl3(q.color).l > .8 ? -.35 : -.05)), s = .45;
  k.soft(.43, .055, .42, 0, s, .01, k.fab('#e3dccf'), .025, .008); k.boxAt(.42, .02, .4, 0, s - .035, 0, m); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { const l = k.cone(.011, .016, s - .04, a * .175, (s - .04) / 2, b * .17, m); l.rotation.set(b * -.05, 0, a * .05); });
  [-1, 1].forEach(a => k.boxAt(.024, .38, .024, a * .18, s + .17, -.195, m).rotation.x = -.1); k.soft(.42, .17, .028, 0, s + .29, -.212, m, .012, .004).rotation.x = -.12; q.g = G; o.position.set(x, 0, z); o.rotation.y = ry; G.add(o);
}
function dining3(q, o) {
  o = o || {}; const leg = o.leg || q.dark; if (o.round) { q.loft([[q.H - .035, q.W / 2 - .02, q.D / 2 - .02, 0], [q.H - .02, q.W / 2, q.D / 2, 0], [q.H, q.W / 2, q.D / 2, 0], [q.H, .001, .001, 0]], 0, 0, 0, q.base, 56); if (q.W > 1.5) [-1, 1].forEach(a => q.cone(.2, .06, q.H - .035, a * q.W * .22, (q.H - .035) / 2, 0, leg)); else { q.cone(.09, .045, q.H - .04, 0, (q.H - .04) / 2, 0, leg); q.loft([[0, q.W * .28, q.W * .28], [.012, q.W * .28, q.W * .28], [.03, .08, .08]], 0, 0, 0, leg); } }
  else { q.boxAt(q.W, .032, q.D, 0, q.H - .016, 0, q.base, .008); q.boxAt(q.W - .16, .06, q.D - .16, 0, q.H - .062, 0, leg); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => q.cone(.02, .032, q.H - .03, a * (q.W / 2 - .06), (q.H - .03) / 2, b * (q.D / 2 - .06), leg)); }
  if (o.row) for (let i = 0; i < o.row; i++) { const x = q.W * (o.round ? .72 : 1) * ((i + .5) / o.row - .5); chair3s(q, x, -q.D / 2 - .1, 0); if (!o.one) chair3s(q, x, q.D / 2 + .1, Math.PI); }
  if (o.ring) for (let i = 0; i < o.ring; i++) { const a = i / o.ring * 6.2832 + (o.ring === 2 ? 0 : Math.PI / o.ring), r = q.W / 2 + .1; chair3s(q, Math.cos(a) * r, Math.sin(a) * r, -a - Math.PI / 2); }
  if (o.row || o.ring) { q.loft([[q.H, .05, .05], [q.H + .1, .075, .075], [q.H + .2, .04, .04], [q.H + .24, .045, .045]], 0, 0, 0, q.paint('#e9e4da')); const t = treeMesh('ball', 3, '#93a77c'); t.scale.setScalar(.55); t.position.set(0, q.H - .05, 0); q.g.add(t); }
}
