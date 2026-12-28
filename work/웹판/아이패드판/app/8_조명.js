/* ========== 8. 조명과 밤 ==========
   ① 등 종류와 모형  ② 켜고 끄기  ③ 불빛이 닿는 자리 계산(벽에 막히고 문으로 새어 나감)  ④ 3D 밤  ⑤ 평면 밤  ⑥ 단추
   불빛은 등마다 '빛 나오는 점' 목록(LT)으로 정한다. 단위 m, 앞 = +z, 세기 I 는 1m 앞 밝기.
   t: d 아래로 넓게, s 아래로 좁게, a 사방, u 위로, f 앞으로 */
CATS.light = '조명'; CATS.deco = '장식';
const LT_C = { w: ['전구색', '#ffd9a4', [1, .76, .48]], n: ['주백색', '#fff0d9', [1, .89, .72]], c: ['주광색', '#f4f8ff', [.92, .97, 1.05]] };
CATALOG.push(
  { kind: 'ltSq', cat: 'light', sub: 'c', name: '네모 방등', w: 500, d: 500, h: 80, elev: 2215, color: '#ffffff', lc: 'n', kw: '전등 LED 천장등 안방등' },
  { kind: 'ltRd', cat: 'light', sub: 'c', name: '둥근 방등', w: 500, d: 500, h: 85, elev: 2210, color: '#ffffff', lc: 'n', kw: '전등 LED 천장등 안방등 원형' },
  { kind: 'ltSlim', cat: 'light', sub: 'c', name: '거실 긴 등 두 줄', w: 1300, d: 420, h: 60, elev: 2235, color: '#ffffff', lc: 'n', kw: '전등 LED 거실등 라인' },
  { kind: 'ltDown', cat: 'light', sub: 'c', name: '매입등 여러 개', w: 1800, d: 1800, h: 20, elev: 2280, color: '#f6f5f2', lc: 'n', kw: '다운라이트 천장 매립 스팟' },
  { kind: 'ltDown1', cat: 'light', sub: 'c', name: '매입등 한 개', w: 120, d: 120, h: 20, elev: 2280, color: '#f6f5f2', lc: 'n', kw: '다운라이트 천장 매립 스팟' },
  { kind: 'ltRail', cat: 'light', sub: 'c', name: '레일 조명', w: 1500, d: 100, h: 230, elev: 2065, color: '#2f3236', lc: 'w', kw: '전등 스팟 카페' },
  { kind: 'ltFan', cat: 'light', sub: 'c', name: '실링팬 조명', w: 1200, d: 1200, h: 330, elev: 1965, color: '#d8c3a5', lc: 'n', kw: '선풍기 천장 팬' },
  { kind: 'ltBar', cat: 'light', sub: 'p', name: '식탁 긴 등', w: 1200, d: 60, h: 750, elev: 1545, color: '#2f3236', lc: 'w', kw: '전등 펜던트 주방 라인 바' },
  { kind: 'ltGlobe', cat: 'light', sub: 'p', name: '유리공 펜던트', w: 280, d: 280, h: 800, elev: 1495, color: '#fff8ec', lc: 'w', kw: '전등 식탁등 원형' },
  { kind: 'ltPaper', cat: 'light', sub: 'p', name: '종이등', w: 600, d: 600, h: 750, elev: 1545, color: '#fdf6e6', lc: 'w', kw: '전등 한지 펜던트 둥근' },
  { kind: 'ltChan', cat: 'light', sub: 'p', name: '가지등 6구', w: 850, d: 850, h: 650, elev: 1645, color: '#b08d57', lc: 'w', kw: '전등 샹들리에 거실등' },
  { kind: 'ltTri', cat: 'light', sub: 's', name: '세 다리 스탠드', w: 520, d: 520, h: 1500, color: '#f1e6d2', lc: 'w', kw: '장스탠드 거실' },
  { kind: 'ltPaperS', cat: 'light', sub: 's', name: '종이갓 긴 스탠드', w: 300, d: 300, h: 1250, color: '#fdf6e6', lc: 'w', kw: '장스탠드 한지' },
  { kind: 'ltUp', cat: 'light', sub: 's', name: '천장 비추는 스탠드', w: 300, d: 300, h: 1800, color: '#2f3236', lc: 'w', kw: '장스탠드 간접조명 업라이트' },
  { kind: 'ltDesk', cat: 'light', sub: 's', cat2: 'study', name: '책상 스탠드', w: 480, d: 180, h: 450, color: '#e9e7e2', lc: 'c', sit: 1, elev: 0, kw: '독서등 공부 LED' },
  { kind: 'ltWall', cat: 'light', sub: 'w', name: '벽등', w: 130, d: 150, h: 260, elev: 1550, color: '#c9b28a', lc: 'w', kw: '브라켓 침대 옆 복도' },
  { kind: 'ltLed', cat: 'light', sub: 'w', name: '간접조명 띠', w: 2400, d: 40, h: 25, elev: 2230, color: '#eeeae2', lc: 'w', kw: 'LED 바 커튼박스 우물천장 줄' },
  { kind: 'ltString', cat: 'light', sub: 'w', name: '줄 전구', w: 2000, d: 60, h: 350, elev: 1850, color: '#3a3632', lc: 'w', kw: '앵두전구 파티 캠핑 발코니' },
  { kind: 'ltMush', cat: 'light', sub: 'm', name: '버섯 무드등', w: 230, d: 230, h: 280, color: '#e7a96f', lc: 'w', sit: 1, elev: 0, kw: '수유등 협탁 침대' },
  { kind: 'ltBall', cat: 'light', sub: 'm', name: '달 무드등', w: 220, d: 220, h: 250, color: '#fff6e4', lc: 'w', sit: 1, elev: 0, kw: '수유등 협탁 아이방' },
  { kind: 'ltCandle', cat: 'light', sub: 'm', name: '양초 세 개', w: 280, d: 140, h: 190, color: '#f6efe0', lc: 'w', sit: 1, elev: 0, kw: '캔들 촛불 식탁' }
);
CATALOG.forEach(c => KIND[c.kind] || (KIND[c.kind] = c)); // 새로 넣은 등
[['pendant', 'p'], ['pendant3', 'p'], ['ceill', 'c'], ['tlamp', 's'], ['arcl', 's']].forEach(([k, s]) => { KIND[k].cat = 'light'; KIND[k].sub = s; }); Object.assign(KIND.lamp, { cat2: 'light', sub: 's' });

