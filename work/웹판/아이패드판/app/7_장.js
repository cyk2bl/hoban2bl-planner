/* ========== 7. 장: 붙박이장·시스템장 ==========
   특정 회사 제품을 베끼지 않은 일반 모양이다. 회사·제품 이름은 쓰지 않는다.
   칸을 이어 붙여 폭이 정해지고, 칸마다 안쪽 구성을 고른다. mods = 'L800,D800,S400' (왼쪽부터, mm)
   폭을 바꾸면 칸 폭도 같은 비율로 바뀌고, 너무 넓거나 좁아지면 칸 수가 저절로 바뀐다. */
const CB_M = { L: ['긴 옷', 800], H: ['2단 걸이', 800], D: ['옷+서랍', 800], P: ['바지걸이', 600], S: ['선반', 400], B: ['이불', 800], V: ['화장대', 800], O: ['열린 선반', 400], A: ['의류관리기', 600] };
const CB = { cwPlain: ['h', 'plain'], cwLine: ['h', 'line'], cwFrame: ['h', 'frame'], cwRib: ['h', 'rib'], cwGlass: ['h', 'glass'], cwVanity: ['h', 'plain'], cwOpen: ['h', 'line'], cwCare: ['h', 'plain'], csPlain: ['s', 'plain'], csMirror: ['s', 'mirror'], csGlass: ['s', 'glass'], csTwo: ['s', 'two'], cdPole: ['o', 'pole'], cdPanel: ['o', 'panel'], cdLight: ['o', 'light'] };
const CB_OK = { h: 'LHDPSBVOA', s: 'LHDPSB', o: 'LHDPSBVA' }, CB_NODOOR = 'VOA', CB_SPECIAL = ['cwCorner', 'cdCorner', 'cdIsland', 'cdVanity', 'cdCase', 'cdShoe', 'cdMirror'];
const CB_LOOK = { h: [['cwPlain', '민무늬'], ['cwLine', '홈 손잡이'], ['cwFrame', '액자 문'], ['cwRib', '세로 골'], ['cwGlass', '유리문']], s: [['csPlain', '민무늬'], ['csMirror', '거울'], ['csGlass', '유리'], ['csTwo', '두 색']], o: [['cdPole', '기둥형'], ['cdPanel', '판넬형'], ['cdLight', '조명형']] };
const CB_SW = ['#f4f2ec', '#e9e2d5', '#d8cfc1', '#c3b8a9', '#a9a8a2', '#cbab82', '#a07a55', '#6d4d38', '#a3ab98', '#4b4d50'];
/* 갈래 단추: 가전은 회사, 장은 종류 */
const SUBS = { appl: [['', '모든 회사'], ['LG', 'LG'], ['삼성', '삼성'], ['etc', '그 밖']], ward: [['', '전체'], ['h', '여닫이'], ['s', '슬라이딩'], ['solo', '옷장']], sys: [['', '전체'], ['rod', '옷걸이장'], ['v', '서랍·화장대'], ['m', '진열·거울']], storage: [['', '전체'], ['dr', '서랍장'], ['cab', '장·선반'], ['home', '현관·생활']], light: [['', '전체'], ['c', '천장'], ['p', '매다는 등'], ['s', '스탠드'], ['w', '벽·간접'], ['m', '무드등']] };
const CHIPS = ['recent', 'all', 'living', 'bed', 'kitchen', 'chair', 'door', 'study', 'ward', 'sys', 'storage', 'appl', 'etc', 'plant', 'light', 'deco', 'mine'];
CATS.ward = '붙박이장'; CATS.sys = '시스템장';
{
  const N = (kind, name, mods, w, d, h, color, sub, kw) => ({ kind, cat: /^cw|^cs/.test(kind) ? 'ward' : 'sys', name, w, d, h, color, sub, kw, ...(mods ? { mods } : {}) });
  const add = [
    N('cwPlain', '민무늬 붙박이장', 'L800,D800,S800', 2400, 610, 2250, '#f4f2ec', 'h', '장롱 여닫이 푸시 무광 옷장'),
    N('cwLine', '홈 손잡이 붙박이장', 'L800,H800,D800', 2400, 610, 2250, '#d8cfc1', 'h', '장롱 여닫이 라인 옷장'),
    N('cwFrame', '액자 문 붙박이장', 'L800,D800,B800', 2400, 610, 2250, '#e9e2d5', 'h', '장롱 여닫이 프레임 몰딩 클래식 옷장'),
    N('cwRib', '세로 골 붙박이장', 'H800,D800', 1600, 610, 2250, '#cbab82', 'h', '장롱 여닫이 템바보드 루버 옷장'),
    N('cwGlass', '유리문 붙박이장', 'H800,D800,S400', 2000, 610, 2250, '#a07a55', 'h', '장롱 여닫이 조명 옷장'),
    N('cwVanity', '화장대 넣은 붙박이장', 'L800,V800,D800', 2400, 610, 2250, '#e9e2d5', 'h', '장롱 여닫이 파우더 거울'),
    N('cwOpen', '열린 선반 붙박이장', 'H800,O400,D800', 2000, 610, 2250, '#c3b8a9', 'h', '장롱 여닫이 오픈장'),
    N('cwCare', '의류관리기 자리 붙박이장', 'L800,A600,D800', 2200, 610, 2250, '#f4f2ec', 'h', '장롱 여닫이 스타일러 에어드레서'),
    N('cwCorner', 'ㄱ자 모서리 붙박이장', '', 1000, 1000, 2250, '#f4f2ec', 'h', '장롱 코너장 구석'),
    N('csPlain', '슬라이딩 붙박이장', 'L900,D900,S600', 2400, 660, 2250, '#e9e2d5', 's', '장롱 미닫이'),
    N('csMirror', '거울 슬라이딩 붙박이장', 'L900,D900,S600', 2400, 660, 2250, '#c3b8a9', 's', '장롱 미닫이 전신거울'),
    N('csGlass', '유리 슬라이딩 붙박이장', 'H900,D900,S600', 2400, 660, 2250, '#6d4d38', 's', '장롱 미닫이 조명'),
    N('csTwo', '두 색 슬라이딩 붙박이장', 'L900,B900,D900', 2700, 660, 2250, '#f4f2ec', 's', '장롱 미닫이 투톤'),
    N('cdPole', '기둥형 시스템장', 'H800,D800,S400', 2000, 450, 2200, '#cbab82', 'rod', '드레스룸 행거 폴 옷방'),
    N('cdPanel', '판넬형 시스템장', 'L800,D800,S400', 2000, 500, 2200, '#e9e2d5', 'rod', '드레스룸 행거 옷방'),
    N('cdLight', '조명 시스템장', 'H800,V800,D800', 2400, 500, 2250, '#a07a55', 'rod', '드레스룸 행거 옷방 LED 고급'),
    N('cdCorner', 'ㄱ자 모서리 시스템장', '', 950, 950, 2200, '#cbab82', 'rod', '드레스룸 코너 행거 옷방 구석'),
    N('cdIsland', '가운데 서랍장 (유리 상판)', '', 1200, 600, 900, '#e9e2d5', 'v', '드레스룸 아일랜드 시계 액세서리'),
    N('cdVanity', '드레스룸 화장대', '', 1000, 500, 2200, '#e9e2d5', 'v', '드레스룸 파우더 거울 조명'),
    N('cdCase', '가방·소품 유리 진열장', '', 800, 400, 2200, '#a07a55', 'm', '드레스룸 쇼케이스 조명'),
    N('cdShoe', '신발·가방 선반장', '', 800, 350, 2200, '#e9e2d5', 'm', '드레스룸 신발장 진열'),
    N('cdMirror', '전신거울 수납장', '', 500, 350, 2100, '#e9e2d5', 'm', '드레스룸 거울장')
  ];
  const tag = { builtin: ['ward', 'h'], wardS: ['ward', 'solo', 'bed'], ward3: ['ward', 'solo', 'bed'], ward4: ['ward', 'solo', 'bed'], syshanger: ['sys', 'rod'], hanger: ['sys', 'rod', 'storage'] }, old = Object.keys(tag).map(k => KIND[k]);
  old.forEach(c => { const t = tag[c.kind]; c.cat = t[0]; c.sub = t[1]; if (t[2]) c.cat2 = t[2]; else delete c.cat2; CATALOG.splice(CATALOG.indexOf(c), 1); });
  add.forEach(c => { KIND[c.kind] = c; }); CATALOG.push(...add, ...old);
  Object.entries({ dr: ['drawer', 'chest5'], cab: ['cabinet', 'rack', 'glassc', 'bookf'], home: ['shoe', 'hallst', 'dryrack', 'hamper', 'toybox', 'hanger'], v: ['vanity', 'dressing'], m: ['mirror'] }).forEach(([s, L]) => L.forEach(k => { const c = KIND[k]; if (!c) return; if (s === 'v' || s === 'm') { c.cat2 = 'sys'; c.sub = s; } else if (k === 'hanger') c.sub2 = s; else c.sub = s; }));
  add.forEach(c => { CLEAR[c.kind] = { b: c.sub === 's' ? 500 : 600 }; }); CLEAR.cdIsland = { b: 600, t: 600 }; SURF6.add('cdIsland');
}
const subOk = (c, cat, s) => !s || (cat === 'appl' && s !== 'mtv' && s !== 'air' ? (s === 'etc' ? c.brand !== 'LG' && c.brand !== '삼성' : c.brand === s) : c.sub === s || c.sub2 === s);

