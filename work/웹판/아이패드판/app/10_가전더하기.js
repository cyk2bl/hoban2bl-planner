/* ========== 10. 이동식 TV·공기청정기 ==========
   크기는 회사 홈페이지·가격비교 사이트 표기(2026-12-28 확인). 모형은 특징만 살린 단순한 모양. 앞 = +z, 단위 m */
SUBS.appl = [['', '전체'], ['mtv', '이동식 TV'], ['air', '공기청정기'], ['LG', 'LG'], ['삼성', '삼성'], ['etc', '그 밖']];
{
  const N = (kind, sub, brand, base, color, va, kw, o) => { const c = { kind, cat: 'appl', sub, brand, base, color, va, kw: kw + ' ' + va.map(v => v[0] + ' ' + v[1]).join(' '), w: va[0][2], d: va[0][3], h: va[0][4], ...(o || {}) }; c.name = vName6(c, 0); KIND[kind] = c; PNT3.add(kind); return c; };
  const TVK = '이동식 티비 tv 모니터 침실 바퀴 스탠드', AIRK = '공기 청정 미세먼지';
  const put = (after, L) => CATALOG.splice(CATALOG.findIndex(c => c.kind === after) + 1, 0, ...L);
  const a = KIND.e_stby, b = KIND.e_move; // 이미 있던 두 제품에 모델 더하기
  a.va.push(['1세대 (27형)', '27ART10', 621, 397, 1265, '높이 1,065~1,265로 조절']); a.kw += ' 27ART10 스탠바이미2 1세대 스탠드바이미';
  b.va.push(['M7 32형', 'LS32FM702U', 716, 550, 1230, '둥근 받침 지름 550, 높이 1,042~1,230으로 조절']); b.kw += ' LS32FM702U 스마트모니터 삼텐바이미 삼탠바이미 삼성 스탠바이미 비슷한';
  a.sub = b.sub = 'mtv'; KIND.purifier.sub = KIND.e_sspu.sub = 'air';
  put('e_stby', [N('e_stgo', 'mtv', 'LG', 'LG 스탠바이미 고', '#d9d5cb', [['펼침', '27LX5', 670, 560, 598, '여행 가방처럼 여닫는 27형. 펼친 크기'], ['닫음', '27LX5', 670, 433, 119]], TVK + ' go 스탠바이미고 캠핑 가방', { ...LIV6, sit: 1, elev: 0 })]);
  put('e_move', [N('e_tms', 'mtv', '삼성', '삼성 더 무빙스타일', '#eceae4', [['27형 터치', 'KU27LSFM7', 628, 409, 1272, '화면을 떼어 들고 다닐 수 있는 제품']], TVK + ' 무빙스타일 삼텐바이미 삼탠바이미 스탠바이미 비슷한 배터리', { ...LIV6 })]);
  put('purifier', [
    N('e_aero', 'air', 'LG', 'LG 에어로타워', '#ece6da', [['', 'FS065', 265, 265, 1120]], AIRK + ' 퓨리케어 공기청정기 선풍기 온풍'),
    N('e_aerof', 'air', 'LG', 'LG 에어로퍼니처', '#efe9dd', [['원형', 'AS064 원형', 410, 410, 561], ['트랙형', 'AS062 트랙형', 465, 325, 550]], AIRK + ' 퓨리케어 공기청정기 테이블 협탁 사이드'),
    N('e_aeroc', 'air', 'LG', 'LG 에어로캣타워', '#efece5', [['', 'AS065CWHA', 710, 422, 800]], AIRK + ' 퓨리케어 공기청정기 고양이 캣타워 반려묘')]);
  put('e_sspu', [
    N('e_ssq', 'air', '삼성', '삼성 큐브 에어', '#e9e2d6', [['53㎡', 'AX053B810', 380, 406, 438], ['106㎡ 2단', 'AX106CB', 380, 406, 712]], AIRK + ' 비스포크 공기청정기'),
    N('e_cow', 'air', '코웨이', '코웨이 노블 공기청정기', '#e8e6e1', [['', 'AP-2021A', 320, 320, 805]], AIRK),
    N('e_winx', 'air', '위닉스', '위닉스 타워프라임 공기청정기', '#f2f2ef', [['플러스', 'ATTM115', 395, 395, 804]], AIRK),
    N('e_xmi', 'air', '샤오미', '샤오미 공기청정기 4 프로', '#f6f6f4', [['', 'AC-M15-SC', 275, 275, 680]], AIRK + ' 미에어'),
    N('e_dyt', 'air', '다이슨', '다이슨 쿨 공기청정기', '#e6e8ea', [['', 'TP07', 220, 220, 1050]], AIRK + ' 선풍기 퓨어쿨'),
    N('e_dyb', 'air', '다이슨', '다이슨 빅+콰이엇 공기청정기', '#dfe2e4', [['', 'BP 시리즈', 415, 434, 830]], AIRK + ' 빅콰이엇')]);
}
const vent10 = (q, r, y0, y1, dy, m) => { for (let y = y0; y < y1; y += dy) { const c = ring6(q, r, .0022, 0, y, 0, m); c.rotation.x = Math.PI / 2; } }; // 둥근 몸통의 바람 틈
const vent10b = (q, w, d, y0, y1, dy, m) => { for (let y = y0; y < y1; y += dy) { [-1, 1].forEach(s => { q.boxAt(w * .8, .005, .003, 0, y, s * d / 2, m, .0008); q.boxAt(.003, .005, d * .8, s * w / 2, y, 0, m, .0008); }); } };
function disk10(q, x, z, a, b, y, h, m, e) { return q.loft([[y, a * .97, b * .97, 0, e || 2], [y + h * .3, a, b, 0, e || 2], [y + h * .8, a, b, 0, e || 2], [y + h, a * .975, b * .975, 0, e || 2], [y + h, .001, .001]], x, 0, z, m, 48); }
Object.assign(BETTER3, {
  e_stgo: q => { // 가방 모양: 아래판 + 뒤로 젖힌 뚜껑 + 세워 올린 화면
    const cd = .433, trim = q.paint('#b9b3a6'), dk = q.paint('#3a3d40'); if (q.H < .3) { q.boxAt(q.W, q.H * .5 - .002, q.D, 0, q.H * .25, 0, q.base, .022); q.boxAt(q.W, q.H * .5 - .002, q.D, 0, q.H * .75, 0, q.base, .022); q.boxAt(q.W * .985, .006, q.D * .985, 0, q.H * .5, 0, trim, .003); q.boxAt(.16, .02, .03, 0, q.H * .5, q.D / 2 + .004, dk, .008); [-1, 1].forEach(s => q.boxAt(.03, .036, .01, s * q.W * .3, q.H * .5, q.D / 2, trim, .003)); return; }
    const h = .068, z0 = q.D / 2 - cd / 2; q.boxAt(q.W, h, cd, 0, h / 2, z0, q.base, .02); q.boxAt(q.W - .03, .004, cd - .03, 0, h, z0, dk, .006); q.boxAt(q.W * .3, .004, .1, 0, h + .002, z0 + cd * .28, q.paint('#54585c'), .004);
    const lid = new q.T.Group(), g0 = q.g, a = .3; q.g.add(lid); q.g = lid; q.boxAt(q.W, cd * .98, .045, 0, cd * .49, -.0225, q.base, .02); q.boxAt(q.W - .03, cd * .94, .004, 0, cd * .49, 0, dk, .006); q.g = g0; lid.position.set(0, h - .01, z0 - cd / 2 + .012); lid.rotation.x = -a;
    q.boxAt(.05, q.H * .5, .02, 0, h + q.H * .22, z0 - .09, trim, .006); const sh = .361, sy = q.H - sh / 2, sz = z0 - .06; q.boxAt(.62, sh, .026, 0, sy, sz, q.base, .012); q.boxAt(.604, sh - .018, .003, 0, sy, sz + .0142, scr6(), .001);
  },
  e_tms: q => { // 얇은 화면 + 가는 기둥 + 납작한 둥근 받침
    const r = q.D / 2, sh = q.W * .586, sy = q.H - sh / 2, z = q.D * .03; disk10(q, 0, 0, r, r, .012, .034, q.base); for (let i = 0; i < 5; i++) q.ball(.011, Math.cos(i * 1.2566) * r * .72, .011, Math.sin(i * 1.2566) * r * .72, q.black);
    q.cyl(.016, sy - .04, 0, .04 + (sy - .04) / 2, -.03, q.base); q.cyl(.021, .16, 0, .5, -.03, q.light); q.boxAt(.17, .13, .034, 0, sy, -.012, q.base, .014); q.boxAt(.03, .03, .05, 0, sy - .02, -.02, q.base, .01); q.boxAt(q.W, sh, .022, 0, sy, z + .008, q.base, .01); q.boxAt(q.W - .016, sh - .016, .003, 0, sy, z + .0202, scr6(), .001);
  },
  e_aero: q => { // 아래 둥근 몸통 위로 갈라진 두 날개
    const r = q.W / 2, h = q.H, y = h * .47; q.loft([[0, r * .93, r * .93], [.02, r, r], [y * .55, r * .97, r * .97], [y, r * .8, r * .8], [y + .015, .001, .001]], 0, 0, 0, q.base, 48); vent10(q, r * .985, .06, y * .6, .017, q.paint('#c9c2b4'));
    [-1, 1].forEach(s => { q.loft([[y - .05, .034, r * .72], [y + .1, .042, r * .74], [h - .08, .04, r * .62], [h - .01, .03, r * .5], [h, .018, r * .36], [h, .001, .001]], s * r * .46, 0, 0, q.base, 36); q.boxAt(.004, h * .4, .02, s * (r * .46 - .038), y + h * .24, r * .2, q.paint('#8d8779'), .001); }); q.boxAt(.03, .03, r * .8, 0, y + .01, 0, q.paint('#8d8779'), .006); q.boxAt(.05, .012, .004, 0, y * .84, r * .87, q.glow('#ffffff', .9), .001);
  },
  e_aerof: q => { // 둥근 상판 아래 공기청정기
    const a = q.W / 2, b = q.D / 2, e = Math.abs(a - b) > .02 ? 3.2 : 2, r = .1375; q.loft([[0, r * .94, r * .94], [.015, r, r], [q.H - .1, r, r], [q.H - .075, r * .9, r * .9], [q.H - .07, .001, .001]], 0, 0, 0, q.base, 48); vent10(q, r * 1.002, .05, q.H * .62, .016, q.paint('#cfc8ba')); q.cyl(r * .5, .06, 0, q.H - .055, 0, q.paint('#8d8779'));
    disk10(q, 0, 0, a, b, q.H - .026, .026, q.base, e); disk10(q, 0, 0, a * .82, b * .8, q.H - .03, .004, q.glow('#ffe9c4', .9), e);
  },
  e_aeroc: q => { // 공기청정기 위 둥근 자리 + 옆 발판
    const s = q.D / 2, x = -q.W / 2 + s, r = .14, pad = q.fab('#cfc6b8'), x2 = q.W / 2 - .165; q.boxAt(q.W * .78, .024, q.D * .72, -.02, .012, 0, q.light, .01); q.loft([[.02, r * .96, r * .96], [.035, r, r], [q.H - .2, r, r], [q.H - .17, r * .9, r * .9], [q.H - .165, .001, .001]], x, 0, 0, q.base, 48);
    for (let y = .07; y < q.H * .52; y += .017) { const c = ring6(q, r * 1.002, .0022, x, y, 0, q.paint('#d5d0c5')); c.rotation.x = Math.PI / 2; } q.cyl(.05, .1, x, q.H - .13, 0, q.paint('#8d8779'));
    q.loft([[q.H - .1, s * .55, s * .55], [q.H - .085, s * .8, s * .8], [q.H - .01, s, s], [q.H, s * .985, s * .985], [q.H - .012, s * .93, s * .93], [q.H - .06, s * .74, s * .74], [q.H - .062, .001, .001]], x, 0, 0, q.base, 48); disk10(q, x, 0, s * .74, s * .74, q.H - .066, .02, pad);
    q.cyl(.028, q.H * .44, x2 - .01, q.H * .22, 0, q.wood('#c9a77c')); disk10(q, x2, 0, .165, .165, q.H * .44, .024, q.base); disk10(q, x2, 0, .14, .14, q.H * .44 + .02, .014, pad);
  },
  e_ssq: q => { // 네모 상자. 큰 것은 두 칸을 쌓은 모양
    const n = q.H > .6 ? 2 : 1, u = (q.H - .02) / n, fr = q.paint('#d9d4ca'); q.boxAt(q.W * .9, .02, q.D * .9, 0, .01, 0, q.black, .004); for (let i = 0; i < n; i++) { const y = .02 + u * (i + .5); q.boxAt(q.W, u - .004, q.D - .014, 0, y, -.007, fr, .02); q.boxAt(q.W - .006, u - .012, .014, 0, y, q.D / 2 - .007, q.base, .006); for (let k = 0; k < 9; k++) [-1, 1].forEach(s => q.boxAt(.003, u * .6, .006, s * q.W / 2, y, -q.D * .3 + k * q.D * .075, q.paint('#aaa498'), .0008)); }
    for (let i = 0; i < 9; i++) q.boxAt(q.W * .8, .004, .008, 0, q.H - .003, -q.D * .34 + i * q.D * .08, q.paint('#5a5f64'), .001); face6(q, .06, .012, 0, q.H - .045, q.glow('#8fd3ff', 1), .001);
  },
  e_cow: q => { // 반듯한 네모 기둥 + 떠 있는 윗판
    q.boxAt(q.W * .9, .02, q.D * .9, 0, .01, 0, q.black, .004); q.boxAt(q.W, q.H - .075, q.D, 0, .02 + (q.H - .075) / 2, 0, q.base, .012); q.boxAt(q.W * .84, .03, q.D * .84, 0, q.H - .04, 0, q.paint('#3a3f44'), .004); q.boxAt(q.W, .026, q.D, 0, q.H - .013, 0, q.base, .008); [[0, 1], [0, -1], [1, 0], [-1, 0]].forEach(([x, z]) => { for (let i = -7; i <= 7; i++) q.boxAt(z ? .0035 : .003, q.H * .5, z ? .003 : .0035, x ? x * q.W / 2 : i * q.W * .055, q.H * .34, z ? z * q.D / 2 : i * q.D * .055, q.paint('#b4b0a8'), .0008); }); face6(q, .07, .01, 0, q.H * .86, q.glow('#ffffff', .9), .001);
  },
  e_winx: q => { const r = q.W / 2, h = q.H; q.loft([[0, r * .92, r * .92], [.02, r, r], [h - .05, r, r], [h - .012, r * .95, r * .95], [h, r * .86, r * .86], [h, r * .7, r * .7], [h - .02, r * .66, r * .66], [h - .02, .001, .001]], 0, 0, 0, q.base, 52); vent10(q, r * 1.001, .05, h * .7, .014, q.paint('#c4c7c6')); for (let i = 1; i < 5; i++) { const c = ring6(q, r * .14 * i, .003, 0, h - .016, 0, q.paint('#6b7176')); c.rotation.x = Math.PI / 2; } q.boxAt(.1, .03, .004, 0, h * .84, r * .996, q.paint('#23272b'), .001); q.boxAt(.05, .012, .003, 0, h * .84, r * .996 + .003, q.glow('#8fd3ff', 1), .001); },
  e_xmi: q => { const w = q.W, d = q.D, h = q.H; q.boxAt(w * .86, .02, d * .86, 0, .01, 0, q.black, .004); q.boxAt(w, h - .02, d, 0, .02 + (h - .02) / 2, 0, q.base, .03); vent10b(q, w, d, .06, h * .56, .015, q.paint('#c4c7c6')); q.cyl(w * .4, .006, 0, h + .001, 0, q.paint('#3a4147')); for (let i = 1; i < 5; i++) { const c = ring6(q, w * .085 * i, .0024, 0, h + .004, 0, q.light); c.rotation.x = Math.PI / 2; } disc6(q, .036, .004, 0, h * .8, d / 2 + .001, q.paint('#14181b')); disc6(q, .02, .003, 0, h * .8, d / 2 + .004, q.glow('#7ff0b0', 1)); },
  e_dyt: q => { // 둥근 몸통 위 길쭉한 고리
    const r = q.W / 2, y = q.H * .34, T = q.T, a = r * .93, H = q.H - y, S = (w, h, o) => { const s = o || new T.Shape(), k = w; s.moveTo(-k, -h / 2 + k); s.lineTo(-k, h / 2 - k); s.absarc(0, h / 2 - k, k, Math.PI, 0, true); s.lineTo(k, -h / 2 + k); s.absarc(0, -h / 2 + k, k, 0, -Math.PI, true); return s; };
    q.loft([[0, r * .96, r * .96], [.015, r, r], [y - .06, r, r], [y - .055, r * .97, r * .97], [y, r * .97, r * .97], [y, .001, .001]], 0, 0, 0, q.metal('#c9cdd0'), 48); vent10(q, r * 1.002, .03, y * .78, .011, q.paint('#8f969b')); const s = S(a, H); s.holes.push(S(a * .72, H - a * .56, new T.Path())); const g = new T.ExtrudeGeometry(s, { depth: r * 1.05, bevelEnabled: true, bevelSize: .004, bevelThickness: .006, bevelSegments: 2, curveSegments: 20 }); g.translate(0, 0, -r * .525); q.put(g, 0, y + H / 2 - .002, 0, q.base); q.boxAt(.03, .03, .003, 0, y - .028, r * .98, q.paint('#23272b'), .001);
  },
  e_dyb: q => { const r = Math.min(q.W, q.D) / 2, h = q.H, m = q.metal('#b9bfc4'); [-1, 1].forEach(s => q.boxAt(.03, .05, q.D * .72, s * r * .62, .025, 0, m, .01)); q.loft([[.045, r * .86, r * .86], [.06, r * .97, r * .97], [h * .6, r * .97, r * .97], [h * .63, r * .9, r * .9], [h * .63, .001, .001]], 0, 0, 0, m, 52); vent10(q, r * .972, .08, h * .56, .012, q.paint('#7e868c')); q.loft([[h * .62, r * .7, r * .7], [h * .72, r * .96, r * .96], [h * .93, r, r], [h, r * .9, r * .9], [h, r * .78, r * .78], [h * .86, r * .5, r * .5], [h * .8, r * .2, r * .2], [h * .8, .001, .001]], 0, 0, 0, q.base, 52); const c = q.ball(r * .24, 0, h * .85, 0, q.paint('#5b8fb0')); c.scale.y = .8; }
});
Object.assign(ICON2, { // 평면 그림(실사 그림이 준비되기 전에 잠깐 보임)
  e_stgo: q => q.R(0, 0, q.w, q.d, q.color, 30, 1.3) + q.R(q.w * .05, q.d * .36, q.w * .9, q.d * .56, q.dk, 20), e_tms: q => q.C(q.w / 2, q.d / 2, q.d * .49, q.color) + q.R(0, q.d * .5, q.w, 40, '#2b2f33', 8, 1.3),
  e_aero: q => q.C(q.w / 2, q.d / 2, q.m * .49, q.color) + q.R(q.w * .2, q.d * .16, q.w * .2, q.d * .68, q.lt, 30) + q.R(q.w * .6, q.d * .16, q.w * .2, q.d * .68, q.lt, 30), e_aerof: q => q.R(0, 0, q.w, q.d, q.color, q.d / 2, 1.3),
  e_aeroc: q => q.C(q.d / 2, q.d / 2, q.d * .49, q.color) + q.C(q.d / 2, q.d / 2, q.d * .36, q.lt) + q.C(q.w - 165, q.d / 2, 160, q.color), e_ssq: q => q.R(0, 0, q.w, q.d, q.color, 20, 1.3) + q.R(q.w * .12, q.d * .12, q.w * .76, q.d * .7, q.lt, 10), e_cow: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.3) + q.R(q.w * .1, q.d * .1, q.w * .8, q.d * .8, q.lt, 8),
  e_winx: q => q.C(q.w / 2, q.d / 2, q.m * .49, q.color) + q.C(q.w / 2, q.d / 2, q.m * .33, '#6b7176'), e_xmi: q => q.R(0, 0, q.w, q.d, q.color, 34, 1.3) + q.C(q.w / 2, q.d / 2, q.m * .4, '#5a6168'), e_dyt: q => q.C(q.w / 2, q.d / 2, q.m * .49, '#c9cdd0') + q.R(q.w * .08, q.d * .24, q.w * .84, q.d * .52, q.color, 40), e_dyb: q => q.C(q.w / 2, q.d / 2, q.m * .49, q.color) + q.C(q.w / 2, q.d / 2, q.m * .2, '#5b8fb0')
});