/* ---- ① 모형 ---- */
const ltTube = (q, R, top) => { q.tube([[0, top, 0], [0, q.H - .01, 0]], .0035, q.black); q.cyl(.05, .02, 0, q.H - .01, 0, q.metal('#8d8a84')); }; // 천장에서 내려온 줄
const ltShade = (q, k, e) => mt3('lts' + q.color + (k || ''), { color: q.color, emissive: '#ffcf8f', emissiveIntensity: e || .6, roughness: .9, side: q.T.DoubleSide });
const ltTop = (q, k) => q.it._peek ? mt3('ltpk', { color: '#ffd58c', emissive: '#ffb648', emissiveIntensity: .38, roughness: .9 }) : q.glow('#fff0d0', k || 1.2);
const ltPlate = (q, w, d, y, x, z) => { if (q.it._cut || q.it._peek) q.boxAt(w, .003, d, x || 0, y + .003, z || 0, ltTop(q), .002); }; // 위에서 본 그림에서만: 천장등 앞판
const ltNX = q => [Math.max(1, Math.round(q.W / .9)), Math.max(1, Math.round(q.D / .9))], ltGrid = q => { const [a, b] = ltNX(q), L = []; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) L.push([-q.W / 2 + q.W * (i + .5) / a, -q.D / 2 + q.D * (j + .5) / b]); return L; };
const ltRailN = q => Math.max(2, Math.round(q.W / .42)), ltRailX = q => { const n = ltRailN(q); return Array.from({ length: n }, (_, i) => -q.W / 2 + q.W * (i + .5) / n); };
const ltBulbs = q => { const n = Math.max(5, Math.round(q.W / .2)); return Array.from({ length: n }, (_, i) => { const u = (i + .5) / n, v = u * Math.max(1, Math.round(q.W / 1)) % 1; return [-q.W / 2 + q.W * u, q.H - .03 - (q.H - .1) * 4 * v * (1 - v)]; }); };
Object.assign(BETTER3, {
  ltSq: q => { q.boxAt(q.W, .03, q.D, 0, q.H - .015, 0, q.base, .008); q.boxAt(q.W * .97, q.H - .025, q.D * .97, 0, (q.H - .025) / 2, 0, q.glow('#fff2d6', 1.5), .012); ltPlate(q, q.W * .9, q.D * .9, q.H); },
  ltRd: q => { const R = Math.min(q.W, q.D) / 2; q.loft([[q.H - .03, R, R], [q.H, R, R], [q.H, .001, .001]], 0, 0, 0, q.base, 56); q.loft([[.004, .001, .001], [.004, R * .86, R * .86], [.02, R * .95, R * .95], [q.H - .03, R * .97, R * .97]], 0, 0, 0, q.glow('#fff2d6', 1.5), 56); if (q.it._cut || q.it._peek) q.cyl(R * .9, .003, 0, q.H + .003, 0, ltTop(q)); },
  ltSlim: q => { [-1, 1].forEach(a => { const z = a * (q.D / 2 - .05), L = q.W * .88, x = a * q.W * .06; q.boxAt(L, .03, .1, x, q.H - .015, z, q.base, .006); q.boxAt(L - .015, q.H - .026, .085, x, (q.H - .026) / 2, z, q.glow('#fff2d6', 1.6), .012); ltPlate(q, L - .03, .07, q.H, x, z); }); [-.24, .24].forEach(k => q.boxAt(.05, .02, q.D - .1, q.W * k, q.H - .01, 0, q.base, .003)); },
  ltDown: q => ltGrid(q).forEach(([x, z]) => { q.cyl(.062, .008, x, q.H - .016, z, q.base); q.cyl(.045, .006, x, q.H - .021, z, q.glow('#fff2d6', 2)); if (q.it._cut || q.it._peek) { q.cyl(.062, .004, x, q.H, z, q.base); q.cyl(.045, .004, x, q.H + .004, z, ltTop(q, 1.4)); } }),
  ltDown1: q => { q.cyl(q.W / 2, .008, 0, q.H - .016, 0, q.base); q.cyl(q.W * .38, .006, 0, q.H - .021, 0, q.glow('#fff2d6', 2)); if (q.it._cut || q.it._peek) q.cyl(q.W * .4, .004, 0, q.H, 0, ltTop(q, 1.4)); },
  ltRail: q => { q.boxAt(q.W, .022, .034, 0, q.H - .011, 0, q.base, .003); ltRailX(q).forEach((x, i) => { const r = Math.min(.034, q.D * .4), a = [.32, -.28, .2, -.34][i % 4]; q.tube([[x, q.H - .02, 0], [x, q.H - .09, 0]], .006, q.base); const g = q.cyl(r, .12, x, q.H - .14, 0, q.base); g.rotation.x = a; const f = q.cyl(r * .82, .004, x, 0, 0, q.glow('#ffe6b8', 2.2)); f.position.set(x, q.H - .14 - Math.cos(a) * .061, -Math.sin(a) * .061); f.rotation.x = a; }); },
  ltFan: q => { const R = Math.min(q.W, q.D) / 2, y = q.H * .42; q.loft([[q.H - .05, .05, .05], [q.H, .075, .075]], 0, 0, 0, q.white, 32); q.cyl(.012, q.H - y, 0, (q.H + y) / 2, 0, q.white); q.loft([[y - .05, .09, .09], [y - .02, .11, .11], [y + .05, .1, .1], [y + .08, .03, .03]], 0, 0, 0, q.white, 40); for (let i = 0; i < 5; i++) { const g = new q.T.Group(), a = i * Math.PI * .4, b = new q.T.Mesh(softGeo(R - .09, .008, .13, .003), q.wood(q.color)); b.position.set((R + .09) / 2, 0, 0); b.rotation.x = .2; g.add(b); g.position.y = y; g.rotation.y = a; q.g.add(g); } q.loft([[.002, .001, .001], [.004, .1, .1], [.03, .125, .125], [y - .05, .11, .11]], 0, 0, 0, q.glow('#fff2d6', 1.5), 44); if (q.it._cut) q.cyl(.075, .004, 0, q.H + .003, 0, q.glow('#fff0d0', 1.2)); },
  ltBar: q => { q.boxAt(Math.min(.4, q.W * .4), .025, .05, 0, q.H - .0125, 0, q.base, .004); [-1, 1].forEach(a => q.tube([[a * q.W * .38, .06, 0], [a * Math.min(.17, q.W * .17), q.H - .02, 0]], .0025, q.black)); q.boxAt(q.W, .038, q.D, 0, .037, 0, q.base, .008); q.boxAt(q.W - .02, .02, q.D * .7, 0, .011, 0, q.glow('#ffe2b0', 1.9), .005); },
  ltGlobe: q => { const R = Math.min(q.W, q.D) / 2; ltTube(q, R, R * 2 + .03); q.cyl(R * .22, .05, 0, R * 2 + .012, 0, q.metal('#b9a27a')); q.ball(R, 0, R, 0, mt3('ltglb', { color: '#fff6e6', emissive: '#ffd79a', emissiveIntensity: .95, roughness: .22 })); },
  ltPaper: q => { const R = Math.min(q.W, q.D) / 2, h = Math.min(R * .84, (q.H - .05) / 2), rings = []; for (let i = 0; i <= 28; i++) { const a = Math.PI * (.06 + .88 * i / 28), k = i % 2 ? 1 : .975; rings.push([h - Math.cos(a) * h, Math.sin(a) * R * k, Math.sin(a) * R * k]); } q.loft(rings, 0, 0, 0, ltShade(q, 'p', .62), 48); ltTube(q, R, h * 2); q.cyl(R * .2, .012, 0, h * 2 - .01, 0, q.metal('#8d8a84')); },
  ltChan: q => { const R = Math.min(q.W, q.D) / 2 - .06, m = q.metal(q.color); q.tube([[0, .12, 0], [0, q.H - .01, 0]], .009, m); q.cyl(.06, .02, 0, q.H - .01, 0, m); q.ball(.032, 0, .12, 0, m); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, P = []; for (let k = 0; k <= 9; k++) { const u = k / 9; P.push([Math.cos(a) * R * u, .15 - Math.sin(u * Math.PI) * .07 + u * u * .1, Math.sin(a) * R * u]); } q.tube(P, .007, m); const x = Math.cos(a) * R, z = Math.sin(a) * R; q.cyl(.022, .035, x, .265, z, m); q.ball(.055, x, .33, z, mt3('ltbul', { color: '#fff4e0', emissive: '#ffd79a', emissiveIntensity: 1.2, roughness: .3 })); } },
  ltTri: q => { const R = Math.min(q.W, q.D) / 2, h = q.H, wd = q.wood('#a97f56'); for (let i = 0; i < 3; i++) { const a = i * 2.0944 + .5; q.tube([[Math.cos(a) * (R - .02), .012, Math.sin(a) * (R - .02)], [Math.cos(a) * .035, h * .7, Math.sin(a) * .035]], .014, wd); } q.cyl(.045, .03, 0, h * .7, 0, wd); q.cyl(.008, h * .1, 0, h * .74, 0, q.black); q.loft([[h - .33, R * .92, R * .92], [h, R * .72, R * .72]], 0, 0, 0, ltShade(q, 't'), 48); q.ball(.045, 0, h - .18, 0, q.glow('#ffe2ae', 2)); },
  ltPaperS: q => { const a = Math.min(q.W, q.D) / 2, wd = q.wood('#7a5a42'); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, z]) => q.boxAt(.018, q.H, .018, x * (a - .01), q.H / 2, z * (a - .01), wd, .003)); [.03, q.H * .36, q.H * .68, q.H - .01].forEach(y => { q.boxAt(a * 2 - .02, .014, .014, 0, y, a - .01, wd, .002); q.boxAt(a * 2 - .02, .014, .014, 0, y, -a + .01, wd, .002); q.boxAt(.014, .014, a * 2 - .02, a - .01, y, 0, wd, .002); q.boxAt(.014, .014, a * 2 - .02, -a + .01, y, 0, wd, .002); }); q.boxAt(a * 2 - .04, q.H - .06, a * 2 - .04, 0, q.H / 2 + .01, 0, ltShade(q, 'b', .55), .004); },
  ltUp: q => { const R = Math.min(q.W, q.D) / 2; q.loft([[0, R * .85, R * .85], [.02, R * .85, R * .85], [.028, .02, .02]], 0, 0, 0, q.base, 44); q.cyl(.012, q.H - .1, 0, q.H / 2 - .03, 0, q.base); q.loft([[q.H - .13, .02, .02], [q.H - .09, R * .6, R * .6], [q.H, R, R]], 0, 0, 0, mt3('ltup' + q.color, { color: q.color, roughness: .45, side: q.T.DoubleSide }), 48); q.cyl(R * .82, .006, 0, q.H - .028, 0, q.glow('#ffe2ae', 1.9)); },
  ltDesk: q => { const x0 = -q.W / 2 + .1, h = q.H; q.loft([[0, .085, .085], [.016, .085, .085], [.022, .06, .06], [.022, .001, .001]], x0, 0, 0, q.base, 40); q.tube([[x0, .02, 0], [x0 + .03, h * .58, 0], [x0 + .16, h - .03, 0]], .009, q.base); q.ball(.016, x0 + .03, h * .58, 0, q.metal('#a9a9a6')); const w = q.W - .28; q.boxAt(w, .018, Math.min(.06, q.D * .4), x0 + .14 + w / 2, h - .02, 0, q.base, .006); q.boxAt(w - .03, .005, Math.min(.045, q.D * .3), x0 + .14 + w / 2, h - .031, 0, q.glow('#ffffff', 1.9), .002); },
  ltWall: q => { q.boxAt(q.W * .5, q.H * .6, .02, 0, q.H / 2, -q.D / 2 + .01, q.metal(q.color), .005); q.tube([[0, q.H / 2, -q.D / 2 + .01], [0, q.H / 2, 0]], .008, q.metal(q.color)); const r = Math.min(q.W, q.D) * .42; q.put(new q.T.CylinderGeometry(r, r, q.H, 40, 1, true), 0, q.H / 2, .01, mt3('ltwl', { color: '#f6ead3', emissive: '#ffcf8f', emissiveIntensity: .55, roughness: .8, side: q.T.DoubleSide })); q.ball(r * .45, 0, q.H / 2, .01, q.glow('#ffe2ae', 2)); },
  ltLed: q => { q.boxAt(q.W, q.H * .5, q.D, 0, q.H * .75, 0, q.base, .002); q.boxAt(q.W - .01, q.H * .5, q.D * .7, 0, q.H * .25, 0, q.glow('#ffe0ae', 1.9), .003); if (q.it._cut || q.it._peek) q.boxAt(q.W - .01, .003, q.D * .7, 0, q.H + .003, 0, ltTop(q, 1.3), .001); },
  ltString: q => { const B = ltBulbs(q), P = []; const n = Math.max(1, Math.round(q.W)), N = n * 14; for (let i = 0; i <= N; i++) { const u = i / N, v = u * n % 1; P.push([-q.W / 2 + q.W * u, q.H - .012 - (q.H - .1) * 4 * v * (1 - v), 0]); } q.tube(P, .003, q.black); B.forEach(([x, y]) => { q.cyl(.009, .025, x, y, 0, q.black); q.ball(.021, x, y - .03, 0, q.glow('#ffd58c', 2.2)); }); },
  ltMush: q => { const R = Math.min(q.W, q.D) / 2, h = q.H; q.loft([[0, R * .52, R * .52], [.012, R * .54, R * .54], [h * .2, R * .4, R * .4], [h * .6, R * .3, R * .3]], 0, 0, 0, q.paint(shade(q.color, .25)), 40); q.loft([[h * .52, R * .96, R * .96], [h * .56, R, R], [h * .72, R * .9, R * .9], [h * .88, R * .62, R * .62], [h * .97, R * .28, R * .28], [h, .001, .001]], 0, 0, 0, ltShade(q, 'm', .7), 48); },
  ltBall: q => { const R = Math.min(q.W, q.D, q.H - .03) / 2, wd = q.wood('#a97f56'); q.loft([[0, R * .55, R * .55], [.028, R * .5, R * .5], [.028, R * .3, R * .3]], 0, 0, 0, wd, 36); q.ball(R, 0, .02 + R, 0, ltShade(q, 'o', .8)); },
  ltCandle: q => { [[-.34, 1, .036], [.02, .72, .04], [.36, .86, .034]].forEach(([k, h, r], i) => { const y = (q.H - .05) * h, x = q.W * k; q.loft([[.001, r * 1.5, r * 1.5], [.008, r * 1.6, r * 1.6], [.008, r, r]], x, 0, (i - 1) * .018, q.metal('#b9a27a'), 28); q.cyl(r, y, x, .008 + y / 2, (i - 1) * .018, ltShade(q, 'c', .3)); const f = q.ball(.0085, x, y + .03, (i - 1) * .018, q.glow('#ffb347', 3)); f.scale.set(1, 2.1, 1); q.cyl(.0012, .014, x, y + .013, (i - 1) * .018, q.black); }); }
});
{ const f = BETTER3.ceill || MODEL3.ceill; BETTER3.ceill = q => { f(q); ltPlate(q, q.W * .93, q.D * .88, q.H); }; }
const ltDot = (q, x, y, r) => q.C(x, y, r, '#fff1cf') + q.C(x, y, r * .5, '#ffdf9a');
Object.assign(ICON2, {
  ltSq: q => q.R(0, 0, q.w, q.d, '#fff6df', 20, 1.3) + q.R(q.w * .1, q.d * .1, q.w * .8, q.d * .8, '#ffeec2', 14), ltRd: q => lampTop(q, q.m * .49),
  ltSlim: q => [0, .72].map((k, i) => q.R(q.w * .12 * i, q.d * k, q.w * .88, q.d * .28, '#fff1cf', 12, 1.2)).join(''),
  ltDown: q => { const a = Math.max(1, Math.round(q.w / 900)), b = Math.max(1, Math.round(q.d / 900)); let o = `<rect width="${q.w}" height="${q.d}" fill="none" ${q.L} stroke-opacity=".35" stroke-dasharray="4 4"/>`; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) o += ltDot(q, q.w * (i + .5) / a, q.d * (j + .5) / b, 70); return o; }, ltDown1: q => ltDot(q, q.w / 2, q.d / 2, q.m / 2),
  ltRail: q => { const n = Math.max(2, Math.round(q.w / 420)); let o = q.R(0, q.d * .32, q.w, q.d * .36, q.color, 4, 1.1); for (let i = 0; i < n; i++) o += ltDot(q, q.w * (i + .5) / n, q.d / 2, 42); return o; },
  ltFan: q => { let o = ''; for (let i = 0; i < 5; i++) o += `<rect x="${q.w / 2}" y="${q.d / 2 - 65}" width="${q.m / 2}" height="130" rx="20" fill="${q.color}" ${q.L} transform="rotate(${i * 72} ${q.w / 2} ${q.d / 2})"/>`; return o + ltDot(q, q.w / 2, q.d / 2, 120); },
  ltBar: q => q.R(0, 0, q.w, q.d, q.color, 10, 1.2) + q.R(q.w * .02, q.d * .25, q.w * .96, q.d * .5, '#ffe2b0', 8), ltGlobe: q => lampTop(q, q.m * .49), ltPaper: q => lampTop(q, q.m * .49),
  ltChan: q => { let o = ''; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = q.w / 2 + Math.cos(a) * q.m * .42, y = q.d / 2 + Math.sin(a) * q.m * .42; o += q.ln(q.w / 2, q.d / 2, x, y, .9) + ltDot(q, x, y, q.m * .075); } return o; },
  ltTri: q => lampTop(q, q.m * .46), ltPaperS: q => q.R(0, 0, q.w, q.d, '#fff1cf', 10, 1.3) + q.R(q.w * .2, q.d * .2, q.w * .6, q.d * .6, '#ffdf9a', 8), ltUp: q => q.C(q.w / 2, q.d / 2, q.m * .49, q.color) + q.C(q.w / 2, q.d / 2, q.m * .36, '#ffe2ae'),
  ltDesk: q => q.C(100, q.d / 2, 85, q.color) + q.ln(100, q.d / 2, 260, q.d / 2, .9) + q.R(240, q.d * .3, q.w - 250, q.d * .4, '#fff1cf', 8, 1.1), ltWall: q => q.R(q.w * .2, 0, q.w * .6, 24, q.color, 4, 1) + ltDot(q, q.w / 2, q.d * .58, q.m * .4),
  ltLed: q => q.R(0, 0, q.w, q.d, '#ffe6b8', 8, 1.1), ltString: q => { const n = Math.max(5, Math.round(q.w / 200)); let o = q.ln(0, q.d / 2, q.w, q.d / 2, .9); for (let i = 0; i < n; i++) o += ltDot(q, q.w * (i + .5) / n, q.d / 2, 26); return o; },
  ltMush: q => q.C(q.w / 2, q.d / 2, q.m * .49, q.color) + q.C(q.w / 2, q.d / 2, q.m * .25, '#ffe2ae'), ltBall: q => lampTop(q, q.m * .49), ltCandle: q => [.16, .52, .86].map(k => ltDot(q, q.w * k, q.d / 2, 38)).join('')
});

