/* ========== 9. 소파 ==========
   ① 목록  ② 소재(패브릭·뽀글이·가죽)  ③ 모형  ④ 눕히기·등받이 움직이기  ⑤ 상세 화면
   특정 회사 제품을 베끼지 않은 일반적인 모양. 앞 = +z, 단위 m */
CATS.sofa = '소파'; CHIPS.splice(CHIPS.indexOf('living') + 1, 0, 'sofa');
SUBS.sofa = [['', '전체'], ['f', '패브릭'], ['l', '가죽'], ['r', '리클라이너'], ['m', '카우치·모듈'], ['s', '1인·스툴']];
const SF = {}, OPENW = {}; // SF[종류] = 처음 소재, OPENW[종류] = [지금 바꿀 말, 되돌릴 말]
{
  const N = (kind, sub, mt, name, w, d, h, color, kw) => { SF[kind] = mt; return { kind, cat: 'sofa', sub, name, w, d, h, color, kw: '쇼파 ' + (kw || '') }; };
  const add = [
    N('sfLow4', 'f', 'f', '낮고 넓은 소파 4인', 2900, 1050, 780, '#d3c9ba', '와이드 저상 구스 거실'),
    N('sfLow3', 'f', 'f', '낮고 넓은 소파 3인', 2300, 1050, 780, '#d3c9ba', '와이드 저상 구스 거실'),
    N('sfSlide', 'f', 'f', '등받이 움직이는 소파 4인', 2850, 1120, 780, '#a8a39a', '깊은 와이드 데이베드 슬라이딩'),
    N('sfSlim', 'f', 'f', '나무 다리 소파 3인', 2050, 850, 800, '#a3ab98', '원목 북유럽 작은 거실'),
    N('sfCurve', 'f', 'b', '둥글게 휜 소파', 2700, 1200, 740, '#efe9dd', '곡선 라운드 부클레 뽀글이'),
    N('sfB2', 'f', 'b', '뽀글이 둥근 소파 2인', 1750, 920, 740, '#efe9dd', '부클레 라운드 작은 거실'),
    N('sfLe4', 'l', 'l', '가죽 소파 4인', 2800, 960, 800, '#c9b49a', '머리받침 헤드레스트 거실'),
    N('sfLe3', 'l', 'l', '가죽 소파 3인', 2200, 960, 800, '#c9b49a', '머리받침 헤드레스트 거실'),
    N('sfTuft', 'l', 'l', '누빔 가죽 소파 3인', 2100, 880, 780, '#9a5b34', '단추 퀼팅 카멜 클래식'),
    N('sfRe4', 'r', 'l', '전동 리클라이너 4인', 2850, 1020, 1020, '#7d766d', '가죽 눕는 발받침'),
    N('sfReC', 'r', 'l', '영화관 리클라이너 2인', 1950, 1000, 1040, '#4f4a47', '가죽 컵홀더 콘솔 눕는 발받침'),
    N('sfCh', 'm', 'f', '낮은 카우치 소파', 3000, 1700, 780, '#cfc8bc', '긴 의자 와이드 ㄱ자'),
    N('sfLeC', 'm', 'l', '가죽 카우치 소파', 2900, 1650, 800, '#b9a78f', '긴 의자 머리받침 ㄱ자'),
    N('sfMod', 'm', 'f', '모듈 소파 ㄱ자', 2850, 1900, 720, '#c2b8a9', '조립 코너 블록'),
    N('sfM1', 'm', 'f', '모듈 한 칸', 950, 950, 720, '#c2b8a9', '조립 블록 1인'),
    N('sfMC', 'm', 'f', '모듈 구석 칸', 950, 950, 720, '#c2b8a9', '조립 블록 코너'),
    N('sfM0', 'm', 'f', '모듈 등 없는 칸', 950, 950, 430, '#c2b8a9', '조립 블록 스툴 오토만'),
    N('sfB1', 's', 'b', '뽀글이 1인 소파', 820, 800, 720, '#efe9dd', '부클레 라운드 회전 안락의자'),
    N('sfW1', 's', 'f', '나무 팔걸이 1인 소파', 720, 800, 800, '#a3ab98', '원목 안락의자 라운지'),
    N('sfSt', 's', 'f', '소파 스툴', 900, 650, 420, '#d3c9ba', '발받침 오토만')
  ];
  add.forEach(c => { KIND[c.kind] = c; CLEAR[c.kind] = { b: c.sub === 'r' ? 600 : c.sub === 's' ? 350 : 450 }; }); delete CLEAR.sfM0; delete CLEAR.sfSt; CATALOG.push(...add);
  Object.entries({ sofa3: 'f', sofa2: 'f', sofa4: 'f', sofabed: 'f', sofaR: 'r', recliner: 'r', sofaL: 'm', sofaM: 'm', sofa1: 's', lounge: 's', beanbag: 's', pouf: 's', daybed: 'f' }).forEach(([k, s]) => { const c = KIND[k]; if (c.cat2) c.cat3 = 'sofa'; else c.cat2 = 'sofa'; c.sub = s; });
  SF.sofaR = SF.recliner = 'l';
  ['sfRe4', 'sfReC', 'sofaR', 'recliner'].forEach(k => OPENW[k] = ['눕히기', '세우기']); ['sfLe4', 'sfLe3', 'sfLeC'].forEach(k => OPENW[k] = ['머리받침 올리기', '머리받침 내리기']); OPENW.sfSlide = ['등받이 앞으로', '등받이 뒤로'];
}
const SF_MT = { f: '패브릭', b: '뽀글이', l: '가죽' }, sfMat = it => SF_MT[it.mt] ? it.mt : SF[it.kind];
const SF_SW = { f: ['#efe9dd', '#d3c9ba', '#c2b8a9', '#a8a39a', '#a3ab98', '#7f8f9f', '#c9a184', '#b5714f', '#6f6a66', '#45484d'], l: ['#efe8dc', '#d8c7ae', '#c9b49a', '#b0814f', '#9a5b34', '#6b432e', '#8b8781', '#7d766d', '#4f4a47', '#2f3133'] }; SF_SW.b = SF_SW.f;