/* ---- 칸 계산 ---- */
function modsOf(it) { // 지금 폭에 맞춘 칸들 [{t, w(mm)}]
  const ok = CB_OK[CB[it.kind][0]], read = s => String(s || '').split(',').map(v => /^([A-Z])(\d{3,4})$/.exec(v)).filter(m => m && ok.includes(m[1])).map(m => ({ t: m[1], w: clamp(+m[2], 240, 1200) })).slice(0, 14);
  let L = read(it.mods); if (!L.length) L = read(KIND[it.kind].mods); const k = () => it.w / L.reduce((a, m) => a + m.w, 0), at = f => L.indexOf(L.reduce((a, m) => f(m.w, a.w) ? m : a));
  while (L.length < 14 && L[at((a, b) => a > b)].w * k() > 1105) { const i = at((a, b) => a > b), m = L[i]; L.splice(i, 1, { t: m.t, w: m.w / 2 }, { t: m.t, w: m.w / 2 }); }
  while (L.length > 1 && L[at((a, b) => a < b)].w * k() < 240) L.splice(at((a, b) => a < b), 1);
  const s = k(); L.forEach(m => m.w *= s); return L;
}
const modStr = L => L.map(m => m.t + Math.round(m.w)).join();
function cbGap(it) { // 왼쪽·오른쪽 벽(가구)까지 남은 거리. 벽에 살짝 겹쳤으면 음수
  if (!square(it)) return null; const q = {}, k = Math.min(300, it.w * .3), e = Math.min(60, it.d * .2), hz = Math.round(it.rot / 90) % 2 === 0, bb = bbox(it), ix = hz ? k : e, iy = hz ? e : k; gapGuides({ x1: bb.x1 + ix, x2: bb.x2 - ix, y1: bb.y1 + iy, y2: bb.y2 - iy }, [it.id]).forEach(g => q[g.k] = g.g - k); const [a, b] = [['L', 'R'], ['T', 'B'], ['R', 'L'], ['B', 'T']][((Math.round(it.rot / 90) % 4) + 4) % 4]; return { l: q[a] == null ? 1e9 : q[a], r: q[b] == null ? 1e9 : q[b] };
}
function cbShift(it, mm) { const a = it.rot * Math.PI / 180; it.x += Math.cos(a) * mm; it.y += Math.sin(a) * mm; }
function cbSet(it, L) { // 칸을 바꾼 뒤 폭 맞추기. 벽에 붙은 쪽은 그대로 둔다
  const w = Math.round(L.reduce((a, m) => a + m.w, 0)), dw = w - it.w, g = cbGap(it); it.mods = modStr(L); if (!dw) return; it.w = w; if (g && g.l < 25 && g.r >= 25) cbShift(it, dw / 2); else if (g && g.r < 25 && g.l >= 25) cbShift(it, -dw / 2);
}
function cbFill() { // 양옆 벽 사이를 꽉 채우기
  const it = one(); if (!it || it.lock) return toast('잠근 가구예요. 자물쇠를 풀면 바꿀 수 있어요'); const g = cbGap(it); if (!g || g.l > 6000 || g.r > 6000) return toast('양옆에 벽이 있는 자리에 놓고 눌러 주세요', 2600); let e = Math.round(g.l + g.r); if (Math.abs(g.l) < 2 && Math.abs(g.r) < 2) return toast('이미 꽉 찼어요'); if (it.w + e < 300) return toast('자리가 너무 좁아요');
  if (it.w + e > 9000) return toast('너무 넓어요. 벽 쪽으로 붙인 다음 눌러 주세요', 2600);
  edit(i => { const L = modsOf(i), n0 = e; while (e >= 800) { L.push({ t: 'H', w: 800 }); e -= 800; } if (e >= 400) { L.push({ t: 'S', w: e }); e = 0; } const s = L.reduce((a, m) => a + m.w, 0), k = (i.w + n0) / s; L.forEach(m => m.w *= k); i.mods = modStr(L); i.w = Math.round(i.w + n0); cbShift(i, (g.r - g.l) / 2); }); toast(`가로 ${fmt(one().w)}${S.unit}로 벽 사이를 채웠어요`, 3000, ['되돌리기', undo]);
}
const cbDoor = it => CB[it.kind] && (CB[it.kind][0] === 's' || CB[it.kind][0] === 'h' && modsOf(it).some(m => !CB_NODOOR.includes(m.t)));
function cbOpenToggle() { let on = false; edit(i => { if (!canOpen(i)) return; if (i.open) delete i.open; else { i.open = 1; on = true; } }); if (on && S.vm === '2d' && selItems().some(cbDoor)) toast('3D에서 보면 안쪽이 잘 보여요', 1800); }