/* ---- ② 빛 나오는 점. q = { W, D, H } m ---- */
const LT = {
  ltSq: q => [{ y: 0, t: 'd', I: 8.5, jx: q.W * .4, jz: q.D * .4 }], ltRd: q => [{ y: 0, t: 'd', I: 8.5, jx: q.W * .35, jz: q.D * .35 }], ceill: q => [-.25, .25].map(k => ({ x: q.W * k, y: 0, t: 'd', I: 6.5, jx: q.W * .22, jz: q.D * .4 })),
  ltSlim: q => [-1, 1].map(a => ({ x: a * q.W * .06, z: a * (q.D / 2 - .05), y: 0, t: 'd', I: 6, jx: q.W * .42, jz: .03 })), ltDown: q => ltGrid(q).map(([x, z]) => ({ x, z, y: .0, t: 's', I: 4.6, jx: .03, jz: .03 })), ltDown1: () => [{ y: 0, t: 's', I: 4.6, jx: .03, jz: .03 }],
  ltRail: q => ltRailX(q).map((x, i) => ({ x, y: .02, z: [-.05, .04, -.03, .05][i % 4], dz: [-.32, .28, -.2, .34][i % 4], t: 's', I: 3.4, jx: .02, jz: .02 })), ltFan: () => [{ y: -.01, t: 'd', I: 7, jx: .1, jz: .1 }],
  pendant: q => [{ y: -.01, t: 'd', I: 3.4, jx: .08, jz: .08 }], pendant3: q => [[-.36, .05], [0, .16], [.36, .05]].map(([k, y]) => ({ x: q.W * k, y: y - .02, t: 's', I: 2.4, jx: .04, jz: .04, wide: 1 })), ltBar: q => [-.25, .25].map(k => ({ x: q.W * k, y: -.01, t: 'd', I: 2.3, jx: q.W * .24, jz: .01 })),
  ltGlobe: q => [{ y: q.W / 2, t: 'a', I: 2.2, jx: q.W * .3, jz: q.W * .3 }], ltPaper: q => [{ y: q.W * .42, t: 'a', I: 3.4, jx: q.W * .32, jz: q.W * .32 }], ltChan: q => [{ y: .3, t: 'a', I: 6, jx: q.W * .4, jz: q.D * .4 }],
  lamp: q => ltStand(q, q.H - .33, q.H, 1), arcl: q => [{ x: -q.W / 2 + .19, y: q.H - .24, t: 'd', I: 3.6, jx: .08, jz: .08 }], ltTri: q => ltStand(q, q.H - .34, q.H, 1), tlamp: q => ltStand(q, q.H * .49, q.H, .5), ltPaperS: q => [{ y: q.H * .55, t: 'a', I: 2, jx: .1, jz: .1, jy: q.H * .35 }], ltUp: q => [{ y: q.H + .01, t: 'u', I: 4.4, jx: .08, jz: .08 }],
  ltDesk: q => [{ x: .04, y: q.H - .04, t: 'd', I: 1.5, jx: (q.W - .3) / 2, jz: .015 }], ltWall: q => [{ y: q.H + .01, z: .01, t: 'u', I: 1.2, jx: .03, jz: .03 }, { y: -.01, z: .01, t: 'd', I: 1.3, jx: .03, jz: .03 }],
  ltLed: q => { const n = Math.max(1, Math.round(q.W / 1.2)); return Array.from({ length: n }, (_, i) => ({ x: -q.W / 2 + q.W * (i + .5) / n, y: -.01, z: .03, t: 'd', I: 1.3 * q.W / n, jx: q.W / n / 2, jz: .01 })); }, ltString: q => { const n = Math.max(1, Math.round(q.W / 1.2)); return Array.from({ length: n }, (_, i) => ({ x: -q.W / 2 + q.W * (i + .5) / n, y: q.H * .35, z: .05, t: 'a', I: .55 * q.W / n, jx: q.W / n / 2, jz: .02 })); },
  ltMush: q => [{ y: q.H * .5, t: 'a', I: .75, jx: .08, jz: .08 }], ltBall: q => [{ y: q.H / 2, t: 'a', I: .65, jx: .08, jz: .08 }], ltCandle: q => [{ y: q.H, t: 'a', I: .4, jx: q.W * .34, jz: .03 }],
  fishtank: q => [{ y: q.H - .1, t: 'd', I: 1.2, jx: q.W * .4, jz: .08 }], firep: q => [{ y: .2, z: q.D / 2 + .03, t: 'f', I: 1.7, jx: q.W * .25, jz: .01 }],
  cdLight: q => ltFront(q, 1.5), cdVanity: q => ltFront(q, .9), cdCase: q => ltFront(q, 1), cwGlass: q => ltFront(q, .9), cwOpen: q => ltFront(q, .7), cwVanity: q => ltFront(q, .7)
};
const ltStand = (q, lo, hi, k) => [{ y: lo - .01, t: 'd', I: 2.3 * k, jx: .07, jz: .07 }, { y: hi + .01, t: 'u', I: 1.9 * k, jx: .06, jz: .06 }, { y: (lo + hi) / 2, t: 'a', I: 1.1 * k, jx: q.W * .35, jz: q.D * .35 }];
const ltFront = (q, I) => { const n = Math.max(1, Math.round(q.W / 1.3)); return Array.from({ length: n }, (_, i) => ({ x: -q.W / 2 + q.W * (i + .5) / n, y: q.H * .55, z: q.D / 2 + .03, t: 'f', I: I * q.W / n / 1.3, jx: q.W / n / 2.4, jy: q.H * .35, jz: .01 })); };
const LT_OWN = { ltDesk: 'c', fishtank: 'c' }, LT_FIRE = [1, .55, .22], LT_FURN = new Set(['fishtank', 'firep', 'cdLight', 'cdVanity', 'cdCase', 'cwGlass', 'cwOpen', 'cwVanity']); // 등이 달린 가구
const isLit = it => !!(it && LT[it.kind]), litC = it => it.lc || (KIND[it.kind] || {}).lc || LT_OWN[it.kind] || 'w', litB = it => it.lb == null ? 100 : it.lb, night = () => !!S.opt.night;