/* ---- ② 소재 ---- */
const sfBou = c => mt3('sb' + c, { color: c, roughness: 1, map: tex3('sfbc', 256, 256, [.17, .17], (x, w, h, r) => { x.fillStyle = '#dcdcdc'; x.fillRect(0, 0, w, h); sfCurl(x, w, h, r, 1); }), bumpMap: tex3('sfb', 256, 256, [.17, .17], (x, w, h, r) => { x.fillStyle = '#555'; x.fillRect(0, 0, w, h); sfCurl(x, w, h, r, 0); }, { data: 1 }), bumpScale: 5 });
function sfCurl(x, w, h, r, col) { for (let i = 0; i < 520; i++) { const a = r() * w, b = r() * h, s = 5 + r() * 7, v = col ? 205 + r() * 50 | 0 : 110 + r() * 145 | 0, t = r() * 6.28; for (const [dx, dy] of [[0, 0], [w, 0], [-w, 0], [0, h], [0, -h]]) { if (a + dx < -14 || a + dx > w + 14 || b + dy < -14 || b + dy > h + 14) continue; x.strokeStyle = `rgb(${v},${v},${v})`; x.lineWidth = 3.4; x.lineCap = 'round'; x.beginPath(); x.arc(a + dx, b + dy, s * .55, t, t + 4.4); x.stroke(); } } }
const sfLea = c => mt3('sl' + c, { color: c, roughness: .46, bumpMap: tex3('sfl', 256, 256, [.09, .09], (x, w, h, r) => { x.fillStyle = '#999'; x.fillRect(0, 0, w, h); for (let i = 0; i < 1500; i++) { const v = 120 + r() * 110 | 0; x.fillStyle = `rgba(${v},${v},${v},.7)`; x.beginPath(); x.ellipse(r() * w, r() * h, 2 + r() * 4, 2 + r() * 3, r() * 3, 0, 7); x.fill(); } }, { data: 1 }), bumpScale: .5 });
const sfq = q => { const mk = { f: matFab, b: sfBou, l: sfLea }[sfMat(q.it)]; [mk(q.color), mk(shade(q.color, -.13)), mk(shade(q.color, .2))].forEach((m, i) => { m.userData.soft = true; q[['base', 'dark', 'light'][i]] = m; }); q.lea = sfMat(q.it) === 'l'; q.up = !!q.it.open; q.wd = q.wood('#8d6748'); return q; };
const sfPil = (q, L) => { if (q.lea) return; L.forEach(([w, x, y, z, c, r]) => pillow3(q, w, x, y, z, c ? c : tint3(q.color), r)); };
const sfPlinth = (q, w, d, x, z) => q.boxAt(w - .12, .05, d - .14, x || 0, .025, z || 0, q.black, .004);