/* ---- 3D 모양 ---- */
const cbWoody = c => { const h = hsl3(c); return h.h > .04 && h.h < .13 && h.s > .2 && h.l > .14 && h.l < .76; }, cbFace = (q, c) => cbWoody(c || q.color) ? q.wood(c || q.color) : matPaint(c || q.color, .5);
const CB_CLO = ['#e9e4da', '#c9bfae', '#8d9aa6', '#5c6874', '#b99a7c', '#a8b0a0', '#dcd3c4', '#454d55', '#c58f74'], pick3 = (r, L) => L[Math.min(L.length - 1, r() * L.length | 0)];
function wear3(q, x0, x1, top, z, dp, len, r) { let x = x0 + .045; const hook = q.metal('#9aa0a5'); while (x < x1 - .03) { const h = len * (.74 + r() * .26), w = Math.min(.5, dp - .03) * (.84 + r() * .14); q.soft(.03, h, w, x, top - .07 - h / 2, z, q.fab(pick3(r, CB_CLO)), .012, 0); q.boxAt(.006, .06, .012, x, top - .04, z, hook, .001); x += .05 + r() * .03; if (r() < .09) x += .08; } }
const lite3 = (q, w, h, d, x, y, z, m, r) => q.put(softGeo(w, h, d, r, 0, 2), x, y, z, m); // 작은 소품용 가벼운 둥근 상자
function fold3(q, x, y, z, w, d, n, r) { for (let i = 0; i < n; i++) lite3(q, w, .045, d, x + (r() - .5) * .012, y + .024 + i * .046, z, q.fab(pick3(r, CB_CLO)), .018); }
function bag3(q, x, y, z, r) { const m = q.leather(pick3(r, ['#8a5f45', '#33373c', '#c9b79d', '#a3604a', '#7b8577'])), w = .22 + r() * .07; lite3(q, w, .18, .11, x, y + .09, z, m, .03); q.tube([[x - .06, y + .17, z], [x - .045, y + .26, z], [x + .045, y + .26, z], [x + .06, y + .17, z]], .005, m); }
function bin3(q, x, y, z, w, h, d) { q.boxAt(w, h, d, x, y + h / 2, z, q.fab('#cdbfa9'), .012); q.boxAt(Math.min(.09, w * .3), .018, .006, x, y + h * .62, z + d / 2 + .002, q.leather('#8a6a4f'), .002); }
function shoes3(q, x, y, z, r) { const m = q.leather(pick3(r, ['#33373c', '#f0ece4', '#8a5f45', '#b9a58c', '#7d8a94'])); [-1, 1].forEach(s => { lite3(q, .082, .055, .25, x + s * .05, y + .03, z, m, .025); lite3(q, .075, .05, .12, x + s * .05, y + .07, z - .055, m, .022); }); }
function cbFill3(q, t, x0, x1, z0, z1, y0, y1, k) { // 칸 안쪽. cut = 평면에서 위를 자르고 본 모습
  const w = x1 - x0, cx = (x0 + x1) / 2, dp = z1 - z0, cz = (z0 + z1) / 2, r = k.r, cut = k.cut, rodM = q.metal('#8f9498');
  const sh = y => { q.boxAt(w, .02, dp - .008, cx, y, cz, k.sh, .002); if (k.led) q.boxAt(w - .05, .005, .01, cx, y - .013, z1 - .035, q.glow('#ffe6bf', 1.7), .001); }, rod = y => q.tube([[x0, y, cz], [x1, y, cz]], .012, rodM);
  const drw = (ya, yb, n) => { const h = (yb - ya) / n; q.boxAt(w, yb - ya, dp - .03, cx, (ya + yb) / 2, cz - .015, k.sh, .002); for (let i = 0; i < n; i++) { q.boxAt(w - .006, h - .008, .018, cx, ya + h * (i + .5), z1 - .014, k.fr, .003); q.boxAt(Math.min(.2, w * .34), .01, .01, cx, ya + h * (i + 1) - .03, z1 - .002, rodM, .002); } };
  const stuff = (y, room, a) => { const n = Math.max(1, Math.round(w / .36)), p = w / n; for (let i = 0; i < n; i++) { const x = x0 + p * (i + .5), v = r(); if (a === 'bin' || v < .2) bin3(q, x, y, cz, Math.min(.34, p - .03), Math.min(.24, room - .05), dp * .74); else if (v < .82 || room < .3) fold3(q, x, y, cz, Math.min(.31, p - .04), Math.min(.36, dp - .08), Math.max(2, Math.min(5, Math.floor((room - .05) / .047)) - (r() * 2 | 0)), r); else bag3(q, x, y, cz, r); } };
  const top = y1 - .34, hang = (len, skip) => { if (!cut) { sh(top); stuff(top + .01, y1 - top - .02, 'bin'); } rod(top - .06); wear3(q, x0, x1, top - .06, cz, dp, len, r); };
  if (t === 'L') { hang(Math.min(1.35, top - .06 - y0 - .3)); if (!cut) { bag3(q, x0 + w * .28, y0, cz, r); if (w > .6) bin3(q, x1 - w * .26, y0, cz, .32, .2, dp * .7); } }
  else if (t === 'H') { const ym = y0 + (y1 - y0) * .49; rod(y1 - .07); wear3(q, x0, x1, y1 - .07, cz, dp, Math.min(.86, y1 - ym - .2), r); if (!cut) { sh(ym); rod(ym - .07); wear3(q, x0, x1, ym - .07, cz, dp, ym - y0 - .2, r); } }
  else if (t === 'D') { hang(Math.min(.95, top - .06 - y0 - .78)); if (!cut) drw(y0, y0 + .66, 3); }
  else if (t === 'P') { [top, top - .36].forEach((y, i) => { if (cut && !i) return; sh(y); stuff(y + .01, cut ? .3 : .33); }); if (!cut) { const y = y0 + 1.12; rod(y); wear3(q, x0, x1, y, cz, dp * .8, .56, r); drw(y0, y0 + .4, 2); } }
  else if (t === 'S' || t === 'O') { const n = Math.max(2, Math.round((y1 - y0) / (t === 'O' ? .4 : .34))), st = (y1 - y0) / n; for (let i = 0; i < n; i++) { const y = y0 + st * i; if (cut && i < n - 1) continue; if (i) sh(y); if (t === 'O' && !cut) { const v = r(); if (v < .45) books3(q, x0 + .015, x0 + w * .75, y + .01, cz, dp * .6, st - .05, r); else if (v < .75) { q.loft([[0, .04, .04], [.07, .075, .075], [.15, .05, .05], [.19, .03, .03]], cx, y + .01, cz, q.paint(pick3(r, ['#e8e4dc', '#b98d6a', '#8d9a7b']))); } else bag3(q, cx, y + .01, cz, r); } else stuff(y + (i ? .01 : 0), st - .02); } }
  else if (t === 'B') { const n = 3, st = (y1 - y0) / n; for (let i = 0; i < n; i++) { const y = y0 + st * i; if (cut && i < n - 1) continue; if (i) sh(y); for (let j = 0; j < 3; j++) q.soft(w * (.86 - j * .04), .15, dp * .82, cx, y + .09 + j * .15, cz, q.fab(['#f4f1ea', '#d9cdbb', '#b9c3c9'][(i + j) % 3]), .06, .02); } }
  else if (t === 'V') { // 화장대
    q.boxAt(w, .032, dp - .01, cx, .76, cz, k.sh, .004); q.boxAt(w, .11, dp - .05, cx, .69, cz - .02, k.sh, .002); q.boxAt(w - .008, .1, .016, cx, .69, z1 - .034, k.fr, .003); q.boxAt(w - .1, .92, .012, cx, 1.3, z0 + .02, q.mirror(), .002);
    [-1, 1].forEach(s => q.boxAt(.014, .92, .014, cx + s * (w / 2 - .035), 1.3, z0 + .026, q.glow('#ffe6bf', 1.9), .002)); [[.026, .11, '#d9b98a'], [.018, .15, '#e9e4da'], [.022, .08, '#a9b3a0'], [.03, .05, '#c58f74']].forEach(([a, h, c], i) => q.cyl(a, h, cx + w * (.18 + i * .07), .776 + h / 2, z0 + .13 + (i % 2) * .05, q.paint(c)));
    q.soft(.36, .09, .3, cx, .43, z1 - .13, q.fab('#d9cdbb'), .035, .012); q.cyl(.022, .38, cx, .2, z1 - .13, q.metal('#b9a27e')); q.cyl(.14, .012, cx, .01, z1 - .13, q.metal('#b9a27e')); if (!cut) { q.boxAt(w, y1 - 1.84, dp - .02, cx, (y1 + 1.84) / 2, cz - .01, k.fr, .003); if (w > .55) q.boxAt(.004, y1 - 1.86, .003, cx, (y1 + 1.84) / 2, z1 - .019, q.black); }
  } else if (t === 'A') { const mw = Math.min(w - .01, .62), h = Math.min(1.86, y1 - .1); if (w - mw > .04) q.boxAt(w, y1 - y0, .02, cx, (y0 + y1) / 2, z1 - .05, k.fr, .002); q.boxAt(mw, h, dp - .01, cx, .02 + h / 2, cz, matPaint('#41464c', .3), .01); q.boxAt(mw - .012, h - .02, .01, cx, .02 + h / 2, z1 - .002, matPaint('#23272c', .08), .003); q.boxAt(.1, .012, .003, cx, h * .8, z1 + .004, q.glow('#dff1ff', 1.2), .001); if (!cut) q.boxAt(w, y1 - h - .04, dp - .02, cx, (y1 + h + .04) / 2, cz - .01, k.fr, .003); }
}
function cbLeaf(q, look, xh, s, w, y0, y1, z, ang, alt) { // 문 한 짝. xh=경첩 자리, s=문이 뻗는 쪽
  const o = new q.T.Group(), k = kit3(q.T, o, q.it), h = y1 - y0, cy = h / 2, cx = s * w / 2, face = cbFace(q), th = .019, gap = .004, me = k.metal('#8b8378');
  const slab = (m, ww, dx) => k.boxAt((ww || w) - gap, h - gap, th, cx + (dx || 0), cy, th / 2, m || face, .003);
  if (look === 'line') { slab(face, w - .022, -s * .011); k.boxAt(.014, h - gap, .01, s * (w - .011), cy, .006, k.metal('#a49a8b'), .002); }
  else if (look === 'frame') { slab(); const b = .07; [[w - gap, b, 0, h - b / 2 - .002], [w - gap, b, 0, b / 2 + .002]].forEach(([a, c, x, y]) => k.boxAt(a, c, .012, cx + x, y, th + .004, face, .003)); [-1, 1].forEach(e => k.boxAt(b, h - 2 * b, .012, cx + e * (w / 2 - b / 2 - .002), cy, th + .004, face, .003)); k.ball(.013, s * (w - .036), 1.0 - y0, th + .024, k.metal('#b79d74')); }
  else if (look === 'rib') { slab(); const n = Math.max(6, Math.round(w / .026)), p = (w - gap) / n; for (let i = 0; i < n; i++) k.put(new q.T.BoxGeometry(p * .56, h - .008, .009), cx - (w - gap) / 2 + p * (i + .5), cy, th + .004, face); }
  else if (look === 'glass') { const b = .03, m = k.metal('#6e6256'); [h - b / 2 - .002, b / 2 + .002].forEach(y => k.boxAt(w - gap, b, th, cx, y, th / 2, m, .002)); [-1, 1].forEach(e => k.boxAt(b, h - 2 * b, th, cx + e * (w / 2 - b / 2 - .002), cy, th / 2, m, .002)); k.boxAt(w - 2 * b, h - 2 * b, .004, cx, cy, .009, k.glass(), .001); k.boxAt(.01, .34, .014, s * (w - .016), 1.05 - y0, th + .008, me, .003); }
  else if (look === 'mirror') { slab(k.metal('#9c9286')); k.boxAt(w - .03, h - .03, .004, cx, cy, th + .002, k.mirror(), .001); }
  else if (look === 'two') slab(alt ? (cbWoody(q.color) ? k.paint('#ece6da') : k.wood('#a07a55')) : face);
  else slab();
  o.position.set(xh, y0, z); o.rotation.y = -s * ang; q.g.add(o);
}
const cbInner = (q, look) => ({ glass: cbWoody(q.color) ? q.wood(shade(q.color, .18)) : q.paint(shade(q.color, -.06)) }[look] || matPaint('#f3efe7', .55));
function cbBox3(q, x0, x1, z0, z1, f, H, m, cut) { // 앞이 트인 빈 칸
  const w = x1 - x0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, dp = z1 - z0, t = .018, h = H - f; [x0 + t / 2, x1 - t / 2].forEach(x => q.boxAt(t, h, dp, x, f + h / 2, cz, m, .002)); q.boxAt(w - .002, h, .008, cx, f + h / 2, z0 + .005, m, .001); q.boxAt(w - 2 * t, .018, dp, cx, f + .009, cz, m, .002); if (!cut) q.boxAt(w - .002, .018, dp, cx, H - .009, cz, m, .002);
}
const cbRng = q => rng3(Math.round(q.it.w) % 97 + 11);
function cbWard(q) { // 붙박이장 (여닫이·슬라이딩)
  const it = q.it, [fam, look] = CB[it.kind], sl = fam === 's', cut = !!it._cut, open = !!it.open, W = q.W, H = q.H, D = q.D, f = Math.min(.06, H * .04), face = cbFace(q), inn = cbInner(q, look), z0 = -D / 2, zf = D / 2 - (sl ? .072 : .024), L = modsOf(it), k = { sh: inn, fr: look === 'glass' ? inn : face, led: look === 'glass', cut, r: cbRng(q) };
  q.boxAt(W - .002, f, D - .05, 0, f / 2, -.02, face, .002); let x = -W / 2;
  L.forEach((m, i) => {
    const w = m.w / 1000, x0 = x, x1 = x + w, nd = !sl && CB_NODOOR.includes(m.t), op = open || it._peek && (sl || i === L.length - 1), kk = nd ? { ...k, led: true, sh: m.t === 'O' ? cbFace(q) : inn, fr: face } : k; x = x1;
    if (cut || op || nd || look === 'glass') { const z1 = nd ? D / 2 - .004 : zf; cbBox3(q, x0, x1, z0, z1, f, H, nd ? face : inn, cut); cbFill3(q, m.t, x0 + .018, x1 - .018, z0 + .01, z1, f + .018, H - .018, kk); }
    else q.boxAt(w - .001, H - f, zf - z0, (x0 + x1) / 2, f + (H - f) / 2, (z0 + zf) / 2, face, .002);
    if (sl || nd) return; const n = w <= .56 ? 1 : 2, lw = w / n, e = op ? .022 : 0, a = op ? 1.46 : 0;
    if (n === 2) { cbLeaf(q, look, x0 + e, 1, lw - e / 2, f, H - .004, zf + .002, a); cbLeaf(q, look, x1 - e, -1, lw - e / 2, f, H - .004, zf + .002, a); } else if (i === L.length - 1 && i) cbLeaf(q, look, x1 - e, -1, lw - e / 2, f, H - .004, zf + .002, a); else cbLeaf(q, look, x0 + e, 1, lw - e / 2, f, H - .004, zf + .002, a);
  });
  [-1, 1].forEach(s => q.boxAt(.012, H, sl ? D : D - .024, s * (W / 2 - .006), H / 2, sl ? 0 : -.012, face, .002));
  if (sl) { const n = clamp(Math.round(W / .95), 2, 6), p = (W - .024) / n, me = q.metal('#a49a8b'); [f + .008, H - .014].forEach((y, i) => { if (!(cut && i)) q.boxAt(W - .024, i ? .028 : .014, .066, 0, y, D / 2 - .036, me, .002); });
    for (let i = 0; i < n; i++) { const back = i % 2 === 0, j = (open || it._peek) && back ? (i + 1 < n ? i + 1 : i - 1) : i, c = -W / 2 + .012 + p * (j + .5), lw = p + .03, xl = Math.max(-W / 2 + .013, Math.min(W / 2 - .013 - lw, c - lw / 2)); cbLeaf(q, look, xl, 1, lw, f + .016, H - .03, D / 2 - (back ? .066 : .032), 0, i % 2); if (look !== 'mirror' && look !== 'glass') q.boxAt(.012, H - f - .05, .022, xl + (i % 2 ? .008 : lw - .008), f + (H - f) / 2, D / 2 - (back ? .054 : .02), me, .002); } }
}
function cbSys(q) { // 시스템장 (문 없는 드레스룸 장)
  const it = q.it, look = CB[it.kind][1], cut = !!it._cut, W = q.W, H = q.H, D = q.D, face = cbFace(q), L = modsOf(it), pole = look === 'pole', z0 = -D / 2, f = pole ? .1 : .06, k = { sh: face, fr: face, led: look === 'light', cut, r: cbRng(q) }; let x = -W / 2;
  if (pole) { const m = q.metal('#4c5055'); let b = -W / 2; [0, ...L.map(v => v.w / 1000)].forEach(v => { b += v; const px = Math.max(-W / 2 + .016, Math.min(W / 2 - .016, b)); q.boxAt(.03, H, .03, px, H / 2, z0 + .02, m, .003); [.45, 1.2, 1.86].forEach(y => { if (!cut) q.boxAt(.012, .03, D - .06, px, y, .01, m, .002); }); q.boxAt(.05, .012, .05, px, .006, z0 + .025, m, .002); }); }
  else { const back = look === 'light' ? cbFace(q, cbWoody(q.color) ? shade(q.color, -.22) : shade(q.color, -.1)) : face; q.boxAt(W - .004, f, D - .04, 0, f / 2, -.015, face, .002); q.boxAt(W - .004, H - f, .01, 0, f + (H - f) / 2, z0 + .006, back, .001); if (!cut) q.boxAt(W, .022, D, 0, H - .011, 0, face, .003); let b = -W / 2; [0, ...L.map(v => v.w / 1000)].forEach(v => { b += v; const px = Math.max(-W / 2 + .011, Math.min(W / 2 - .011, b)); q.boxAt(.022, H - .002, D, px, H / 2, 0, face, .003); if (look === 'light') q.boxAt(.026, H - .1, .008, px, H / 2, z0 + .03, q.glow('#ffe6bf', 1.8), .001); }); }
  L.forEach(m => { const x0 = x, x1 = x + m.w / 1000; x = x1; if (!pole) q.boxAt(x1 - x0 - .02, .018, D - .02, (x0 + x1) / 2, f + .009, 0, face, .002); cbFill3(q, m.t, x0 + (pole ? .016 : .012), x1 - (pole ? .016 : .012), z0 + (pole ? .035 : .012), D / 2 - .004, f + .02, H - (pole ? .02 : .024), k); });
}
Object.keys(CB).forEach(k => { BETTER3[k] = CB[k][0] === 'o' ? cbSys : cbWard; });
Object.assign(BETTER3, {
  cwCorner: q => { // ㄱ자 모서리
    const { W, H, D } = q, a = Math.min(.61, W * .62, D * .62), f = .06, face = cbFace(q), inn = cbInner(q), cut = q.it._cut, r = cbRng(q), zf = -D / 2 + a, xf = -W / 2 + a;
    const arms = (h, y, m, e) => { q.boxAt(W - e, h, a - .024, 0, y, -D / 2 + (a - .024) / 2, m, .002); q.boxAt(a - .024, h, D - a + .02 - e, -W / 2 + (a - .024) / 2, y, D / 2 - (D - a + .02) / 2, m, .002); };
    if (!cut) arms(H - f, f + (H - f) / 2, face, 0); else { arms(.02, 1.88, inn, .02); [[W, .014, 0, -D / 2 + .007], [.014, D, -W / 2 + .007, 0], [.014, a, W / 2 - .007, -D / 2 + a / 2], [a, .014, -W / 2 + a / 2, D / 2 - .007]].forEach(([w, d, x, z]) => q.boxAt(w, H, d, x, H / 2, z, face, .002)); bin3(q, -W / 2 + .26, 1.89, -D / 2 + .26, .34, .24, .34); fold3(q, W / 2 - .24, 1.89, -D / 2 + .28, .3, .34, 4, r); fold3(q, -W / 2 + .28, 1.89, D / 2 - .24, .32, .3, 3, r); }
    q.boxAt(W - .01, f, a - .05, 0, f / 2, -D / 2 + (a - .05) / 2, face, .002); q.boxAt(a - .05, f, D - .01, -W / 2 + (a - .05) / 2, f / 2, 0, face, .002); q.boxAt(W - a - .004, H - f - .006, .019, (xf + W / 2) / 2, f + (H - f) / 2, zf - .01, face, .003); q.boxAt(.019, H - f - .006, D - a - .004, xf - .01, f + (H - f) / 2, (zf + D / 2) / 2, face, .003); q.boxAt(.012, H - f, .012, xf - .004, f + (H - f) / 2, zf - .004, q.metal('#a49a8b'), .002);
  },
  cdCorner: q => { const { W, H, D } = q, a = Math.min(.45, W * .55, D * .55), m = q.metal('#4c5055'), face = cbFace(q), cut = q.it._cut, r = cbRng(q);
    [[-W / 2 + .02, -D / 2 + .02], [W / 2 - .02, -D / 2 + .02], [-W / 2 + .02, D / 2 - .02]].forEach(([x, z]) => q.boxAt(.03, H, .03, x, H / 2, z, m, .003)); const sh = y => { q.boxAt(W, .02, a, 0, y, -D / 2 + a / 2, face, .002); q.boxAt(a, .02, D - a, -W / 2 + a / 2, y, -D / 2 + a + (D - a) / 2, face, .002); };
    [.12, .5, .9].forEach(y => { if (!cut) { sh(y); fold3(q, W / 2 - .22, y + .01, -D / 2 + a / 2, .3, a * .8, 4, r); bin3(q, -W / 2 + a / 2, y + .01, D / 2 - .22, a * .8, .24, .3); if (y > .4) bag3(q, -W / 2 + .3, y + .01, -D / 2 + .26, r); } }); if (!cut) { sh(1.86); bin3(q, W / 2 - .24, 1.87, -D / 2 + a / 2, .34, .22, a * .8); }
    q.tube([[-W / 2 + .05, 1.78, -D / 2 + a / 2], [W / 2 - .02, 1.78, -D / 2 + a / 2]], .012, q.metal('#8f9498')); wear3(q, -W / 2 + a, W / 2 - .02, 1.78, -D / 2 + a / 2, a, .72, r); if (cut) { q.boxAt(a, .02, D - a, -W / 2 + a / 2, 1.5, D / 2 - (D - a) / 2, face, .002); fold3(q, -W / 2 + a / 2, 1.51, D / 2 - .24, a * .75, .32, 4, r); } },
  cdIsland: q => { const { W, H, D } = q, face = cbFace(q), me = q.metal('#b79d74'), n = Math.max(1, Math.round(W / .6)), p = W / n; q.boxAt(W - .06, .06, D - .06, 0, .03, 0, q.black); q.boxAt(W - .036, H - .2, D - .036, 0, .06 + (H - .2) / 2, 0, face, .004); [-1, 1].forEach(s => { for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) { const h = (H - .2) / 3, x = -W / 2 + p * (i + .5); q.boxAt(p - .03, h - .008, .018, x, .06 + h * (j + .5), s * (D / 2 - .012), face, .003); q.boxAt(.14, .01, .014, x, .06 + h * (j + 1) - .045, s * (D / 2 + .003), me, .002); } });
    const y = H - .14; [-1, 1].forEach(s => { q.boxAt(W, .13, .02, 0, y + .065, s * (D / 2 - .01), face, .003); q.boxAt(.02, .13, D, s * (W / 2 - .01), y + .065, 0, face, .003); }); q.boxAt(W - .04, .012, D - .04, 0, y + .012, 0, q.fab('#cdbfae'), .002); const c = Math.max(3, Math.round(W / .2)), w = (W - .06) / c, r = cbRng(q); for (let i = 1; i < c; i++) q.boxAt(.008, .05, D - .05, -W / 2 + .03 + w * i, y + .04, 0, face, .002); q.boxAt(W - .05, .05, .008, 0, y + .04, 0, face, .002);
    for (let i = 0; i < c; i++) [-1, 1].forEach(s => { const x = -W / 2 + .03 + w * (i + .5), z = s * D * .24, v = r(); if (v < .4) { q.soft(.075, .04, .07, x, y + .04, z, q.fab('#efe9de'), .018, .004); const t = q.put(new q.T.TorusGeometry(.024, .006, 8, 20), x, y + .064, z, q.metal(v < .2 ? '#c9a86a' : '#aeb3b8')); t.rotation.x = Math.PI / 2; } else if (v < .7) q.soft(w * .55, .04, D * .2, x, y + .04, z, q.leather(pick3(r, ['#8a5f45', '#33373c', '#a3604a'])), .015, .003); else q.boxAt(w * .6, .025, D * .22, x, y + .03, z, q.fab(pick3(r, CB_CLO)), .008); }); q.boxAt(W, .01, D, 0, H - .005, 0, q.glass(), .002); [-1, 1].forEach(s => { q.boxAt(W, .012, .012, 0, H - .006, s * (D / 2 - .006), me, .002); q.boxAt(.012, .012, D, s * (W / 2 - .006), H - .006, 0, me, .002); }); },
  cdVanity: q => { const { W, H, D } = q, face = cbFace(q); [-1, 1].forEach(s => q.boxAt(.022, H, D, s * (W / 2 - .011), H / 2, 0, face, .003)); q.boxAt(W - .02, H, .01, 0, H / 2, -D / 2 + .006, face, .001); if (!q.it._cut) q.boxAt(W, .022, D, 0, H - .011, 0, face, .003); cbFill3(q, 'V', -W / 2 + .022, W / 2 - .022, -D / 2 + .012, D / 2 - .004, .02, H - .024, { sh: face, fr: face, cut: q.it._cut, r: cbRng(q), led: true }); },
  cdCase: q => { const { W, H, D } = q, face = cbFace(q), cut = q.it._cut, r = cbRng(q), m = q.metal('#6e6256'), z1 = D / 2 - .024; cbBox3(q, -W / 2, W / 2, -D / 2, z1, .06, H, face, cut); q.boxAt(W - .01, .06, D - .04, 0, .03, -.01, face, .002); const n = 6, st = (H - .1) / n; for (let i = cut ? n - 1 : 0; i < n; i++) { const y = .08 + st * i; if (i) { q.boxAt(W - .04, .01, D - .05, 0, y, -.012, cut ? face : q.glass(), .002); q.boxAt(W - .06, .006, .01, 0, y - .01, -D / 2 + .03, q.glow('#ffe6bf', 1.8), .001); } const c = Math.max(1, Math.round(W / .36)); for (let j = 0; j < c; j++) bag3(q, -W / 2 + W / c * (j + .5), y + .008, -.01, r); }
    const c = Math.max(1, Math.round(W / .5)), lw = W / c; for (let i = 0; i < c; i++) cbLeaf(q, 'glass', i % 2 ? -W / 2 + lw * (i + 1) : -W / 2 + lw * i, i % 2 ? -1 : 1, lw, .06, H - .004, z1 + .002, 0); [-1, 1].forEach(s => q.boxAt(.012, H, D - .024, s * (W / 2 - .006), H / 2, -.012, m, .002)); },
  cdShoe: q => { const { W, H, D } = q, face = cbFace(q), cut = q.it._cut, r = cbRng(q); [-1, 1].forEach(s => q.boxAt(.022, H, D, s * (W / 2 - .011), H / 2, 0, face, .003)); q.boxAt(W - .02, H, .01, 0, H / 2, -D / 2 + .006, face, .001); if (!cut) q.boxAt(W, .022, D, 0, H - .011, 0, face, .003); const n = Math.max(4, Math.round(H / .24)), st = (H - .05) / n, c = Math.max(1, Math.round(W / .25)); for (let i = cut ? n - 2 : 0; i < n - 1; i++) { const y = .05 + st * i; q.boxAt(W - .04, .018, D - .02, 0, y, 0, face, .002); q.boxAt(W - .06, .02, .008, 0, y + .02, D / 2 - .02, q.metal('#b9a27e'), .002); for (let j = 0; j < c; j++) shoes3(q, -W / 2 + .03 + (W - .06) / c * (j + .5), y + .01, 0, r); } if (!cut) { const y = .05 + st * (n - 1); q.boxAt(W - .04, .018, D - .02, 0, y, 0, face, .002); } },
  cdMirror: q => { const { W, H, D } = q, face = cbFace(q); q.boxAt(W, H - .04, D - .03, 0, .04 + (H - .04) / 2, -.012, face, .004); q.boxAt(W - .04, .04, D - .06, 0, .02, -.01, q.black); q.boxAt(W, H - .042, .02, 0, .042 + (H - .042) / 2, D / 2 - .014, q.metal('#a49a8b'), .003); q.boxAt(W - .024, H - .068, .005, 0, .042 + (H - .042) / 2, D / 2 - .002, q.mirror(), .001); if (q.it._cut) { q.boxAt(W - .06, .01, D - .09, 0, H + .002, -.015, face, .002); } }
});