/* 재질: 꺼진 등은 안 빛나게, 빛 색을 고르면 갓 색도 따라가게 */
let ltNow = null; const ltMt0 = mt3, ltF0 = furniture3D, ltLeaf0 = leafMat, ltV = (n, ...v) => window.THREE ? new THREE[n](...v) : null, ltU = { on: { value: 0 }, a: { value: null }, b: { value: null }, r: { value: ltV('Vector4', 0, 0, 1, 1) }, k: { value: ltV('Vector4', 1, 1, 1, 1) }, out: { value: ltV('Vector3') } };
const ltHexed = k => /^(g|lts|ltglb|ltbul|ltwl|shade|pd|tl)/.test(k);
mt3 = function (key, o) {
  if (ltNow && o && o.emissive) { if (ltNow.off) { key += '~off'; o = { ...o, emissiveIntensity: 0 }; } else { if (ltNow.lc && ltHexed(key)) { key += '~' + ltNow.lc; o = { ...o, emissive: LT_C[ltNow.lc][1] }; } if (ltNow.lb != null && ltNow.lb < 100) { const v = Math.round(ltNow.lb / 10); key += '~' + v; o = { ...o, emissiveIntensity: (o.emissiveIntensity || 1) * (.25 + .075 * v) }; } } }
  const had = MT3[key], m = ltMt0(key, o); if (!had) { m.onBeforeCompile = ltPatch; if (o.emissive) { m.userData.em = m.emissiveIntensity; m.emissiveIntensity *= ltU.on.value ? LT_EM : 1; } } return m;
};
leafMat = function (k, c, bent) { const m = ltLeaf0(k, c, bent); if (bent && !m.userData.lt) { const f = m.onBeforeCompile; m.userData.lt = 1; m.onBeforeCompile = s => { f(s); ltPatch(s); }; } return m; };
furniture3D = function (T, it) { const p = ltNow; ltNow = isLit(it) ? it : null; try { return ltF0(T, it); } finally { ltNow = p; } };