/* ---- ③ 모형 ---- */
function sfSweep(q, path, t, y0, y1, m, o) { // 가운데 줄을 따라 둥근 덩어리를 쭉 뽑는다. y1 은 숫자나 함수(0~1)
  o = o || {}; const T = q.T, K = 22, e = 2 / (o.e || 3.4), n = path.length, cap = o.cap == null ? t * .32 : o.cap, L = [0], P = [], U = [], I = []; for (let i = 1; i < n; i++) L[i] = L[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
  const ring = (i, off, s) => { const a = path[Math.max(0, i - 1)], b = path[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / l, tz = (b[1] - a[1]) / l, top = typeof y1 === 'function' ? y1(L[i] / L[n - 1]) : y1, ym = (y0 + top) / 2, hh = (top - y0) / 2; for (let k = 0; k <= K; k++) { const w = -Math.PI / 2 + k / K * 2 * Math.PI, c = Math.cos(w), z = Math.sin(w), u = Math.sign(c) * Math.pow(Math.abs(c), e) * t / 2 * s, v = Math.sign(z) * Math.pow(Math.abs(z), e) * hh * (s < 1 ? .55 + .45 * s : 1), g = u + (o.lean || 0) * (v + hh); P.push(path[i][0] + tx * off - tz * g, ym + v, path[i][1] + tz * off + tx * g); U.push(L[i] + off, k / K * 2 * (t + top - y0)); } };
  const C = 5; for (let j = 0; j < C; j++) { const a = j / C * Math.PI / 2; ring(0, -cap * Math.cos(a), Math.max(.002, Math.pow(Math.sin(a), .8))); } for (let i = 0; i < n; i++) ring(i, 0, 1); for (let j = C - 1; j >= 0; j--) { const a = j / C * Math.PI / 2; ring(n - 1, cap * Math.cos(a), Math.max(.002, Math.pow(Math.sin(a), .8))); }
  const R = P.length / 3 / (K + 1); for (let j = 1; j < R; j++) for (let k = 0; k < K; k++) { const A = (j - 1) * (K + 1) + k, B = A + 1, D = j * (K + 1) + k, E = D + 1; I.push(A, B, D, B, E, D); }
  let vol = 0; const p = i => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2]]; for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [p(I[i]), p(I[i + 1]), p(I[i + 2])]; vol += a[0] * (b[1] * c[2] - b[2] * c[1]) - a[1] * (b[0] * c[2] - b[2] * c[0]) + a[2] * (b[0] * c[1] - b[1] * c[0]); } if (vol < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return q.put(g, 0, 0, 0, m || q.base);
}
const sfU = (w, zf, zb, R) => { const P = [], x = w / 2; for (let i = 0; i <= 5; i++) P.push([-x, zf + (zb + R - zf) * i / 5]); for (let i = 1; i <= 10; i++) { const a = Math.PI + i / 10 * Math.PI / 2; P.push([-x + R + Math.cos(a) * R, zb + R + Math.sin(a) * R]); } for (let i = 1; i < 8; i++) P.push([-x + R + (w - 2 * R) * i / 8, zb]); for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + i / 10 * Math.PI / 2; P.push([x - R + Math.cos(a) * R, zb + R + Math.sin(a) * R]); } for (let i = 1; i <= 5; i++) P.push([x, zb + R + (zf - zb - R) * i / 5]); return P; }; // ㄷ자 등받이 줄
const sfN = (w, u) => Math.max(1, Math.round(w / u));
function sfLow(q, o) { // 낮고 넓은 소파. o.sl = 등받이가 앞뒤로 움직임
  sfq(q); o = o || {}; const { W, D } = q, k = q.H / .78, arm = Math.min(.25, W * .11), n = o.n || sfN(W - 2 * arm, .82), p = (W - 2 * arm) / n, sh = .43 * k, mv = o.sl && q.up ? .3 : 0; sfPlinth(q, W, D);
  q.soft(W - .01, .2 * k, D - .02, 0, .05 + .1 * k, 0, q.dark, .045, .004); [-1, 1].forEach(a => q.soft(arm, .35 * k, D - .01, a * (W / 2 - arm / 2), .05 + .2 * k + .165 * k, 0, q.base, .085, .012));
  if (o.sl) q.soft(W - 2 * arm - .01, .17 * k, .34, 0, sh - .075 * k, -D / 2 + .19, q.dark, .04, .004); else q.soft(W - 2 * arm + .04, .4 * k, .15, 0, .05 + .2 * k + .19 * k, -D / 2 + .08, q.base, .06, .006);
  for (let i = 0; i < n; i++) { const x = -W / 2 + arm + p * (i + .5), dz = D - (o.sl ? .36 : .2); q.soft(p - .008, .19 * k, dz, x, sh - .08 * k, D / 2 - dz / 2 - .005, q.base, .075, .026); const b = q.soft(p - .02, .4 * k, .23, x, sh + .19 * k, -D / 2 + (o.sl ? .19 : .27) + mv, q.base, .1, .045); b.rotation.x = -.17; if (o.sl) q.boxAt(p * .5, .02, .1, x, sh + .012, -D / 2 + .15 + mv, q.black, .004); }
  sfPil(q, [[.46, -W / 2 + arm + .27, sh + .25, -D * .06 + mv * .7, '', .3], [.4, W / 2 - arm - .24, sh + .22, -D * .06 + mv * .7, '#b98b6e', -.3]]);
}
function sfChaise(q, le) { // 카우치: 오른쪽이 길다 (뒤집기로 왼쪽)
  sfq(q); const { W, D } = q, k = q.H / .78, t = Math.min(1.02, D * .62), cw = Math.min(1.05, W * .36), arm = le ? .2 : .25, L = W - cw, n = sfN(L - arm, le ? .78 : .86), p = (L - arm) / n, sh = .43 * k, zc = -D / 2 + t / 2;
  if (le) { [[-W / 2 + .1, -D / 2 + .1], [-W / 2 + .1, -D / 2 + t - .1], [W / 2 - .1, -D / 2 + .1], [W / 2 - .1, D / 2 - .1], [W / 2 - cw + .1, D / 2 - .1]].forEach(([x, z]) => q.boxAt(.04, .12, .04, x, .06, z, q.metal('#8d8a84'), .004)); } else { sfPlinth(q, L + .1, t, -cw / 2, zc); sfPlinth(q, cw, D, W / 2 - cw / 2, 0); } const y0 = le ? .11 : .05;
  q.soft(L + .02, .2 * k, t - .02, -cw / 2, y0 + .09 * k, zc, q.dark, .04, .004); q.soft(cw - .01, .2 * k, D - .01, W / 2 - cw / 2, y0 + .09 * k, 0, q.dark, .04, .004); q.soft(arm, .36 * k, t - .01, -W / 2 + arm / 2, .05 + .36 * k, zc, q.base, .08, .012); q.soft(W - arm + .02, .4 * k, .15, arm / 2, .05 + .39 * k, -D / 2 + .08, q.base, .06, .006);
  for (let i = 0; i < n; i++) q.soft(p - .008, .19 * k, t - .2, -W / 2 + arm + p * (i + .5), sh - .08 * k, zc + .095, q.base, .075, .026); q.soft(cw - .012, .19 * k, D - .2, W / 2 - cw / 2, sh - .08 * k, .095, q.base, .075, .03);
  const back = (x, w) => le ? sfHead(q, x, w, sh, -D / 2 + .22, k) : (q.soft(w - .02, .4 * k, .23, x, sh + .19 * k, -D / 2 + .27, q.base, .1, .045).rotation.x = -.17); for (let i = 0; i < n; i++) back(-W / 2 + arm + p * (i + .5), p); back(W / 2 - cw / 2, cw - .03);
  sfPil(q, [[.46, -W / 2 + arm + .27, sh + .25, -D / 2 + t * .46, '', .3], [.42, W / 2 - .3, sh + .23, -D / 2 + t * .46, '#b98b6e', -.3]]);
}
function sfHead(q, x, w, sh, z, k) { // 등 쿠션 + 올리고 내리는 머리받침
  q.soft(w - .016, .36 * k, .2, x, sh + .16 * k, z + .02, q.base, .07, .024).rotation.x = -.16; const up = q.up ? .2 : 0, h = q.soft(w - .03, .2, .12, x, sh + .27 * k + up, z - .035 - up * .2, q.base, .05, .012); h.rotation.x = q.up ? -.06 : -.16; if (up) [-1, 1].forEach(a => q.boxAt(.022, .18, .012, x + a * w * .24, sh + .29 * k, z - .07, q.metal(), .003));
}
function sfLeather(q) { // 가죽 소파: 얇은 팔걸이, 금속 다리
  sfq(q); const { W, D } = q, k = q.H / .8, arm = Math.min(.19, W * .09), n = sfN(W - 2 * arm, .66), p = (W - 2 * arm) / n, sh = .44 * k, m = q.metal('#8d8a84'); [-1, 1].forEach(a => { q.boxAt(.035, .13, .035, a * (W / 2 - .09), .065, D / 2 - .1, m, .003); q.boxAt(.035, .13, .035, a * (W / 2 - .09), .065, -D / 2 + .1, m, .003); q.boxAt(.035, .02, D - .2, a * (W / 2 - .09), .012, 0, m, .003); });
  q.soft(W - .03, .16 * k, D - .06, 0, .13 + .08 * k, 0, q.dark, .03, .003); q.soft(W - .04, .5 * k, .13, 0, .15 + .25 * k, -D / 2 + .07, q.base, .05, .006); [-1, 1].forEach(a => { q.soft(arm, .42 * k, D - .02, a * (W / 2 - arm / 2), .14 + .21 * k, 0, q.base, .055, .008); q.soft(arm + .012, .07, D - .08, a * (W / 2 - arm / 2), .15 + .42 * k, .01, q.base, .03, .008); });
  for (let i = 0; i < n; i++) { const x = -W / 2 + arm + p * (i + .5); q.soft(p - .006, .17 * k, D - .22, x, sh - .075 * k, .1, q.base, .06, .02); q.boxAt(p - .05, .003, .004, x, sh - .13 * k, D / 2 - .008, q.dark, .001); sfHead(q, x, p, sh, -D / 2 + .22, k); }
}
function sfTuft(q) { // 누빔 가죽: 작은 쿠션을 바둑판처럼
  sfq(q); const { W, D } = q, k = q.H / .78, m = q.metal('#3a3836'), sh = .44 * k, nx = Math.max(6, Math.round(W / .19)), px = (W - .06) / nx; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => q.cyl(.014, .24, a * (W / 2 - .12), .12, b * (D / 2 - .1), m)); q.boxAt(W - .04, .05, D - .06, 0, .25, 0, q.wd, .008); q.soft(W - .02, .13, D - .04, 0, .335, 0, q.base, .035, .004);
  const nz = Math.max(3, Math.round((D - .2) / .19)), pz = (D - .2) / nz; for (let i = 0; i < nx; i++) { for (let j = 0; j < nz; j++) q.soft(px - .001, .07, pz - .001, -W / 2 + .03 + px * (i + .5), sh - .032, -D / 2 + .19 + pz * (j + .5), q.base, .03, .012); }
  const o = new q.T.Group(), G = q.g, ny = 2, H = q.H - sh + .02, py = H / ny; q.g = o; const kk = kit3(q.T, o, q.it); kk.soft(W - .04, H, .08, 0, H / 2, -.05, q.base, .03, .003); for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const c = kk.soft(px - .001, .075, py - .001, -W / 2 + .03 + px * (i + .5), py * (j + .5), .01, q.base, .03, .014); c.rotation.x = Math.PI / 2; } q.g = G; o.position.set(0, sh - .02, -D / 2 + .13); o.rotation.x = -.14; G.add(o);
  [-1, 1].forEach(a => { const b = q.cyl(.085, D - .26, a * (W / 2 - .1), sh + .085, .06, q.base); b.rotation.x = Math.PI / 2; });
}
function sfRec(q, n, con) { // 리클라이너. 눕히면 등은 뒤로, 발받침은 앞으로
  sfq(q); const { W, D } = q, k = q.H / 1.02, arm = Math.min(.2, W * (n === 1 ? .19 : .09)), cw = con ? .3 : 0, w = (W - 2 * arm - cw) / n, sh = .46 * k; q.boxAt(W - .06, .3 * k, D * .74, 0, .03 + .15 * k, -D * .06, q.dark, .02); q.boxAt(W - .2, .03, D * .6, 0, .015, -D * .06, q.black, .004);
  [-1, 1].forEach(a => { q.soft(arm, .56 * k, D * .86, a * (W / 2 - arm / 2), .03 + .28 * k, -D * .03, q.base, .06, .012); q.soft(arm + .02, .09, D * .8, a * (W / 2 - arm / 2), .03 + .57 * k, -D * .02, q.base, .04, .012); q.boxAt(.006, .05, .1, a * (W / 2 + .001), .4 * k, D * .12, q.metal(), .002); });
  if (con) { q.soft(cw - .01, .5 * k, D * .84, 0, .03 + .25 * k, -D * .03, q.dark, .04, .006); q.boxAt(cw - .03, .02, D * .5, 0, .03 + .505 * k, D * .1, q.black, .006); [0, 1].forEach(i => { const r = q.put(new q.T.TorusGeometry(.045, .007, 8, 28), 0, .045 + .51 * k, D * (.02 + .17 * i), q.metal('#b4b9bd')); r.rotation.x = Math.PI / 2; q.cyl(.043, .004, 0, .047 + .505 * k, D * (.02 + .17 * i), q.paint('#17191b')); }); }
  for (let i = 0; i < n; i++) { const x = con ? (i ? 1 : -1) * (cw / 2 + w / 2) : -W / 2 + arm + w * (i + .5), up = q.up && (n < 3 || i === 0 || i === n - 1), th = up ? .66 : .19, hz = -D / 2 + (up ? .5 : .33), hy = sh - .06, at = (r, h, dd, ww, rr, pf, fw) => { const c = q.soft(ww, h, dd, x, hy + Math.cos(th) * r + Math.sin(th) * (fw || 0), hz - Math.sin(th) * r + Math.cos(th) * (fw || 0), q.base, rr, pf); c.rotation.x = -th; return c; };
    at(.2 * k, .34 * k, .2, w - .014, .07, .03); at(.47 * k, .24 * k, .17, w - .03, .07, .026, .012); const sz = D * .56, zs = up ? .1 : .02, zf = zs + D * .05 + sz / 2; q.soft(w - .01, .19 * k, sz, x, sh - .07 * k, zs + D * .05, q.base, .07, .028);
    if (up) { q.soft(w - .03, .1, .34, x, sh - .05, zf + .17, q.base, .04, .014); q.soft(w - .03, .11, .2, x, sh - .035, zf + .44, q.base, .05, .016); [-1, 1].forEach(a => { q.tube([[x + a * w * .34, .2, D * .24], [x + a * w * .34, sh - .1, zf + .2], [x + a * w * .34, sh - .09, zf + .46]], .009, q.metal('#5c6064')); }); q.boxAt(w - .04, .22, .02, x, .19, D * .3, q.black, .004); } else q.soft(w - .016, .33 * k, .09, x, .05 + .165 * k, D / 2 - .06, q.base, .035, .014); }
}
function sfModule(q, L, sz) { // 모듈 칸: L = [x, z, 뒤, 왼쪽, 오른쪽, 쿠션]
  const k = q.H / .72, back = q.it.kind === 'sfM0' ? 0 : 1, kk = back ? k : q.H / .43, sh = .42 * kk; L.forEach(([x, z, w, d, b, l, r]) => { sfPlinth(q, w, d, x, z); q.soft(w - .008, .2 * kk, d - .008, x, .05 + .1 * kk, z, q.base, .045, .005); q.soft(w - .01, .19 * kk, d - .01, x, sh - .085 * kk, z, q.base, .075, .028);
    const bh = .3 * k, y = sh - .02 + bh / 2; if (b) q.soft(w - .012, bh, .24, x, y, z - d / 2 + .125, q.base, .09, .02); if (l) q.soft(.24, bh, d - (b ? .25 : .012), x - w / 2 + .125, y, z + (b ? .12 : 0), q.base, .09, .02); if (r) q.soft(.24, bh, d - (b ? .25 : .012), x + w / 2 - .125, y, z + (b ? .12 : 0), q.base, .09, .02); }); return sh;
}
const sfMods = q => { sfq(q); const u = .95, nx = sfN(q.W, u), px = q.W / nx, nz = Math.max(1, sfN(q.D, u)), pz = q.D / nz, L = []; for (let i = 0; i < nx; i++) L.push([-q.W / 2 + px * (i + .5), -q.D / 2 + pz / 2, px, pz, 1, 0, i === nx - 1]); for (let j = 1; j < nz; j++) L.push([q.W / 2 - px / 2, -q.D / 2 + pz * (j + .5), px, pz, 0, 0, 1]); const sh = sfModule(q, L); sfPil(q, [[.45, -q.W / 2 + .4, sh + .22, -q.D / 2 + .36, '', .2], [.42, q.W / 2 - .42, sh + .22, -q.D / 2 + .42, '#b98b6e', -.7]]); };
function sfRound(q, one) { // 둥근 등받이가 옆까지 감싸는 소파
  sfq(q); const { W, D, H } = q, t = one ? .15 : .19, sh = .42 * H / .74, R = one ? Math.min(W, D) / 2 - t / 2 - .01 : Math.min(.36, D * .4), zf = one ? D * .1 : D / 2 - t * .75, y1 = s => H * (.8 + .2 * Math.pow(Math.sin(Math.PI * s), .55));
  if (one) { q.loft([[0, .2, .2], [.02, .2, .2], [.03, .05, .05]], 0, 0, 0, q.metal('#8d8a84'), 40); q.cyl(.035, .08, 0, .05, 0, q.metal('#8d8a84')); } else q.loft([[0, W * .4, D * .36, 0, 3], [.05, W * .42, D * .39, 0, 3]], 0, 0, 0, q.black, 40);
  const y0 = one ? .09 : .05, a = W / 2 - t * .45, b = D / 2 - t * .4; q.loft([[y0, a * .9, b * .9, 0, one ? 2.3 : 3.4], [y0 + .03, a * .97, b * .97, 0, one ? 2.3 : 3.4], [y0 + .16, a, b, 0, one ? 2.3 : 3.4], [sh - .14, a, b, 0, one ? 2.3 : 3.4], [sh - .13, .001, .001]], 0, 0, 0, q.base, 60);
  const aw = W / 2 - t - .002, bz = D / 2 - t * .5, n = one || W < 1.4 ? 1 : 2; if (n === 1) q.loft([[sh - .15, aw * .9, bz * .86, .05, 2.6], [sh - .12, aw, bz * .94, .05, 2.6], [sh - .04, aw, bz * .94, .05, 2.6], [sh, aw * .86, bz * .8, .05, 2.6], [sh + .012, aw * .4, bz * .4, .05, 2.6], [sh + .013, .001, .001, .05]], 0, 0, 0, q.base, 52); else for (let i = 0; i < n; i++) q.soft(aw * 2 / n - .008, .17, D - t - .03, -aw + aw * 2 / n * (i + .5), sh - .07, t * .45, q.base, .075, .03);
  sfSweep(q, sfU(W - t - .01, zf, -D / 2 + t / 2 + .005, R), t, y0 + .06, y1, q.base, { e: 3 }); if (!one) sfPil(q, [[.42, -W * .25, sh + .22, -D * .1, '#c9a184', .25]]); else sfPil(q, [[.36, 0, sh + .19, -D * .16, '#c9a184', .1]]);
}
function sfArc(q) { // 활처럼 휜 소파
  sfq(q); const { W, D, H } = q, t = Math.min(.9, D * .78), sh = .42 * H / .74, bt = .2; let f = .2; for (; f < 1.35; f += .01) { const R = (W / 2 - .06) / Math.sin(f); if (R - (R - t) * Math.cos(f) >= D - .03) break; } const R = (W / 2 - .06) / Math.sin(f), zc = -D / 2 + R, arc = (r, a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const g = a + (b - a) * i / n; return [Math.sin(g) * r, zc - Math.cos(g) * r]; });
  sfSweep(q, arc(R - t / 2, -f * .93, f * .93, 30), t - .14, 0, .05, q.black, { e: 8, cap: .01 }); sfSweep(q, arc(R - t / 2, -f * .985, f * .985, 36), t - .02, .05, sh - .1, q.base, { e: 6, cap: .06 }); const n = 3, g = .008 / R; for (let i = 0; i < n; i++) sfSweep(q, arc(R - bt - (t - bt) / 2 + .01, -f * .95 + f * 1.9 / n * i + g + .05 / R, -f * .95 + f * 1.9 / n * (i + 1) - g - .05 / R, 14), t - bt - .02, sh - .16, sh, q.base, { e: 4.2, cap: .05 });
  sfSweep(q, arc(R - bt / 2, -f * .93, f * .93, 40), bt, sh - .2, s => sh + (H - sh) * Math.pow(Math.sin(Math.PI * (.06 + .88 * s)), .35), q.base, { e: 3, cap: .1 }); sfPil(q, [[.42, -W * .27, sh + .21, -D * .1, '#c9a184', .5], [.4, W * .2, sh + .2, -D * .2, '', -.3]]);
}
function sfWood(q, one) { // 나무 틀 소파
  sfq(q); const { W, D } = q, k = q.H / .8, wd = q.wd, n = one ? 1 : sfN(W - .1, .66), p = (W - .1) / n, sh = .44 * k; [-1, 1].forEach(a => { const x = a * (W / 2 - .025); q.tube([[x, .01, D / 2 - .06], [x, .59 * k, D / 2 - .09]], .017, wd); q.tube([[x, .01, -D / 2 + .05], [x, .62 * k, -D / 2 + .14]], .017, wd); q.boxAt(.055, .026, D - .1, x, .6 * k, .015, wd, .012); q.boxAt(.026, .05, D - .16, x, .27 * k, 0, wd, .006); });
  q.boxAt(W - .06, .05, .026, 0, .27 * k, D / 2 - .1, wd, .006); q.boxAt(W - .06, .05, .026, 0, .27 * k, -D / 2 + .12, wd, .006); q.boxAt(W - .06, .014, D - .2, 0, .295 * k, 0, wd, .004); [.5, .7].forEach(y => q.tube([[-W / 2 + .03, y * k, -D / 2 + .1 - (y - .5) * .1], [W / 2 - .03, y * k, -D / 2 + .1 - (y - .5) * .1]], .013, wd));
  for (let i = 0; i < n; i++) { const x = -W / 2 + .05 + p * (i + .5); q.soft(p - .006, .14 * k, D - .12, x, sh - .07 * k, .03, q.base, .05, .016); q.soft(p - .012, .4 * k, .15, x, sh + .17 * k, -D / 2 + .2, q.base, .06, .03).rotation.x = -.2; } if (!one) sfPil(q, [[.42, -W / 2 + .32, sh + .23, -D * .06, '#c9a184', .25]]);
}
Object.assign(BETTER3, {
  sfLow4: q => sfLow(q), sfLow3: q => sfLow(q), sfSlide: q => sfLow(q, { sl: 1 }), sfSlim: q => sfWood(q), sfW1: q => sfWood(q, 1), sfCurve: sfArc, sfB2: q => sfRound(q), sfB1: q => sfRound(q, 1), sfLe4: sfLeather, sfLe3: sfLeather, sfTuft, sfCh: q => sfChaise(q), sfLeC: q => sfChaise(q, 1),
  sfRe4: q => sfRec(q, 4), sfReC: q => sfRec(q, 2, 1), sofaR: q => sfRec(q, 3), recliner: q => sfRec(q, 1), sfMod: sfMods, sfM1: q => { sfq(q); sfModule(q, [[0, 0, q.W, q.D, 1]]); }, sfMC: q => { sfq(q); sfModule(q, [[0, 0, q.W, q.D, 1, 0, 1]]); }, sfM0: q => { sfq(q); sfModule(q, [[0, 0, q.W, q.D]]); },
  sfSt: q => { sfq(q); const k = q.H / .42; sfPlinth(q, q.W, q.D); q.soft(q.W - .01, .2 * k, q.D - .01, 0, .05 + .1 * k, 0, q.dark, .045, .004); q.soft(q.W, .19 * k, q.D, 0, q.H - .1 * k, 0, q.base, .075, .028); }
});
/* 선 그림 */
const sfIc = (n, arm, back) => q => { const a = Math.min(arm, q.w * .16), w = (q.w - 2 * a) / n; let o = q.R(0, 0, q.w, q.d, q.dk, 70, 1.4); for (let i = 0; i < n; i++) o += q.R(a + w * i + 6, back, w - 12, q.d - back - 14, q.color, 46) + q.R(a + w * i + 14, 26, w - 28, back - 10, q.lt, 46, .8); return o; };
const sfIcC = q => { const t = Math.min(1020, q.d * .62), c = Math.min(1050, q.w * .36); return `<path d="M0 0H${q.w}V${q.d}H${q.w - c}V${t}H0Z" fill="${q.dk}" ${q.L} stroke-width="1.4"/>` + q.R(230, 230, (q.w - c - 230) / 2 - 6, t - 245, q.color, 46) + q.R(230 + (q.w - c - 230) / 2, 230, (q.w - c - 230) / 2 - 6, t - 245, q.color, 46) + q.R(q.w - c + 8, 230, c - 20, q.d - 245, q.color, 46); };
Object.assign(ICON2, {
  sfLow4: sfIc(3, 240, 260), sfLow3: sfIc(2, 240, 260), sfSlide: sfIc(3, 240, 330), sfSlim: sfIc(3, 50, 210), sfW1: sfIc(1, 50, 210), sfB2: sfIc(2, 190, 200), sfB1: q => q.R(0, 0, q.w, q.d, q.dk, q.m * .48, 1.4) + q.R(q.w * .17, q.d * .2, q.w * .66, q.d * .74, q.color, q.m * .3), sfLe4: sfIc(4, 190, 260), sfLe3: sfIc(3, 190, 260), sfTuft: sfIc(6, 20, 190), sfRe4: sfIc(4, 200, 330), sfReC: sfIc(2, 200, 330), sfCh: sfIcC, sfLeC: sfIcC,
  sfCurve: q => `<path d="M0 ${q.d * .52}Q${q.w / 2} ${-q.d * .5} ${q.w} ${q.d * .52}L${q.w * .84} ${q.d}Q${q.w / 2} ${q.d * .42} ${q.w * .16} ${q.d}Z" fill="${q.color}" ${q.L} stroke-width="1.4" stroke-linejoin="round"/>`,
  sfMod: q => { const n = sfN(q.w, 950), p = q.w / n, m = sfN(q.d, 950), r = q.d / m; let o = ''; for (let i = 0; i < n; i++) o += q.R(p * i, 0, p, r, q.dk, 60, 1.3) + q.R(p * i + 20, 230, p - (i === n - 1 ? 250 : 40), r - 250, q.color, 50); for (let j = 1; j < m; j++) o += q.R(q.w - p, r * j, p, r, q.dk, 60, 1.3) + q.R(q.w - p + 20, r * j + 20, p - 250, r - 40, q.color, 50); return o; },
  sfM1: q => q.R(0, 0, q.w, q.d, q.dk, 70, 1.4) + q.R(20, 230, q.w - 40, q.d - 250, q.color, 50), sfMC: q => q.R(0, 0, q.w, q.d, q.dk, 70, 1.4) + q.R(20, 230, q.w - 250, q.d - 250, q.color, 50), sfM0: q => q.R(0, 0, q.w, q.d, q.color, 90, 1.4), sfSt: q => q.R(0, 0, q.w, q.d, q.color, 90, 1.4)
});

/* ---- ④⑤ 움직이기와 상세 화면 ---- */
const openWord = it => (OPENW[it.kind] || ['문 열기', '문 닫기'])[it.open ? 1 : 0], canOpen = it => !!OPENW[it.kind] || !!cbDoor(it);
function sfEdit(H, it) {
  const m = sfMat(it), w = OPENW[it.kind], d = H(`<h4>소재</h4><div class="seg full" data-m>${Object.entries(SF_MT).map(([k, n]) => `<button data-v="${k}" class="${k === m ? 'on' : ''}">${n}</button>`).join('')}</div>${w ? `<button class="btn" data-o style="width:100%;margin-top:8px">${openWord(it)}</button>` : ''}`);
  d.querySelectorAll('[data-m] button').forEach(b => b.onclick = () => edit(i => { if (b.dataset.v === SF[i.kind]) delete i.mt; else i.mt = b.dataset.v; })); const o = d.querySelector('[data-o]'); if (o) o.onclick = cbOpenToggle;
}