/* ---- 선 그림 (실사를 껐을 때와 그림을 찍기 전) ---- */
let cbIt = null;
Object.keys(CB).forEach(k => { ICON2[k] = q => {
  const fam = CB[k][0], L = modsOf({ ...(cbIt && cbIt.kind === k ? cbIt : KIND[k]), kind: k, w: q.w }), dd = q.d - (fam === 'o' ? 0 : fam === 's' ? 80 : 45); let o = q.R(0, 0, q.w, q.d, q.color, 3, 1.4), x = 0;
  L.forEach(m => { const a = x + 26, b = x + m.w - 26, c = (a + b) / 2; x += m.w; if ('LHDP'.includes(m.t)) { o += q.ln(a, dd * .5, b, dd * .5, .9); for (let v = a + 40; v < b - 30; v += 85) o += q.ln(v, dd * .14, v + 26, dd * .86, .4); } else if (m.t === 'V') o += q.R(a, 20, b - a, dd * .66, q.lt, 6, .8) + q.C(c, q.d - 120, Math.min(130, (b - a) * .3), q.dk); else if (m.t === 'A') o += q.R(a, 20, b - a, dd - 30, '#5a6067', 14, .8); else { o += q.ln(a, dd * .12, b, dd * .12, .5); o += q.R(a + 20, dd * .24, (b - a) * .38, dd * .56, q.lt, 14, .7) + q.R(c + 10, dd * .24, (b - a) * .38, dd * .56, q.dk, 14, .7); } if (x < q.w - 5) o += q.ln(x, 0, x, q.d, .85); });
  if (fam === 'h') { o += q.ln(0, dd, q.w, dd, .9); } if (fam === 's') { o += q.ln(0, dd, q.w, dd, .9); const n = clamp(Math.round(q.w / 950), 2, 6); for (let i = 0; i < n; i++) o += q.R(q.w / n * i, dd + (i % 2 ? 42 : 8), q.w / n, 28, q.lt, 2, .7); } return o;
}; });
const cbEll = (q, a, f) => `<path d="M0 0H${q.w}V${a}H${a}V${q.d}H0Z" fill="${q.color}" ${q.L} stroke-width="1.4"/><path d="M0 0L${a} ${a}" ${q.L} stroke-opacity=".4"/>` + (f || '');
Object.assign(ICON2, { cwCorner: q => cbEll(q, Math.min(610, q.w * .62)), cdCorner: q => { const a = Math.min(450, q.w * .55); let o = q.ln(a, a / 2, q.w - 20, a / 2, .9); for (let v = a + 40; v < q.w - 40; v += 85) o += q.ln(v, a * .14, v + 24, a * .86, .4); return cbEll(q, a, o); }, cdIsland: q => { let o = q.R(0, 0, q.w, q.d, q.color, 8, 1.4) + q.R(40, 40, q.w - 80, q.d - 80, q.lt, 4, .8); const n = Math.max(3, Math.round(q.w / 200)); for (let i = 1; i < n; i++) o += q.ln(40 + (q.w - 80) / n * i, 40, 40 + (q.w - 80) / n * i, q.d - 40, .5); return o + q.ln(40, q.d / 2, q.w - 40, q.d / 2, .5); }, cdVanity: q => q.R(0, 0, q.w, q.d * .7, q.color, 6, 1.4) + q.R(60, 10, q.w - 120, 34, '#cfdde2', 3, .7) + q.C(q.w / 2, q.d - 130, 130, q.dk), cdCase: q => q.R(0, 0, q.w, q.d, q.color, 4, 1.4) + q.R(q.w * .1, q.d * .25, q.w * .34, q.d * .4, q.lt, 20, .7) + q.R(q.w * .56, q.d * .25, q.w * .34, q.d * .4, q.dk, 20, .7) + q.ln(0, q.d - 26, q.w, q.d - 26, .9), cdShoe: q => { let o = q.R(0, 0, q.w, q.d, q.color, 4, 1.4); const n = Math.max(1, Math.round(q.w / 250)); for (let i = 0; i < n; i++) [-1, 1].forEach(s => { o += q.R(q.w / n * (i + .5) + s * 50 - 36, q.d * .16, 72, q.d * .68, q.lt, 34, .7); }); return o; }, cdMirror: q => q.R(0, 0, q.w, q.d, q.color, 4, 1.4) + q.R(0, q.d - 34, q.w, 34, '#cfdde2', 2, .9) });