/* 셰이더: 밤에는 하늘빛·주변빛에 '그 자리 불빛'을 곱한다. 낮에는 손대지 않는다 */
const LT_EM = 1.7;
function ltPatch(s) {
  const C = THREE.ShaderChunk; Object.assign(s.uniforms, { ltOn: ltU.on, ltA: ltU.a, ltB: ltU.b, ltR: ltU.r, ltK: ltU.k, ltOut: ltU.out });
  s.vertexShader = 'varying vec3 vLtP, vLtN;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
    { vec4 q = vec4( transformed, 1. );
    #ifdef USE_INSTANCING
      q = instanceMatrix * q;
    #endif
    vLtP = ( modelMatrix * q ).xyz; vLtN = mat3( modelMatrix ) * objectNormal; }`);
  const put = (t, a, b) => t.replace(a, a + b);
  s.fragmentShader = 'varying vec3 vLtP, vLtN; uniform float ltOn; uniform sampler2D ltA, ltB; uniform vec4 ltR; uniform vec4 ltK; uniform vec3 ltOut;\n' + s.fragmentShader.replace('#include <lights_fragment_begin>', `
    vec3 ltAmb = vec3( 1. ), ltDir = vec3( 0. ), ltSky = vec3( 1. );
    if ( ltOn > .5 ) {
      vec3 n = normalize( vLtN ); if ( ! gl_FrontFacing ) n = - n; vec2 q = ( vLtP.xz + n.xz * .11 - ltR.xy ) * ltR.zw; ltAmb = ltOut; ltSky = ltOut * ltK.w;
      if ( q.x > 0. && q.y > 0. && q.x < 1. && q.y < 1. && vLtP.y < 2.2975 && vLtP.y > - .06 ) { vec3 a = texture2D( ltA, q ).rgb; ltAmb += a * ltK.x; ltSky += a * ltK.y; ltDir = texture2D( ltB, q ).rgb * ltK.z * ( n.y < - .3 ? .25 : mix( .5, 1., max( n.y, 0. ) ) ); }
    }
  ` + put(C.lights_fragment_begin, 'getDirectionalLightInfo( directionalLight, directLight );', `
		#if ( UNROLLED_LOOP_INDEX == 1 )
		directLight.color *= ltSky;
		#endif`)).replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
    iblIrradiance *= ltAmb; radiance *= ltAmb; irradiance += ltDir;`);
}

/* ---- ③ 불빛이 닿는 자리 ---- */
const LT_ROOM = { 거실: [11, 1.2, .34], 주방: [9, .9, .22], 안방: [9, .5, .5], 침실1: [8.5, .5, .5], 침실2: [8.5, .5, .5], 알파룸: [8.5, .5, .5], 드레스룸: [6, .4, .2], 파우더룸: [5, .3, .3], 공용욕실: [5.5, .3, .3], 부부욕실: [5.5, .3, .3], 현관: [4.2, .22, .22], 다용도실: [4.2, .3, .3], 실외기실: [3, .25, .25], 발코니: [3.6, .25, .25] }, LT_OFF0 = new Set(['다용도실', '실외기실', '발코니']);
const LT_ORD = Object.keys(LT_ROOM), roomNames = () => [...new Set(roomSpots().map(r => r.n))].sort((a, b) => (LT_ORD.indexOf(a) + 99) % 99 - (LT_ORD.indexOf(b) + 99) % 99), roomOn = n => { const v = (S.finish.rl || {})[n]; return v == null ? !LT_OFF0.has(n) : !!v; };
const roomLamps = () => roomSpots().map(r => { const p = pxPt(r.x, r.y), v = LT_ROOM[r.n] || [6, .3, .3], odd = turnOf().r % 2; return { n: r.n, x: p[0], y: p[1], I: v[0], w: odd ? v[2] : v[1], d: odd ? v[1] : v[2] }; });
function ltEmit() { // 켜진 등의 빛 나오는 점 (화면 방향, m)
  const L = []; const rc = LT_C[S.finish.rc || 'n'][2];
  roomLamps().forEach(r => { if (roomOn(r.n)) L.push({ x: r.x / 1000, y: 2.235, z: r.y / 1000, t: 'd', I: r.I, c: rc, jx: r.w / 2, jz: r.d / 2, cs: 1, sn: 0, dx: 0, dz: 0 }); });
  S.items.forEach(it => { if (it.hidden || it.off || !isLit(it)) return; const a = it.rot * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), f = it.flip ? -1 : 1, y0 = elev3(it) / 1000, q = { W: it.w / 1000, D: it.d / 1000, H: it.h / 1000, it }, c = it.kind === 'firep' ? LT_FIRE : LT_C[litC(it)][2], b = (litB(it) / 100) ** 1.4;
    LT[it.kind](q).forEach(e => { const x = (e.x || 0) * f, z = e.z || 0, dz = e.t === 'f' ? 1 : e.dz || 0; L.push({ x: it.x / 1000 + x * cs - z * sn, y: Math.min(2.27, y0 + e.y), z: it.y / 1000 + x * sn + z * cs, t: e.t, I: e.I * b, c, wide: e.wide, jx: e.jx || 0, jy: e.jy || 0, jz: e.jz || 0, cs, sn, dx: -dz * sn, dz: dz * cs, own: it.id }); }); });
  return L;
}
const ltRays = 384, ltFloor = (e, r2) => { // 바닥(또는 책상 높이) 밝기. r2 = 옆으로 떨어진 거리²
  const h = Math.max(.35, e.y), d2 = r2 + h * h, c = h / Math.sqrt(d2); if (e.t === 'd') return e.I * Math.pow(c, 1.6) * c / d2; if (e.t === 's') { const lo = e.wide ? .5 : .62, u = Math.min(1, Math.max(0, (c - lo) / (.97 - lo))); return e.I * u * u * (3 - 2 * u) * c / d2; } if (e.t === 'a') return e.I * c / d2; if (e.t === 'f') return e.I * .5 * c / d2; return 0; };
const ltReach = e => e.t === 's' ? (e.wide ? 1.75 : 1.3) * Math.max(.5, e.y) : Math.min(5.2, 1.6 + Math.sqrt(e.I / .035) * .42);
function ltSee(e, R, reach) { // 등에서 벽까지 거리 (사방 384줄)
  const out = new Float32Array(ltRays).fill(reach), near = R.filter(r => r.x1 < e.x + reach && r.x2 > e.x - reach && r.y1 < e.z + reach && r.y2 > e.z - reach && !(e.x > r.x1 && e.x < r.x2 && e.z > r.y1 && e.z < r.y2));
  for (let i = 0; i < ltRays; i++) { const a = i / ltRays * 6.283185, vx = Math.cos(a) || 1e-9, vz = Math.sin(a) || 1e-9; let m = reach; for (const r of near) { let a0 = (r.x1 - e.x) / vx, a1 = (r.x2 - e.x) / vx, b0 = (r.y1 - e.z) / vz, b1 = (r.y2 - e.z) / vz; if (a0 > a1) [a0, a1] = [a1, a0]; if (b0 > b1) [b0, b1] = [b1, b0]; const t0 = Math.max(a0, b0), t1 = Math.min(a1, b1); if (t1 >= t0 && t0 > 0 && t0 < m) m = t0; } out[i] = m; } return out;
}
const ltWallsM = () => { const w = wallRects().filter(r => r.what !== '붙박이장').map(r => ({ x1: r.x1 / 1000, y1: r.y1 / 1000, x2: r.x2 / 1000, y2: r.y2 / 1000 })), e = pxBox(FX3D[baseType(S.type).id].ent); w.push({ x1: e.x1 / 1000, y1: e.y1 / 1000, x2: e.x2 / 1000, y2: e.y2 / 1000 }); return w; };
let ltM = null; const LT_C1 = .08, LT_C2 = .16;
function ltMap() {
  const E = ltEmit(), wk = S.type.id + JSON.stringify(turnOf()) + showVar, key = wk + E.map(e => [e.x, e.y, e.z, e.t, e.I, e.c[1], e.dx, e.dz].map(v => typeof v === 'number' ? v.toFixed(2) : v).join()).join(';'); if (ltM && ltM.key === key) return ltM;
  const p = planSize(), W = p.w / 1000, H = p.h / 1000, walls = ltM && ltM.wk === wk ? ltM.walls : ltWallsM(), n2 = Math.ceil(W / LT_C2), m2 = Math.ceil(H / LT_C2), n1 = n2 * 2, m1 = m2 * 2, B = new Float32Array(n1 * m1 * 3), src = new Float32Array(n2 * m2 * 3); let open = ltM && ltM.wk === wk ? ltM.open : null;
  if (!open) { open = new Uint8Array(n2 * m2).fill(1); walls.forEach(r => { for (let j = Math.max(0, Math.floor(r.y1 / LT_C2)); j < Math.min(m2, Math.ceil(r.y2 / LT_C2)); j++) for (let i = Math.max(0, Math.floor(r.x1 / LT_C2)); i < Math.min(n2, Math.ceil(r.x2 / LT_C2)); i++) { const ox = Math.min(r.x2, (i + 1) * LT_C2) - Math.max(r.x1, i * LT_C2), oy = Math.min(r.y2, (j + 1) * LT_C2) - Math.max(r.y1, j * LT_C2); if (ox * oy > LT_C2 * LT_C2 * .28) open[j * n2 + i] = 0; } }); }
  E.forEach(e => { // 바로 닿는 빛
    const R = ltReach(e), see = e.see = ltSee(e, walls, R); e.R = R; const x0 = Math.max(0, Math.floor((e.x - R) / LT_C1)), x1 = Math.min(n1, Math.ceil((e.x + R) / LT_C1)), y0 = Math.max(0, Math.floor((e.z - R) / LT_C1)), y1 = Math.min(m1, Math.ceil((e.z + R) / LT_C1)), up = e.t === 'u' ? 1 : e.t === 'a' ? .42 : e.t === 'f' ? .3 : .14;
    for (let j = y0; j < y1; j++) for (let i = x0; i < x1; i++) { const dx = (i + .5) * LT_C1 - e.x, dz = (j + .5) * LT_C1 - e.z, r2 = dx * dx + dz * dz; if (r2 > R * R) continue; let an = Math.atan2(dz, dx); if (an < 0) an += 6.283185; const s = see[Math.min(ltRays - 1, an / 6.283185 * ltRays | 0)], r = Math.sqrt(r2); if (r > s + LT_C1) continue; let v = ltFloor(e, r2) * Math.min(1, (R - r) / (R * .35)); if (e.t === 'f') { const f = r > .01 ? (dx * e.dx + dz * e.dz) / r : 1; v *= Math.max(0, f); } const k = (j * n1 + i) * 3; B[k] += v * e.c[0]; B[k + 1] += v * e.c[1]; B[k + 2] += v * e.c[2];
      const g = e.I * up * Math.exp(-r2 / 1.7) * .25, q = ((j >> 1) * n2 + (i >> 1)) * 3; src[q] += (v * .25 + g) * e.c[0]; src[q + 1] += (v * .25 + g) * e.c[1]; src[q + 2] += (v * .25 + g) * e.c[2]; } });
  // 튕겨 퍼지는 빛: 벽은 막고, 열린 문으로는 새어 나간다
  const rho = .982, bk = .62 * (1 - rho), A = new Float32Array(n2 * m2 * 3); for (let n = 0; n < 28; n++) { const fx = n & 1, fy = n & 2; for (let jj = 1; jj < m2 - 1; jj++) { const j = fy ? m2 - 1 - jj : jj; for (let ii = 1; ii < n2 - 1; ii++) { const i = fx ? n2 - 1 - ii : ii, c = j * n2 + i; if (!open[c]) continue; const l = open[c - 1] ? c - 1 : c, r = open[c + 1] ? c + 1 : c, u = open[c - n2] ? c - n2 : c, d = open[c + n2] ? c + n2 : c; for (let k = 0; k < 3; k++) A[c * 3 + k] = src[c * 3 + k] * bk + rho * .25 * (A[l * 3 + k] + A[r * 3 + k] + A[u * 3 + k] + A[d * 3 + k]); } } }
  for (let s = 0, done = Uint8Array.from(open); s < 2; s++) { const nx = Uint8Array.from(done); for (let j = 1; j < m2 - 1; j++) for (let i = 1; i < n2 - 1; i++) { const c = j * n2 + i; if (done[c]) continue; let n = 0, v = [0, 0, 0]; [c - 1, c + 1, c - n2, c + n2].forEach(o => { if (done[o]) { n++; for (let k = 0; k < 3; k++) v[k] += A[o * 3 + k]; } }); if (n) { nx[c] = 1; for (let k = 0; k < 3; k++) A[c * 3 + k] = v[k] / n; } } done = nx; } // 벽 속까지 살짝 번지게 (벽면을 읽을 때 어두워지지 않게)
  return ltM = { key, wk, E, walls, open, A, B, n1, m1, n2, m2, W: n1 * LT_C1, H: m1 * LT_C1 };
}
function roomAt(x, y) { // 그 자리에서 벽에 안 막히고 가장 가까운 방 등 (mm)
  let r = null, best = 1e9; const w = wallRects(); roomLamps().forEach(l => { const d = Math.hypot(l.x - x, l.y - y); if (d >= best) return; for (let i = 1, n = Math.ceil(d / 60); i < n; i++) { const a = x + (l.x - x) * i / n, b = y + (l.y - y) * i / n; if (w.some(q => a > q.x1 && a < q.x2 && b > q.y1 && b < q.y2)) return; } best = d; r = l; }); return r;
}

/* ---- ④ 3D 밤 ----
   움직이는 동안: 계산해 둔 불빛 지도(ltA 퍼진 빛, ltB 바로 닿는 빛)로 빠르게. 멈추면: 등을 몇 개씩 돌아가며 진짜 그림자 빛으로 켜서 겹친다. */
const LT_N = PHONE3 ? 2 : 3, LT_Q = { sun: .34, sky: 1, hemi: 0, exp: .98, frames: PHONE3 ? 120 : 150 }, LT_OUT = [.05, .068, .118];
const ltHal = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };
function ltEnv(T, renderer) { // 불 켠 방 안처럼 은은한 주변. 색과 세기는 방마다 셰이더에서 곱한다
  const s = new T.Scene(); s.add(new T.Mesh(new T.SphereGeometry(40, 32, 20), new T.ShaderMaterial({ side: T.BackSide, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }', fragmentShader: 'varying vec3 p; void main(){ float y = normalize(p).y; vec3 c = mix(vec3(.62,.58,.54), vec3(.95,.94,.92), smoothstep(-.1,.75,y)); c = mix(vec3(.4,.35,.3), c, smoothstep(-.5,.02,y)); gl_FragColor = vec4(c, 1.); }' })));
  [[9, 20, 6, 3], [-14, 16, -8, 2.4], [2, 22, -14, 2]].forEach(([x, y, z, r]) => { const m = new T.Mesh(new T.SphereGeometry(r, 16, 12), new T.MeshBasicMaterial({ color: new T.Color(7, 6.6, 6) })); m.position.set(x, y, z); s.add(m); });
  const pm = new T.PMREMGenerator(renderer), rt = pm.fromScene(s, .03); pm.dispose(); return rt.texture;
}
function ltUpload(m) { // 불빛 지도를 그림 두 장으로
  const T = THREE, H = T.DataUtils.toHalfFloat, mk = (F, w, h) => { const d = new Uint16Array(w * h * 4); for (let i = 0; i < w * h; i++) { for (let k = 0; k < 3; k++) d[i * 4 + k] = H(Math.min(60, F[i * 3 + k])); d[i * 4 + 3] = 15360; } const t = new T.DataTexture(d, w, h, T.RGBAFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true; return t; };
  [ltU.a, ltU.b].forEach(u => u.value && u.value.dispose()); ltU.a.value = mk(m.A, m.n2, m.m2); ltU.b.value = mk(m.B, m.n1, m.m1); ltU.r.value.set(0, 0, 1 / m.W, 1 / m.H); ltUpload.m = m; ltUpload.seq = null;
}
function ltSeq(m) { // 등마다 몇 번 켤지 나누고 고르게 섞는다
  const E = m.E, N = Q3.frames * LT_N; if (!E.length) return ltUpload.seq = []; const w = E.map(e => Math.pow(e.I, .6) * (e.t === 'a' ? 1.9 : e.t === 's' ? .7 : 1)), sum = w.reduce((a, b) => a + b, 0); let c = w.map(v => Math.max(Math.min(6, Math.floor(N / E.length)) || 1, Math.floor(N * v / sum))); const t = c.reduce((a, b) => a + b, 0); if (t > N) c = c.map(v => Math.max(1, Math.floor(v * N / t)));
  const used = E.map((_, i) => 0), out = []; for (let s = 0; s < N; s++) { let b = -1, bv = -1e9; for (let i = 0; i < E.length; i++) { if (used[i] >= c[i]) continue; const d = c[i] * (s + 1) / N - used[i] + (i * .618 % 1) * .02; if (d > bv) { bv = d; b = i; } } out.push(b < 0 ? null : { e: E[b], j: used[b]++, n: c[b] }); } return ltUpload.seq = out;
}
function ltPut(l, s, F) { // 등 하나를 그림자 빛 하나로
  l.shadow.needsUpdate = !!s; if (!s) { l.intensity = 0; return; } const e = s.e, j = s.j + 1, u = (ltHal(j, 2) * 2 - 1) * e.jx, v = (ltHal(j, 3) * 2 - 1) * e.jz, ph = s.j * 2.399963, q = Math.sqrt(ltHal(j, 5)), P = l.position, D = l.target.position; let k = 1, x, y, z;
  P.set(e.x + u * e.cs - v * e.sn, Math.min(2.28, e.y + (ltHal(j, 7) * 2 - 1) * (e.jy || 0)), e.z + u * e.sn + v * e.cs);
  if (e.t === 'a') { y = 1 - 2 * (s.j + .5) / s.n; const r = Math.sqrt(1 - y * y); x = Math.cos(ph) * r; z = Math.sin(ph) * r; l.angle = 1.22; k = 5.9; }
  else if (e.t === 's') { x = e.dx; y = -1; z = e.dz; l.angle = e.wide ? 1.02 : .86; }
  else { const t = Math.tan((e.t === 'd' ? .72 : .55) * q), a = Math.cos(ph) * t, b = Math.sin(ph) * t; l.angle = 1.27; k = e.t === 'd' ? 1.3 : 1.2; if (e.t === 'f') { x = e.dx - e.dz * a; y = -.25 + b; z = e.dz + e.dx * a; } else { x = a; y = e.t === 'u' ? 1 : -1; z = b; } }
  D.set(P.x + x, P.y + y, P.z + z); l.color.setRGB(...e.c); l.intensity = e.I * k * F / s.n; l.updateMatrixWorld(); l.target.updateMatrixWorld();
}
function ltFrame(k) { // 한 장 그리기 직전. k = 0 움직이는 중, 1~ 겹치는 장
  if (!night() || !R3.ltS) return; const c = R3, U = ltU.k.value; c.sun.shadow.needsUpdate = !k || k % 8 === 1;
  if (!k) { const m = ltMap(); if (ltUpload.m !== m) ltUpload(m); U.set(1, 1.15, 1, 3.2); c.ltS.forEach(l => ltPut(l)); return; }
  U.set(.95, 1.25, 0, 3.2); const q = ltUpload.seq || ltSeq(ltUpload.m); c.ltS.forEach((l, i) => ltPut(l, q[(k - 1) * LT_N + i], Q3.frames));
}
const ltEmSet = n => { ltU.on.value = n ? 1 : 0; Object.values(MT3).forEach(m => { if (m.userData.em != null) m.emissiveIntensity = m.userData.em * (n ? LT_EM : 1); }); };
const ltDayFor = f => (...a) => { if (!ltU.on.value) return f(...a); ltEmSet(0); try { return f(...a); } finally { ltEmSet(1); } }; // 목록·평면 그림은 늘 낮 빛으로 찍는다
shotTop = ltDayFor(shotTop); shotCard = ltDayFor(shotCard);
function ltCast() { const n = night(); if (R3) [R3.groups.furn, R3.groups.plan].forEach(g => g.traverse(o => { if (!o.isMesh || !o.material.emissive) return; if (o.material.userData.em == null) return; if (o.userData.cs == null) o.userData.cs = o.castShadow; o.castShadow = o.userData.cs && !n; })); if (R3 && R3.treeG) R3.treeG.children.forEach(o => { o.castShadow = !n; }); }
function ltBase3() { // 방마다 원래 달린 천장등: 집 안에서 올려다볼 때만 보인다
  if (!R3 || !R3.ltG) return; const G = R3.ltG, T = THREE, n = night(), rc = S.finish.rc || 'n', key = S.type.id + JSON.stringify(turnOf()) + n + rc + roomNames().map(roomOn); if (G.userData.k === key) return; G.userData.k = key; clearGroup(G); const wh = matPaint('#f1efea', .6), off = n ? matPaint('#e4e1da', .5) : mt3('ltbsd', { color: '#ffffff', emissive: '#fffaf0', emissiveIntensity: .5, roughness: .6 });
  roomLamps().forEach(r => { const on = n && roomOn(r.n), m = on ? mt3('ltbs' + rc, { color: '#fff6e6', emissive: LT_C[rc][1], emissiveIntensity: 1.5, roughness: .8 }) : off, add = (w, d, y, mt) => { const q = new T.Mesh(new T.PlaneGeometry(w, d).rotateX(Math.PI / 2), mt); q.position.set(r.x / 1000, y, r.y / 1000); G.add(q); }; add(r.w + .05, r.d + .05, 2.291, wh); add(r.w, r.d, 2.286, m); });
}
function ltMode3() { // 낮 ↔ 밤
  if (!R3 || !R3.ltS) return; const c = R3, n = night(); if (!c.ltDay) c.ltDay = { bg: c.scene.background, env: c.scene.environment, col: [c.sun, c.sky].map(l => l.color.clone()), h: [c.hemi.color.clone(), c.hemi.groundColor.clone()], q: { sun: Q3.sun, sky: Q3.sky, hemi: Q3.hemi, exp: Q3.exp, frames: Q3.frames } };
  if (c.ltN !== n) { c.ltN = n; const D = c.ltDay; if (n && !c.ltNight) c.ltNight = { bg: new THREE.Color('#131a2c'), env: ltEnv(THREE, c.renderer) }; const V = n ? c.ltNight : D; c.scene.background = V.bg; c.scene.environment = V.env; Object.assign(Q3, n ? LT_Q : D.q); if (n) { c.sun.color.set('#a9c1f2'); c.sky.color.set('#ffffff'); c.hemi.color.set(0); c.hemi.groundColor.set(0); } else { c.sun.color.copy(D.col[0]); c.sky.color.copy(D.col[1]); c.hemi.color.copy(D.h[0]); c.hemi.groundColor.copy(D.h[1]); } c.sun.shadow.autoUpdate = !n; c.ltS.forEach(l => { l.visible = n; }); if (c.addM) c.addM.uniforms.top.value = n ? 48 : 6; ltU.out.value.set(...LT_OUT); ltEmSet(n); }
  ltCast(); ltBase3(); c.dirty = true;
}
const ltBuild0 = build3D, ltSync0 = sync3DFurniture;
build3D = function () {
  ltBuild0(); if (!R3) return; const T = THREE, c = R3; [c.wallMat, c.capMat].forEach(m => { if (m && !m.userData.lt) { m.userData.lt = 1; m.onBeforeCompile = ltPatch; m.needsUpdate = true; } });
  if (!c.ltS) { c.ltS = Array.from({ length: LT_N }, () => { const l = new T.SpotLight(0xffffff, 0, 0, 1.2, 1, 2); l.castShadow = true; l.visible = false; l.shadow.mapSize.set(PHONE3 ? 768 : 1024, PHONE3 ? 768 : 1024); l.shadow.bias = -.0012; l.shadow.normalBias = .018; l.shadow.camera.near = .05; l.shadow.camera.far = 14; l.shadow.autoUpdate = false; c.scene.add(l, l.target); return l; }); c.ltG = new T.Group(); c.scene.add(c.ltG); c.scene.onBeforeRender = (r, s, cam) => ltFrame(cam.view && cam.view.enabled ? c.n + 1 : 0); }
  ltMode3();
};
sync3DFurniture = function () { ltSync0(); ltCast(); };

/* ---- ⑤ 평면 밤: 집 안은 어둡게, 불빛 닿는 곳만 밝게 ---- */
let ltIm = null; const ltPool = (e, r2) => e.t === 'u' ? e.I * .32 * Math.exp(-r2 / 1.1) : ltFloor(e, r2) + (e.t === 'a' ? e.I * .12 * Math.exp(-r2) : 0);
function ltImage() {
  const m = ltMap(); if (ltIm && ltIm.m === m) return ltIm; const K = 72, c = ltIm ? ltIm.c : document.createElement('canvas'), g = c.getContext('2d'); c.width = Math.ceil(m.W * K); c.height = Math.ceil(m.H * K); g.setTransform(K, 0, 0, K, 0, 0);
  const f = FX3D[baseType(S.type).id], P = new Path2D(); [...f.foot, ...f.w, ...f.win.map(q => q.slice(1)), f.ent].forEach(q => { const b = pxBox(q); P.rect(b.x1 / 1000 - .004, b.y1 / 1000 - .004, (b.x2 - b.x1) / 1000 + .008, (b.y2 - b.y1) / 1000 + .008); }); g.save(); g.clip(P); g.fillStyle = 'rgb(17,23,48)'; g.globalAlpha = .8; g.fillRect(0, 0, m.W, m.H); g.globalAlpha = 1;
  const s = document.createElement('canvas'); s.width = m.n2; s.height = m.m2; const x = s.getContext('2d'), d = x.createImageData(m.n2, m.m2); for (let i = 0; i < m.n2 * m.m2; i++) d.data[i * 4 + 3] = 255 * .82 * (1 - Math.exp(-(m.A[i * 3] * .3 + m.A[i * 3 + 1] * .6 + m.A[i * 3 + 2] * .1) * 2.1)); x.putImageData(d, 0, 0); g.globalCompositeOperation = 'destination-out'; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(s, 0, 0, m.n2 * LT_C2, m.m2 * LT_C2);
  const path = e => { const p = new Path2D(); for (let i = 0; i < ltRays; i++) { const a = i / ltRays * 6.283185, r = e.see[i] + .02; p.lineTo(e.x + Math.cos(a) * r, e.z + Math.sin(a) * r); } p.closePath(); return p; }, grad = (e, col, fn) => { const q = g.createRadialGradient(e.x, e.z, 0, e.x, e.z, e.R); for (let i = 0; i <= 12; i++) { const u = (i / 12) ** 1.5; q.addColorStop(u, `rgba(${col},${(fn(ltPool(e, (u * e.R) ** 2)) * Math.min(1, (1 - u) / .35)).toFixed(4)})`); } return q; }, half = e => { if (e.t !== 'f') return; const a = Math.atan2(e.dz, e.dx); g.beginPath(); g.moveTo(e.x, e.z); g.arc(e.x, e.z, e.R, a - 1.45, a + 1.45); g.closePath(); g.clip(); };
  m.E.forEach(e => { g.save(); g.clip(path(e)); half(e); g.globalCompositeOperation = 'destination-out'; g.fillStyle = grad(e, '0,0,0', v => .9 * (1 - Math.exp(-v * .75))); g.fillRect(e.x - e.R, e.z - e.R, e.R * 2, e.R * 2); g.restore(); });
  m.E.forEach(e => { const c3 = [255, Math.round(255 * Math.pow(e.c[1] / Math.max(...e.c), .62)), Math.round(255 * Math.pow(e.c[2] / Math.max(...e.c), .62))].join(); g.save(); g.clip(path(e)); half(e); g.globalCompositeOperation = 'source-over'; g.fillStyle = grad(e, c3, v => .42 * (1 - Math.exp(-v * .7))); g.fillRect(e.x - e.R, e.z - e.R, e.R * 2, e.R * 2); g.restore(); });
  m.E.forEach(e => { if (!e.own || e.t === 'f') return; const r = Math.max(.07, Math.min(.2, e.jx * .6)), q = g.createRadialGradient(e.x, e.z, 0, e.x, e.z, r); q.addColorStop(0, 'rgba(255,248,226,.85)'); q.addColorStop(1, 'rgba(255,236,190,0)'); g.globalCompositeOperation = 'source-over'; g.fillStyle = q; g.fillRect(e.x - r, e.z - r, r * 2, r * 2); });
  g.restore(); return ltIm = { m, c, W: m.W, H: m.H };
}
function drawNight(g, ts, k) { const q = ltImage(), a = ts(0, 0); g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high'; g.drawImage(q.c, a.x, a.y, q.W * 1000 * k, q.H * 1000 * k); }
let ltBadge = []; const LT_PATH = window.Path2D ? new Path2D('M9.2 17.5h5.600M10 20h4M12 3.500a6 6 0 0 0-3.700 10.700c.7.6.9 1.300.9 2.100v1.200h5.600v-1.200c0-.8.200-1.500.9-2.100A6 6 0 0 0 12 3.500z') : null;
function drawBulbs(g, ts) { // 방 이름 위의 전구 단추
  const sh = roomSpots(); ltBadge = roomLamps().map((r, i) => { const b = S.opt.rooms && roomBox.find(q => q.i === i), c = b || ts(r.x, r.y), p = { n: r.n, x: c.x, y: b ? b.y - b.h / 2 - 12 : c.y }; const on = roomOn(r.n), R = sh[i].small ? 10 : 12; if (on) { g.fillStyle = 'rgba(255,214,130,.28)'; g.beginPath(); g.arc(p.x, p.y, R + 5, 0, 7); g.fill(); } g.fillStyle = on ? '#ffd98c' : '#4a5270'; g.strokeStyle = on ? '#fff3d6' : '#8f97b5'; g.lineWidth = 1.2; g.beginPath(); g.arc(p.x, p.y, R, 0, 7); g.fill(); g.stroke(); g.save(); const s = R / 12 * .78; g.translate(p.x - 12 * s, p.y - 12 * s); g.scale(s, s); g.strokeStyle = on ? '#6b4a16' : '#c7cde2'; g.lineWidth = 1.9; g.lineCap = g.lineJoin = 'round'; g.stroke(LT_PATH); g.restore(); return p; });
}
const bulbAt = (x, y, touch) => { if (!night()) return null; let r = null, b = touch ? 21 : 14; ltBadge.forEach(p => { const d = Math.hypot(p.x - x, p.y - y); if (d < b) { b = d; r = p; } }); return r && { n: r.n, d: b }; };

/* ---- ⑥ 켜고 끄기 단추 ---- */
function ltShow() { need(true); if (on3()) { ltBase3(); R3.dirty = true; } if ($('popLight').classList.contains('on')) { const y = $('popLight').scrollTop; popLight(); $('popLight').scrollTop = y; } }
function setNight(on, say) {
  if (night() === !!on) return; S.opt.night = !!on; saveOpt(); document.body.classList.toggle('night', night()); $('bNight').classList.toggle('on', night()); $('bDark').classList.toggle('on', night()); if (R3) ltMode3(); ltShow(); if ($('popView').classList.contains('on')) popView();
  if (say) toast(on ? '밤이에요. ' + (S.vm === '3d' ? '방 바닥을 누르면 불이 켜지고 꺼져요' : '평면의 전구를 누르면 방 불이 켜지고 꺼져요') : '낮이에요', on ? 3400 : 1100);
}
function setRoom(n, on, say) { S.finish = { ...S.finish, rl: { ...(S.finish.rl || {}), [n]: on ? 1 : 0 } }; saveSoon(); const d = !night(); if (d) setNight(true); ltShow(); if (say) toast(`${n} 불을 ${on ? '켰어요' : '껐어요'}`, 1500); }
function setLamps(L, on) { const b = snap(); L.forEach(i => { if (on) delete i.off; else i.off = true; }); commit(b); ltShow(); }
function lampFlip() { const L = selItems().filter(isLit); if (!L.length) return; const on = L.every(i => i.off); setLamps(L, on); if (!night()) toast(on ? '불을 켰어요' : '불을 껐어요', 3000, ['밤으로 보기', () => setNight(true)]); }
function allLights(on) { S.finish = { ...S.finish, rl: Object.fromEntries(roomNames().map(n => [n, on ? 1 : 0])) }; saveSoon(); const L = S.items.filter(i => isLit(i) && !!i.off === on); if (L.length) setLamps(L, on); if (!night()) setNight(true); ltShow(); toast(on ? '불을 모두 켰어요' : '불을 모두 껐어요', 1400); }
function tapFloor3(h, f) { // 밤에 3D에서 방 바닥을 누르면 그 방 불
  if (!night()) return; let x, y; if (h && h.p) { const c = R3.cam.position, dx = c.x - h.p.x, dz = c.z - h.p.z, l = Math.hypot(dx, dz) || 1, k = h.p.y > .05 ? .14 : 0; x = (h.p.x + dx / l * k) * 1000; y = (h.p.z + dz / l * k) * 1000; } else if (f) { x = f.x; y = f.y; } else return; const r = roomAt(x, y); if (r) setRoom(r.n, !roomOn(r.n), true);
}
function popLight() {
  const p = $('popLight'), n = night(), rc = S.finish.rc || 'n', L = S.items.filter(i => isLit(i) && !i.hidden), chip = (k, v, name, on) => `<button class="lt${on ? ' on' : ''}" data-${k}="${esc(v)}" aria-pressed="${on}">${ic('bulb')}<span>${esc(name)}</span></button>`, cnt = {}; L.forEach(i => cnt[i.name] = (cnt[i.name] || 0) + 1); const no = {};
  p.innerHTML = `<div class="seg" data-dn><button data-v="" class="${n ? '' : 'on'}">${ic('sun')}낮</button><button data-v="1" class="${n ? 'on' : ''}">${ic('moon')}밤</button></div><h4>방 천장등</h4><div class="lts">${roomNames().map(r => chip('r', r, r, n && roomOn(r))).join('')}</div><div class="row" style="margin-top:10px"><button class="btn" data-all="1">모두 켜기</button><button class="btn" data-all="">모두 끄기</button></div><h4>천장등 빛 색</h4><div class="seg" data-rc>${Object.entries(LT_C).map(([k, v]) => `<button data-v="${k}" class="${k === rc ? 'on' : ''}">${v[0]}</button>`).join('')}</div>${L.length ? `<h4>놓은 조명</h4><div class="lts">${L.map(i => chip('i', i.id, i.name + (cnt[i.name] > 1 ? ' ' + (no[i.name] = (no[i.name] || 0) + 1) : ''), !i.off)).join('')}</div>` : `<p class="tip" style="margin-top:12px">가구 목록의 ‘조명’에서 스탠드나 펜던트를 놓으면 여기에도 나와요.</p>`}`;
  p.querySelectorAll('[data-dn] button').forEach(b => b.onclick = () => { setNight(!!b.dataset.v); popLight(); }); p.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const r = b.dataset.r; if (!night()) { setRoom(r, true); return; } setRoom(r, !roomOn(r)); }); p.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const i = byId(b.dataset.i); if (i) setLamps([i], !!i.off); }); p.querySelectorAll('[data-all]').forEach(b => b.onclick = () => allLights(!!b.dataset.all)); p.querySelectorAll('[data-rc] button').forEach(b => b.onclick = () => { S.finish = { ...S.finish, rc: b.dataset.v }; saveSoon(); if (!night()) setNight(true); ltShow(); });
}
function openLight() { const on = $('popLight').classList.contains('on'), first = !night(); closePops(); if (first) setNight(true); if (!on || first) { popLight(); $('popLight').classList.add('on'); $('popLight').scrollTop = 0; } }
function ltEdit(H, it, N) { // 상세의 불빛 칸
  const c = litC(it), d = H(`<h4>불빛</h4><div class="seg full" data-o><button data-v="1" class="${it.off ? '' : 'on'}">켜짐</button><button data-v="" class="${it.off ? 'on' : ''}">꺼짐</button></div>${it.kind === 'firep' ? '' : `<div class="seg full" data-c style="margin-top:8px">${Object.entries(LT_C).map(([k, v]) => `<button data-v="${k}" class="${k === c ? 'on' : ''}">${v[0]}</button>`).join('')}</div>`}`);
  d.querySelectorAll('[data-o] button').forEach(b => b.onclick = () => { const on = !!b.dataset.v; if (!!it.off === on) lampFlip(); }); d.querySelectorAll('[data-c] button').forEach(b => b.onclick = () => { const s = snap(); it.lc = b.dataset.v; commit(s); }); N(d, 'b', '밝기', '%', 10, () => litB(it), v => { it.lb = clamp(Math.round(v), 10, 100); if (it.lb === 100) delete it.lb; }, true); if (!night()) { const t = document.createElement('button'); t.className = 'btn'; t.style.cssText = 'width:100%;margin-top:8px'; t.innerHTML = ic('moon') + '밤으로 보기'; t.onclick = () => { setNight(true); renderEdit(); }; d.appendChild(t); }
}