['cwCorner', 'cdCorner'].forEach(k => { // 꺾인 쪽이 목록 그림에서 보이게 좌우를 바꿔 둔다 (뒤쪽과 오른쪽 벽에 붙는다)
  const m = BETTER3[k], i = ICON2[k]; BETTER3[k] = q => { const g = new q.T.Group(); m(kit3(q.T, g, q.it)); g.scale.x = -1; q.g.add(g); }; ICON2[k] = q => `<g transform="translate(${q.w} 0) scale(-1 1)">${i(q)}</g>`;
});

/* ---- 상세: 앞에서 본 칸 그림과 단추 ---- */
let cbSel = 0, cbFor = '';
function cbFront(it, sel) {
  const L = modsOf(it), W = it.w, H = it.h, u = Math.max(W, H * 1.25), f = 60, ord = L.map((m, i) => i); if (it.flip) ord.reverse(); let x = 0, o = ''; const st = 'stroke="#8b7664" vector-effect="non-scaling-stroke"', ln = (a, b, c, d, w) => `<path d="M${a} ${b}L${c} ${d}" ${st} stroke-width="${w || 1}"/>`, bx = (a, b, c, d, c2, r) => `<rect x="${a}" y="${b}" width="${Math.max(1, c)}" height="${Math.max(1, d)}" rx="${r || 0}" fill="${c2}" ${st} stroke-width=".9"/>`;
  const wear = (a, b, y, h) => { let s = ln(a, y, b, y, 1.6), n = Math.max(3, Math.round((b - a) / 95)), p = (b - a) / n; for (let i = 0; i < n; i++) s += bx(a + p * i + p * .16, y + 45, p * .68, h * [1, .86, .94, .8][i % 4], ['#e9dfd0', '#cdbba4', '#dcd2c3', '#b9c0c0'][i % 4], 26); return s; }, dr = (a, b, y, h, n) => { let s = ''; for (let i = 0; i < n; i++) s += bx(a, y + h / n * i, b - a, h / n, '#fff'), s += ln((a + b) / 2 - 60, y + h / n * i + 45, (a + b) / 2 + 60, y + h / n * i + 45, 1.6); return s; }, fo = (a, b, y, n) => { let s = ''; for (let i = 0; i < n; i++) s += bx(a + (b - a) * .14, y - 52 * (i + 1), (b - a) * .72, 48, ['#e9dfd0', '#cdbba4', '#b9c0c0'][i % 3], 16); return s; };
  ord.forEach(i => {
    const m = L[i], a = x + 22, b = x + m.w - 22, y1 = H - f - 10; let g = `<rect x="${x}" y="0" width="${m.w}" height="${H - f}" fill="${i === sel ? '#fbe6db' : '#fffdf9'}" stroke="#6b5847" stroke-width="1.3" vector-effect="non-scaling-stroke"/>`;
    if ('LD'.includes(m.t)) g += ln(a, 340, b, 340) + bx(a + 30, 150, (b - a) * .42, 185, '#e3d6c4', 14) + wear(a, b, 410, m.t === 'L' ? H * .52 : H * .32) + (m.t === 'D' ? dr(a, b, y1 - 650, 650, 3) : ''); else if (m.t === 'H') g += wear(a, b, 100, H * .33) + ln(a, H * .5, b, H * .5) + wear(a, b, H * .5 + 80, H * .33); else if (m.t === 'P') g += ln(a, 340, b, 340) + fo(a, b, 335, 3) + ln(a, 700, b, 700) + fo(a, b, 695, 4) + wear(a, b, H - 1180, 500) + dr(a, b, y1 - 390, 390, 2);
    else if ('SO'.includes(m.t)) { const n = m.t === 'O' ? 5 : 6, s = (H - f) / n; for (let k = 1; k <= n; k++) { if (k < n) g += ln(a, s * k, b, s * k); g += m.t === 'O' ? (k % 2 ? `<circle cx="${(a + b) / 2}" cy="${s * k - 95}" r="85" fill="#b9c4ac" ${st}/>` : bx(a + 40, s * k - 250, 60, 245, '#b9785a') + bx(a + 105, s * k - 220, 50, 215, '#e3d6c4')) : fo(a, b, s * k - 4, 2 + k % 3); } } else if (m.t === 'B') { const s = (H - f) / 3; for (let k = 1; k <= 3; k++) { if (k < 3) g += ln(a, s * k, b, s * k); [0, 1, 2].forEach(j => g += bx(a + 40, s * k - 160 * (j + 1), b - a - 80, 150, ['#fff', '#e3d6c4', '#c9d0d2'][j], 60)); } }
    else if (m.t === 'V') g += bx(a, 0, b - a, 400, '#fff') + bx(a + 50, 460, b - a - 100, H - 1330, '#d9e6ea', 10) + bx(a, H - 790, b - a, 120, '#fff') + `<ellipse cx="${(a + b) / 2}" cy="${H - 400}" rx="170" ry="45" fill="#cdbba4" ${st}/>` + ln((a + b) / 2, H - 360, (a + b) / 2, H - f - 10, 2.4); else if (m.t === 'A') g += bx(a, 0, b - a, H - 1960, '#fff') + bx(a, H - 1920, b - a, 1850, '#575e66', 20) + bx((a + b) / 2 - 60, H - 1560, 120, 26, '#dff1ff', 8);
    o += `<g data-m="${i}" role="button" aria-label="${CB_M[m.t][0]} ${Math.round(m.w)}">${g}<rect x="${x}" y="0" width="${m.w}" height="${H + u * .06}" fill="transparent"/><text x="${x + m.w / 2}" y="${H + u * .052}" font-size="${u * .043}" text-anchor="middle" font-weight="700" fill="${i === sel ? '#b5563a' : '#7d6d5d'}">${fmt(m.w)}</text>${i === sel ? `<rect x="${x + 4}" y="4" width="${m.w - 8}" height="${H - f - 8}" fill="none" stroke="#b5563a" stroke-width="2.6" vector-effect="non-scaling-stroke"/>` : ''}</g>`; x += m.w;
  });
  return `<svg class="cbf" xmlns="${SVGNS}" viewBox="${-u * .01} ${-u * .01} ${W + u * .02} ${H + u * .08}">${o}<rect x="0" y="${H - f}" width="${W}" height="${f}" fill="#8b7664"/></svg>`;
}
function cbEdit(H, it, N) {
  const L = modsOf(it), fam = CB[it.kind][0]; if (cbFor !== it.id) { cbFor = it.id; cbSel = 0; } cbSel = clamp(cbSel, 0, L.length - 1); const m = L[cbSel], ok = [...CB_OK[fam]], set = f => edit(i => { const M = modsOf(i); f(M); cbSet(i, M); }), dir = it.flip ? -1 : 1;
  const d = H(`<h4>칸 짜기 <small>${L.length}칸</small></h4>${cbFront(it, cbSel)}<p class="tip" style="margin:4px 0 8px">칸을 누르고 안쪽을 고르세요</p><div class="vas sm">${ok.map(t => `<button data-t="${t}" class="${t === m.t ? 'on' : ''}">${CB_M[t][0]}</button>`).join('')}</div>`);
  d.querySelectorAll('[data-m]').forEach(g => g.addEventListener('click', () => { cbSel = +g.dataset.m; renderEdit(); })); d.querySelectorAll('[data-t]').forEach(b => b.onclick = () => set(M => { M[cbSel].t = b.dataset.t; }));
  N(d, 'w', '이 칸 폭', S.unit, 50, () => { const M = modsOf(it); return M[clamp(cbSel, 0, M.length - 1)].w; }, v => { const M = modsOf(it), q = M[clamp(cbSel, 0, M.length - 1)]; q.w = clamp(Math.round(v), 300, 1100); cbSet(it, M); });
  const b = H(`<div class="row"><button class="btn" data-c="l" aria-label="칸을 왼쪽으로">◀ 옮기기</button><button class="btn" data-c="r" aria-label="칸을 오른쪽으로">옮기기 ▶</button></div><div class="row" style="margin-top:8px"><button class="btn" data-c="add">${ic('plus')}칸 추가</button><button class="btn" data-c="rm">${ic('minus')}칸 빼기</button></div><button class="btn" data-c="fill" style="width:100%;margin-top:8px">벽 사이 꽉 채우기</button>${cbDoor(it) ? `<button class="btn${it.open ? ' on' : ''}" data-c="door" style="width:100%;margin-top:8px">${ic('door')}${it.open ? '문 닫기' : '문 열어 안쪽 보기'}</button>` : ''}`);
  const move = s => { const j = cbSel + s * dir; if (j < 0 || j >= L.length) return; const i0 = cbSel; cbSel = j; set(M => { [M[i0], M[j]] = [M[j], M[i0]]; }); }, go = { l: () => move(-1), r: () => move(1), add: () => { if (L.length >= 12) return toast('칸은 12개까지 넣을 수 있어요'); const i0 = cbSel, to = it.flip ? i0 : i0 + 1, g = cbGap(it), room = g ? g.l + g.r : 1e9, w = room >= 25 && room < 800 && room >= 300 ? Math.floor(room / 10) * 10 : 800; cbSel = to; set(M => { const t0 = M[i0].t; M.splice(to, 0, { t: w < 500 ? 'S' : t0 === 'H' ? 'D' : 'H', w }); }); }, rm: () => { if (L.length < 2) return toast('칸이 하나는 있어야 해요'); set(M => { M.splice(cbSel, 1); }); }, fill: cbFill, door: cbOpenToggle }; b.querySelectorAll('[data-c]').forEach(e => e.onclick = () => go[e.dataset.c]());
  const lk = CB_LOOK[fam], now = CB[it.kind][1], q = H(`<h4>${fam === 'o' ? '장 모양' : '문 모양'}</h4><div class="vas sm">${lk.map(([k, n]) => `<button data-k="${k}" class="${CB[k][1] === now ? 'on' : ''}">${n}</button>`).join('')}</div>`); q.querySelectorAll('[data-k]').forEach(e => e.onclick = () => edit(i => { if (CB[e.dataset.k][1] === CB[i.kind][1]) return; const own = CATALOG.some(c => c.name === i.name), M = modStr(modsOf(i)); i.kind = e.dataset.k; i.mods = M; if (own) i.name = KIND[i.kind].name; }));
}
