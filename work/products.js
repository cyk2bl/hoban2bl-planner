// 추가 제품 (식탁·의자·중문·가구). build.py 가 app.html 의 __PRODUCTS__ 자리에 넣는다.
// 크기는 시중에서 흔한 값. 앱에서 숫자로 바꿀 수 있다.
CATALOG.push(
  // ── 식탁 (의자 포함 세트)
  { kind: 'dine2', cat: 'kitchen', name: '2인 식탁', w: 800, d: 800, h: 740, color: '#b08a64', kw: '의자 포함' },
  { kind: 'dine8', cat: 'kitchen', name: '8인 식탁', w: 2400, d: 1000, h: 740, color: '#8a6a4f', kw: '의자 포함 대형' },
  { kind: 'dineB4', cat: 'kitchen', name: '4인 식탁+벤치', w: 1400, d: 800, h: 740, color: '#c29a72', kw: '의자 포함 벤치' },
  { kind: 'dineC6', cat: 'kitchen', name: '세라믹 6인 식탁', w: 1800, d: 900, h: 740, color: '#e9e6e1', kw: '의자 포함 대리석' },
  { kind: 'dineR2', cat: 'kitchen', name: '원형 2인 식탁', w: 800, d: 800, h: 740, color: '#e9e6e1', kw: '의자 포함 동그란' },
  { kind: 'dineR6', cat: 'kitchen', name: '원형 6인 식탁', w: 1350, d: 1350, h: 740, color: '#b08a64', kw: '의자 포함 동그란' },
  { kind: 'dineO', cat: 'kitchen', name: '타원형 6인 식탁', w: 1800, d: 1000, h: 740, color: '#d8c3a5', kw: '의자 포함' },
  // ── 식탁만 (의자 따로 놓기)
  { kind: 'table4', cat: 'kitchen', name: '식탁만 (4인)', w: 1400, d: 800, h: 740, color: '#b08a64', kw: '의자 없음' },
  { kind: 'tableC', cat: 'kitchen', name: '세라믹 식탁만', w: 1600, d: 800, h: 740, color: '#e9e6e1', kw: '의자 없음 대리석' },
  { kind: 'tableR', cat: 'kitchen', name: '원형 식탁만', w: 1000, d: 1000, h: 740, color: '#e9e6e1', kw: '의자 없음 동그란' },
  { kind: 'tableF', cat: 'kitchen', name: '접이식 식탁만', w: 1200, d: 750, h: 740, color: '#d8c3a5', kw: '의자 없음 확장형' },
  { kind: 'bartable', cat: 'kitchen', name: '홈바 테이블', w: 1200, d: 400, h: 1050, color: '#6f5643', kw: '바테이블 식탁' },
  { kind: 'range', cat: 'kitchen', name: '렌지대·홈카페장', w: 1200, d: 450, h: 900, color: '#d8cdbd', kw: '전자레인지 주방 수납장' },
  { kind: 'trolley', cat: 'kitchen', name: '주방 트롤리', w: 450, d: 350, h: 800, color: '#c9ccd0' },
  { kind: 'fridgeB', cat: 'kitchen', name: '키친핏 냉장고', w: 912, d: 700, h: 1850, color: '#e9e7e2', kw: '빌트인' },
  { kind: 'fridge1', cat: 'kitchen', name: '1도어 냉장고', w: 595, d: 690, h: 1850, color: '#e9e7e2', kw: '김치냉장고 냉동고' },
  { kind: 'dishw', cat: 'kitchen', name: '식기세척기', w: 600, d: 600, h: 850, color: '#d9dcdf', kw: '식세기' },
  // ── 의자
  { kind: 'chairD', cat: 'chair', name: '식탁 의자', w: 450, d: 520, h: 800, color: '#c29a72' },
  { kind: 'chairA', cat: 'chair', name: '팔걸이 식탁 의자', w: 570, d: 570, h: 790, color: '#a9a39a', kw: '암체어' },
  { kind: 'bench', cat: 'chair', name: '벤치 의자', w: 1200, d: 350, h: 450, color: '#c29a72' },
  { kind: 'stool', cat: 'chair', name: '스툴', w: 400, d: 400, h: 450, color: '#d8c3a5', kw: '의자' },
  { kind: 'barstool', cat: 'chair', name: '바 의자', w: 420, d: 450, h: 1000, color: '#4a4f55', kw: '홈바 아일랜드 바체어' },
  { kind: 'lounge', cat: 'chair', cat2: 'living', name: '라운지 의자', w: 750, d: 800, h: 850, color: '#a9b3a0', kw: '안락의자 체어' },
  { kind: 'recliner', cat: 'chair', cat2: 'living', name: '1인 리클라이너', w: 850, d: 950, h: 1050, color: '#8a6a4f', kw: '의자' },
  { kind: 'massage', cat: 'chair', cat2: 'living', name: '안마의자', w: 780, d: 1600, h: 1200, color: '#5b4636' },
  { kind: 'beanbag', cat: 'chair', cat2: 'living', name: '빈백', w: 800, d: 900, h: 700, color: '#9fb3c8', kw: '의자' },
  { kind: 'babychair', cat: 'chair', name: '아기 식탁 의자', w: 550, d: 600, h: 950, color: '#f1e7d3', kw: '하이체어' },
  { kind: 'gaming', cat: 'chair', cat2: 'study', name: '게이밍 의자', w: 700, d: 700, h: 1300, color: '#3a3f44' },
  // ── 중문
  { kind: 'door3', cat: 'door', name: '3연동 중문', w: 1200, d: 125, h: 2300, color: '#2f3338', kw: '슬라이딩 미닫이 현관' },
  { kind: 'door1', cat: 'door', name: '원슬라이딩 중문', w: 1600, d: 110, h: 2300, color: '#2f3338', kw: '슬라이딩 미닫이 현관' },
  { kind: 'doorS', cat: 'door', name: '스윙 중문 (한 짝)', w: 900, d: 100, h: 2300, color: '#2f3338', kw: '여닫이 현관' },
  { kind: 'doorW', cat: 'door', name: '스윙 중문 (두 짝)', w: 1300, d: 100, h: 2300, color: '#2f3338', kw: '여닫이 양개 양문 현관' },
  { kind: 'doorF', cat: 'door', name: '폴딩 중문', w: 1500, d: 100, h: 2300, color: '#2f3338', kw: '접이식 현관' },
  { kind: 'glassW', cat: 'door', name: '유리 파티션', w: 900, d: 80, h: 2300, color: '#2f3338', kw: '가벽 중문 고정창' },
  // ── 거실
  { kind: 'sofa4', cat: 'living', name: '4인 소파', w: 2800, d: 950, h: 800, color: '#b7b1a7' },
  { kind: 'sofaM', cat: 'living', name: '카우치 소파', w: 3000, d: 1650, h: 800, color: '#d3cabd', kw: '모듈 긴 의자' },
  { kind: 'ctableR', cat: 'living', name: '원형 거실 테이블', w: 800, d: 800, h: 380, color: '#c29a72' },
  { kind: 'sidet', cat: 'living', name: '사이드 테이블', w: 450, d: 450, h: 550, color: '#e9e6e1', kw: '협탁' },
  { kind: 'tvL', cat: 'living', name: '긴 TV장', w: 2400, d: 400, h: 400, color: '#b08a64', kw: '티비장 거실장' },
  { kind: 'console', cat: 'living', name: '콘솔', w: 1200, d: 350, h: 800, color: '#8a6a4f' },
  { kind: 'lamp', cat: 'living', name: '장스탠드', w: 400, d: 400, h: 1600, color: '#e8d9a8', kw: '조명 스탠드' },
  // ── 침실
  { kind: 'bedLK', cat: 'bed', name: '라지킹 침대', w: 2000, d: 2150, h: 450, color: '#eee6d8' },
  { kind: 'bedF', cat: 'bed', name: '패밀리 침대', w: 2700, d: 2100, h: 400, color: '#eee6d8', kw: '가족 저상' },
  { kind: 'bunk', cat: 'bed', name: '이층침대', w: 1100, d: 2100, h: 1700, color: '#d8c3a5', kw: '2층 벙커' },
  { kind: 'mirror', cat: 'bed', name: '전신거울', w: 500, d: 350, h: 1700, color: '#b08a64' },
  { kind: 'footb', cat: 'bed', name: '침대 앞 벤치', w: 1200, d: 400, h: 450, color: '#cbb59a', kw: '의자' },
  // ── 서재·수납·가전·기타
  { kind: 'deskM', cat: 'study', name: '모션 데스크', w: 1400, d: 700, h: 730, color: '#e9e6e1', kw: '책상 높이조절' },
  { kind: 'deskL', cat: 'study', name: 'ㄱ자 책상', w: 1600, d: 1400, h: 740, color: '#b89b78', kw: '코너 책상' },
  { kind: 'shelfW', cat: 'study', name: '넓은 책장', w: 1200, d: 300, h: 2000, color: '#d8c3a5' },
  { kind: 'shoe', cat: 'storage', name: '신발장', w: 1200, d: 380, h: 2250, color: '#ece6dc' },
  { kind: 'chest5', cat: 'storage', name: '5단 서랍장', w: 800, d: 480, h: 1200, color: '#d8c3a5' },
  { kind: 'rack', cat: 'storage', name: '철제 선반', w: 900, d: 400, h: 1800, color: '#8d969e', kw: '팬트리 랙' },
  { kind: 'wtower', cat: 'appl', name: '세탁건조 타워', w: 700, d: 830, h: 1890, color: '#e4e7ea', kw: '워시타워 세탁기 건조기 일체형' },
  { kind: 'robot', cat: 'appl', name: '로봇청소기 거치대', w: 420, d: 500, h: 500, color: '#f4f5f6' },
  { kind: 'treadmill', cat: 'etc', name: '러닝머신', w: 800, d: 1700, h: 1300, color: '#3a3f44', kw: '운동 트레드밀' },
  { kind: 'bike', cat: 'etc', name: '실내 자전거', w: 550, d: 1150, h: 1250, color: '#4a4f55', kw: '운동 사이클' },
  { kind: 'cattower', cat: 'etc', name: '캣타워', w: 600, d: 500, h: 1600, color: '#d8c3a5', kw: '고양이' },
  { kind: 'kidset', cat: 'etc', name: '유아 책상 세트', w: 900, d: 600, h: 500, color: '#f1d9a8', kw: '의자 아이' }
);
// 모양이 같은 제품은 기존 그림·입체를 그대로 쓴다
const SAME = { bedLK: 'bedK', bedF: 'bedK', tvL: 'tv', chest5: 'drawer', shoe: 'builtin', shelfW: 'shelf', fridgeB: 'fridge' };
// 의자는 식탁·책상 밑으로 들어가므로 겹쳐도 경고하지 않는다
const SEATS = new Set(['chair', 'chairD', 'chairA', 'bench', 'stool', 'barstool', 'babychair', 'gaming']);
const TABLES = new Set(['table4', 'tableC', 'tableR', 'tableF', 'bartable', 'island', 'desk', 'deskM', 'deskL', 'vanity', 'dine2', 'dine4', 'dine6', 'dine8', 'dineB4', 'dineC6', 'dineR', 'dineR2', 'dineR6', 'dineO']);
const tucked = (a, b) => (SEATS.has(a.kind) && TABLES.has(b.kind)) || (SEATS.has(b.kind) && TABLES.has(a.kind));
// 사용 공간 (CLEAR 에 합침)
const CLEAR2 = {
  dine2: { b: 600, t: 600 }, dine8: { b: 600, t: 600 }, dineB4: { b: 600, t: 600 }, dineC6: { b: 600, t: 600 }, dineO: { b: 600, t: 600 }, dineR2: { b: 600, t: 600 }, dineR6: { b: 600, t: 600, l: 600, r: 600 },
  range: { b: 700 }, fridgeB: { b: 900 }, fridge1: { b: 800 }, dishw: { b: 700 }, sofa4: { b: 450 }, massage: { t: 300, b: 400 }, recliner: { t: 200, b: 600 }, tvL: { b: 1500 },
  bedLK: { b: 600, l: 600, r: 600 }, bedF: { b: 600 }, bunk: { b: 600, r: 600 }, deskM: { b: 800 }, shelfW: { b: 400 }, shoe: { b: 600 }, chest5: { b: 600 }, rack: { b: 500 },
  wtower: { b: 700 }, robot: { b: 500 }, treadmill: { b: 1000 }
};

/* ---------- 위에서 본 그림: q = { w, d, color, m, dk, lt, R, C, ln, L } ---------- */
const seatSVG = (q, x, y, sw, sd, back) => q.R(x, y, sw, sd, shade(q.color, .25), 70) + (back === 't' ? q.R(x + 20, y, sw - 40, 60, q.dk, 30, .8) : back === 'b' ? q.R(x + 20, y + sd - 60, sw - 40, 60, q.dk, 30, .8) : '');
function rowSeats(q, n, top, bottom) {
  let o = ''; const cw = Math.min(430, q.w / n - 30);
  for (let i = 0; i < n; i++) {
    const x = q.w / n * (i + .5) - cw / 2;
    if (top) o += seatSVG(q, x, -350, cw, 420, 't');
    if (bottom) o += seatSVG(q, x, q.d - 70, cw, 420, 'b');
  }
  return o;
}
function ringSeats(q, n) {
  let o = '';
  for (let i = 0; i < n; i++) o += `<g transform="rotate(${i * 360 / n} ${q.w / 2} ${q.d / 2})">${seatSVG(q, q.w / 2 - 210, -330, 420, 420, 't')}</g>`;
  return o;
}
const vein = q => `<path d="M${q.w * .08} ${q.d * .7}C${q.w * .3} ${q.d * .3} ${q.w * .45} ${q.d * .8} ${q.w * .62} ${q.d * .35}S${q.w * .85} ${q.d * .5} ${q.w * .94} ${q.d * .2}" fill="none" ${q.L} stroke-opacity=".25"/>`;
const oval = (q, f) => `<ellipse cx="${q.w / 2}" cy="${q.d / 2}" rx="${q.w / 2}" ry="${q.d / 2}" fill="${f || q.color}" ${q.L} stroke-width="1.4"/>`;
const topBox = q => q.R(0, 0, q.w, q.d, q.color, 20, 1.4);
const GLASS = '#bfe0ee';
const doorEnds = (q, t) => q.R(0, 0, t, q.d, q.color, 0, 1) + q.R(q.w - t, 0, t, q.d, q.color, 0, 1);
const slideArrow = (q, a, b) => `<path d="M${q.w * a} ${q.d + 90}H${q.w * b}m70 -45l-70 45l70 45" fill="none" ${q.L} stroke-opacity=".7"/>`;
// 여닫이 문짝: (x, d) 경첩에서 길이 len, 앞(아래)쪽으로 90° 열린 모습 + 도는 자리
const swing = (q, x, len, dir) => `<path d="M${x} ${q.d}V${q.d + len}A${len} ${len} 0 0 ${dir > 0 ? 0 : 1} ${x + dir * len} ${q.d}Z" fill="rgba(47,128,237,.07)" ${q.L} stroke-opacity=".55" stroke-dasharray="4 3"/>` + q.R(dir > 0 ? x : x - 40, q.d, 40, len, GLASS, 0, 1.3);
const ICON2 = {
  dine2: q => rowSeats(q, 1, 1, 1) + topBox(q),
  dine8: q => rowSeats(q, 4, 1, 1) + topBox(q),
  dineB4: q => rowSeats(q, 2, 1, 0) + q.R(q.w * .08, q.d - 60, q.w * .84, 350, shade(q.color, .25), 30) + topBox(q),
  dineC6: q => rowSeats(q, 3, 1, 1) + topBox(q) + vein(q),
  dineR2: q => ringSeats(q, 2) + oval(q), dineR6: q => ringSeats(q, 6) + oval(q), dineO: q => rowSeats(q, 3, 1, 1) + oval(q),
  table4: q => topBox(q) + q.ln(30, q.d / 3, q.w - 30, q.d / 3, .18) + q.ln(30, q.d * 2 / 3, q.w - 30, q.d * 2 / 3, .18),
  tableC: q => topBox(q) + vein(q),
  tableR: q => oval(q) + q.C(q.w / 2, q.d / 2, q.m * .1, q.dk),
  tableF: q => topBox(q) + q.ln(q.w * .3, 0, q.w * .3, q.d, .6) + q.ln(q.w * .7, 0, q.w * .7, q.d, .6),
  bartable: q => topBox(q) + q.ln(30, q.d / 2, q.w - 30, q.d / 2, .2),
  range: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.3) + q.R(q.w * .06, q.d * .15, q.w * .38, q.d * .65, '#4a4f55', 14) + q.C(q.w * .72, q.d * .45, q.m * .2, '#f4f5f6') + q.C(q.w * .72, q.d * .45, q.m * .1, '#8a6a4f'),
  trolley: q => q.R(0, 0, q.w, q.d, q.color, 30, 1.3) + q.R(40, 40, q.w - 80, q.d - 80, q.lt, 20),
  fridge1: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.3) + q.R(0, q.d * .9, q.w, q.d * .1, q.dk, 4) + q.ln(q.w * .85, q.d * .92, q.w * .85, q.d, .9),
  dishw: q => q.R(0, 0, q.w, q.d, q.color, 10, 1.3) + q.R(q.w * .1, q.d * .86, q.w * .8, q.d * .06, q.dk, 10) + q.C(q.w / 2, q.d * .42, q.m * .28, q.lt),
  chairD: q => q.R(0, q.d * .08, q.w, q.d * .92, q.color, 70, 1.3) + q.R(q.w * .03, 0, q.w * .94, q.d * .15, q.dk, 35),
  chairA: q => q.R(0, q.d * .1, q.w * .14, q.d * .75, q.dk, 30) + q.R(q.w * .86, q.d * .1, q.w * .14, q.d * .75, q.dk, 30) + q.R(q.w * .12, q.d * .1, q.w * .76, q.d * .9, q.color, 70, 1.3) + q.R(0, 0, q.w, q.d * .16, q.dk, 50),
  bench: q => q.R(0, 0, q.w, q.d, q.color, 30, 1.3) + q.ln(40, q.d / 2, q.w - 40, q.d / 2, .25),
  stool: q => oval(q) + q.C(q.w / 2, q.d / 2, q.m * .36, q.lt),
  barstool: q => q.C(q.w / 2, q.d * .54, q.m * .46, q.color) + q.R(q.w * .12, 0, q.w * .76, q.d * .16, q.dk, 40) + q.C(q.w / 2, q.d * .54, q.m * .12, '#c9ccd0'),
  lounge: q => q.R(0, 0, q.w, q.d, q.dk, 160, 1.3) + q.R(q.w * .16, q.d * .22, q.w * .68, q.d * .76, q.color, 100),
  recliner: q => q.R(0, 0, q.w, q.d, q.dk, 90, 1.3) + q.R(q.w * .18, q.d * .2, q.w * .64, q.d * .5, q.color, 50) + q.R(q.w * .18, q.d * .72, q.w * .64, q.d * .26, q.lt, 40) + `<path d="M${q.w * .18} ${q.d}V${q.d + 600}H${q.w * .82}V${q.d}" fill="none" ${q.L} stroke-dasharray="4 3" stroke-opacity=".5"/>`,
  massage: q => q.R(0, 0, q.w, q.d * .7, q.dk, 160, 1.3) + q.R(q.w * .22, q.d * .06, q.w * .56, q.d * .58, q.color, 80) + q.R(q.w * .16, q.d * .7, q.w * .3, q.d * .3, q.color, 60) + q.R(q.w * .54, q.d * .7, q.w * .3, q.d * .3, q.color, 60),
  beanbag: q => `<path d="M${q.w * .5} 0C${q.w} 0 ${q.w * 1.02} ${q.d} ${q.w * .5} ${q.d}S0 0 ${q.w * .5} 0Z" fill="${q.color}" ${q.L} stroke-width="1.3"/><ellipse cx="${q.w / 2}" cy="${q.d * .62}" rx="${q.w * .26}" ry="${q.d * .22}" fill="${q.lt}" ${q.L} stroke-opacity=".4"/>`,
  babychair: q => q.R(q.w * .1, 0, q.w * .8, q.d * .7, q.color, 80, 1.3) + q.R(0, q.d * .55, q.w, q.d * .4, '#ffffff', 90, 1.3),
  gaming: q => q.C(q.w / 2, q.d / 2, q.m * .48, q.dk) + q.R(q.w * .16, q.d * .2, q.w * .68, q.d * .66, q.color, 80) + q.R(q.w * .2, 0, q.w * .6, q.d * .24, '#B5563A', 40),
  door3: q => {
    const t = 40, iw = q.w - 2 * t, p = iw / 3 + 25, g = q.d / 3;
    let o = q.R(0, 0, q.w, q.d, '#ffffff', 0, .8) + q.ln(0, g, q.w, g, .3) + q.ln(0, 2 * g, q.w, 2 * g, .3);
    for (let i = 0; i < 3; i++) o += q.R(t + i * (iw - p) / 2, g * i + g * .2, p, g * .6, GLASS, 0, 1.2);
    return o + doorEnds(q, t) + slideArrow(q, .65, .3);
  },
  door1: q => q.R(0, 0, q.w, q.d, '#ffffff', 0, .8) + q.R(40, q.d * .12, q.w / 2 - 40, q.d * .3, GLASS, 0, 1.2) + q.R(q.w / 2 - 40, q.d * .58, q.w / 2, q.d * .3, GLASS, 0, 1.2) + doorEnds(q, 40) + slideArrow(q, .8, .5),
  doorS: q => swing(q, 40, q.w - 80, 1) + q.ln(0, 0, q.w, 0, .4) + q.ln(0, q.d, q.w, q.d, .4) + doorEnds(q, 40),
  doorW: q => swing(q, 40, q.w / 2 - 40, 1) + swing(q, q.w - 40, q.w / 2 - 40, -1) + q.ln(0, 0, q.w, 0, .4) + q.ln(0, q.d, q.w, q.d, .4) + doorEnds(q, 40),
  doorF: q => {
    const n = Math.max(2, Math.round(q.w / 400)), pw = (q.w - 80) / n; let p = `M40 ${q.d / 2}`;
    for (let i = 1; i <= n; i++) p += `L${40 + pw * i * .55} ${q.d / 2 + (i % 2 ? pw * .835 : 0)}`;
    return q.ln(0, q.d / 2, q.w, q.d / 2, .4) + `<path d="${p}" fill="none" stroke="#5aa7c7" stroke-width="3" vector-effect="non-scaling-stroke"/>` + doorEnds(q, 40);
  },
  glassW: q => q.R(0, q.d * .3, q.w, q.d * .4, GLASS, 0, 1.2) + doorEnds(q, 40),
  sofa4: q => {
    const arm = 190, back = 230; let o = q.R(0, 0, q.w, q.d, q.dk, 60, 1.4) + q.R(arm, back, q.w - 2 * arm, q.d - back - 20, q.color, 40);
    for (let i = 1; i < 4; i++) { const x = arm + (q.w - 2 * arm) / 4 * i; o += q.ln(x, back + 30, x, q.d - 50); }
    return o;
  },
  sofaM: q => {
    const t = Math.min(950, q.d * .6), cw = Math.min(1000, q.w * .34), x = 170 + (q.w - cw - 190) / 2;
    return `<path d="M0 0H${q.w}V${q.d}H${q.w - cw}V${t}H0Z" fill="${q.dk}" ${q.L} stroke-width="1.4"/>` + q.R(170, 220, q.w - cw - 190, t - 240, q.color, 40) + q.R(q.w - cw + 20, 220, cw - 190, q.d - 240, q.color, 40) + q.ln(x, 250, x, t - 50);
  },
  ctableR: q => oval(q) + q.C(q.w / 2, q.d / 2, q.m * .36, q.lt),
  sidet: q => oval(q) + q.C(q.w / 2, q.d / 2, q.m * .12, q.dk),
  console: q => q.R(0, 0, q.w, q.d, q.color, 10, 1.3) + q.C(q.w * .2, q.d / 2, q.m * .24, '#7aa077'),
  lamp: q => oval(q) + q.C(q.w / 2, q.d / 2, q.m * .2, '#fff8df'),
  bunk: q => iconSVG('bedS', q.w, q.d, q.color) + q.R(q.w - 270, q.d * .64, 260, q.d * .34, q.dk, 0, 1.2) + [0, 1, 2, 3].map(i => q.ln(q.w - 260, q.d * .69 + i * q.d * .075, q.w - 20, q.d * .69 + i * q.d * .075, .8)).join(''),
  mirror: q => q.R(0, 0, q.w, q.d * .22, '#cfe0ea', 10, 1.3) + `<path d="M${q.w * .1} ${q.d * .22}L${q.w * .2} ${q.d}M${q.w * .9} ${q.d * .22}L${q.w * .8} ${q.d}" ${q.L} fill="none" stroke-opacity=".5"/>`,
  footb: q => q.R(0, 0, q.w, q.d, q.color, 60, 1.3) + q.ln(q.w / 2, 20, q.w / 2, q.d - 20, .3),
  deskM: q => q.R(0, 0, q.w, q.d, q.color, 16, 1.3) + q.R(q.w * .28, q.d * .12, q.w * .44, q.d * .08, '#2b2f33', 10) + q.R(q.w * .32, q.d * .55, q.w * .36, q.d * .2, q.dk, 12),
  deskL: q => { const t = Math.min(650, q.d * .5, q.w * .5); return `<path d="M0 0H${q.w}V${t}H${t}V${q.d}H0Z" fill="${q.color}" ${q.L} stroke-width="1.3"/>` + q.ln(0, t, t, t, .35) + q.R(q.w * .5, t * .12, q.w * .34, t * .1, '#2b2f33', 10); },
  rack: q => { let o = q.R(0, 0, q.w, q.d, shade(q.color, .5), 4, 1.3); for (let y = q.d * .15; y < q.d; y += q.d * .14) o += q.ln(20, y, q.w - 20, y, .3); return o + [[0, 0], [q.w - 40, 0], [0, q.d - 40], [q.w - 40, q.d - 40]].map(([x, y]) => q.R(x, y, 40, 40, '#3b3f45', 0, .6)).join(''); },
  wtower: q => q.R(0, 0, q.w, q.d, q.color, 30, 1.3) + q.C(q.w / 2, q.d * .5, q.m * .3, '#cdd8e2') + q.C(q.w / 2, q.d * .5, q.m * .18, '#dfe3e6') + q.R(q.w * .1, q.d * .9, q.w * .8, q.d * .06, q.dk, 10),
  robot: q => q.R(0, 0, q.w, q.d * .5, q.color, 40, 1.3) + q.C(q.w / 2, q.d * .64, Math.min(q.w * .42, q.d * .35), '#dfe3e6') + q.C(q.w / 2, q.d * .64, 40, '#4a4f55'),
  treadmill: q => q.R(0, q.d * .12, q.w, q.d * .88, q.dk, 40, 1.3) + q.R(q.w * .14, q.d * .2, q.w * .72, q.d * .76, '#6b7178', 10) + q.R(0, 0, q.w, q.d * .16, q.color, 40, 1.3),
  bike: q => q.R(q.w * .4, 0, q.w * .2, q.d, q.color, 40, 1.3) + q.R(0, q.d * .12, q.w, q.d * .07, q.dk, 30) + q.R(q.w * .1, q.d * .92, q.w * .8, q.d * .07, q.dk, 30) + `<ellipse cx="${q.w / 2}" cy="${q.d * .7}" rx="${q.w * .24}" ry="${q.d * .12}" fill="${q.lt}" ${q.L}/>`,
  cattower: q => q.R(0, 0, q.w, q.d, q.color, 40, 1.3) + q.C(q.w * .3, q.d * .34, q.m * .24, q.lt) + q.R(q.w * .5, q.d * .5, q.w * .42, q.d * .42, q.dk, 40),
  kidset: q => seatSVG(q, q.w * .12, q.d - 60, 280, 280, 'b') + seatSVG(q, q.w * .88 - 280, q.d - 60, 280, 280, 'b') + q.R(0, 0, q.w, q.d, q.color, 60, 1.3)
};

/* ---------- 입체: q = { W, D, H, boxAt, cyl, mat, base, dark, light, white, black, T, g } (m, -D 쪽이 뒤) ---------- */
const FOUR = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const legs4 = (q, W, D, H, x, z, m, t) => FOUR.forEach(([a, b]) => q.boxAt(t || .04, H, t || .04, x + a * (W / 2 - .04), H / 2, z + b * (D / 2 - .04), m));
function seat3(q, x, z, s) { // s: 등받이 방향 (-1 뒤, 1 앞)
  q.boxAt(.42, .05, .42, x, .45, z, q.light); q.boxAt(.42, .38, .04, x, .66, z + s * .2, q.light); legs4(q, .42, .42, .43, x, z, q.dark, .03);
}
function table3(q, o) {
  o = o || {};
  if (o.round) {
    const c = q.cyl(.5, .04, 0, q.H - .02, 0, q.base); c.scale.set(q.W, 1, q.D);
    q.cyl(.05, q.H - .04, 0, (q.H - .04) / 2, 0, q.dark); q.cyl(Math.min(q.W, q.D) * .28, .03, 0, .015, 0, q.dark);
  } else { q.boxAt(q.W, .04, q.D, 0, q.H - .02, 0, q.base); legs4(q, q.W - .06, q.D - .06, q.H - .04, 0, 0, o.leg || q.dark, .05); }
  for (let i = 0; i < (o.row || 0); i++) { const x = -q.W / 2 + q.W / o.row * (i + .5); seat3(q, x, -q.D / 2 - .13, -1); if (!o.one) seat3(q, x, q.D / 2 + .13, 1); }
  for (let i = 0; i < (o.ring || 0); i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / o.ring, r = q.W / 2 + .12, c = Math.cos(a), s = Math.sin(a);
    q.boxAt(.4, .05, .4, c * r, .45, s * r, q.light).rotation.y = -a; q.boxAt(.04, .38, .4, c * (r + .19), .66, s * (r + .19), q.light).rotation.y = -a; q.cyl(.03, .43, c * r, .215, s * r, q.dark);
  }
}
function glass3(q, w, h, x, y, z, ry) { // 테두리 + 유리 문짝, (x,z) 에서 오른쪽으로 w
  const gr = new q.T.Group(), f = .03, gm = new q.T.MeshStandardMaterial({ color: '#cfe6ef', transparent: true, opacity: .32, roughness: .1 });
  const add = (ww, hh, dd, xx, yy, m) => { const b = new q.T.Mesh(new q.T.BoxGeometry(ww, hh, dd), m); b.position.set(xx, yy, 0); gr.add(b); };
  add(w - 2 * f, h - 2 * f, .008, w / 2, 0, gm);
  add(f, h, f, f / 2, 0, q.base); add(f, h, f, w - f / 2, 0, q.base); add(w, f, f, w / 2, h / 2 - f / 2, q.base); add(w, f, f, w / 2, -h / 2 + f / 2, q.base); add(w, .02, f, w / 2, -h * .12, q.base);
  gr.position.set(x, y, z); gr.rotation.y = ry || 0; q.g.add(gr);
}
const frame3 = q => { [-1, 1].forEach(s => q.boxAt(.04, q.H, q.D, s * (q.W / 2 - .02), q.H / 2, 0, q.base)); q.boxAt(q.W, .05, q.D, 0, q.H - .025, 0, q.base); q.boxAt(q.W, .01, q.D, 0, .005, 0, q.base); };
const drum3 = (q, r, y, c) => { const m = new q.T.Mesh(new q.T.CylinderGeometry(r, r, .02, 32), q.mat(c)); m.rotation.x = Math.PI / 2; m.position.set(0, y, q.D / 2 + .01); q.g.add(m); };
const MODEL3 = {
  dine2: q => table3(q, { row: 1 }), dine8: q => table3(q, { row: 4 }), dineC6: q => table3(q, { row: 3, leg: q.black }), dineO: q => table3(q, { round: 1, row: 3 }),
  dineB4: q => { table3(q, { row: 2, one: 1 }); q.boxAt(q.W * .84, .05, .35, 0, .43, q.D / 2 + .115, q.light); legs4(q, q.W * .84, .35, .41, 0, q.D / 2 + .115, q.dark); },
  dineR2: q => table3(q, { round: 1, ring: 2 }), dineR6: q => table3(q, { round: 1, ring: 6 }),
  table4: q => table3(q), tableC: q => table3(q, { leg: q.black }), tableR: q => table3(q, { round: 1 }), tableF: q => table3(q), bartable: q => table3(q, { leg: q.black }),
  ctableR: q => table3(q, { round: 1 }), sidet: q => table3(q, { round: 1 }), console: q => table3(q),
  range: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base); q.boxAt(q.W * .38, .28, q.D * .7, -q.W * .25, q.H + .14, 0, q.black); q.boxAt(.2, .3, .25, q.W * .22, q.H + .15, 0, q.white); [0, 1].forEach(i => q.boxAt(.006, q.H * .9, .006, -q.W / 6 + i * q.W / 3, q.H / 2, q.D / 2 + .002, q.dark)); },
  trolley: q => { [.12, .5, 1].forEach(k => q.boxAt(q.W, .06, q.D, 0, q.H * k - .03, 0, q.base)); legs4(q, q.W, q.D, q.H, 0, 0, q.dark, .02); },
  fridge1: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base); q.boxAt(.012, q.H * .5, .02, q.W * .42, q.H * .5, q.D / 2 + .01, q.dark); },
  dishw: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base); q.boxAt(q.W * .8, .02, .03, 0, q.H * .85, q.D / 2 + .015, q.dark); },
  chairD: q => { const s = .45; q.boxAt(q.W, .05, q.D * .85, 0, s, q.D * .06, q.base); q.boxAt(q.W * .95, q.H - s - .1, .035, 0, s + .1 + (q.H - s - .1) / 2, -q.D / 2 + .03, q.base); legs4(q, q.W, q.D * .9, s, 0, 0, q.dark, .03); [-1, 1].forEach(a => q.boxAt(.03, q.H - s, .03, a * (q.W / 2 - .04), s + (q.H - s) / 2, -q.D / 2 + .03, q.dark)); },
  chairA: q => { const s = .45; q.boxAt(q.W * .8, .09, q.D * .85, 0, s, q.D * .05, q.base); q.boxAt(q.W, q.H - s, .07, 0, s + (q.H - s) / 2, -q.D / 2 + .04, q.base); [-1, 1].forEach(a => q.boxAt(.06, .2, q.D * .7, a * (q.W / 2 - .03), s + .12, -q.D * .08, q.base)); legs4(q, q.W * .85, q.D * .9, s - .04, 0, 0, q.black, .03); },
  bench: q => { q.boxAt(q.W, .05, q.D, 0, q.H - .025, 0, q.base); legs4(q, q.W * .94, q.D, q.H - .05, 0, 0, q.dark); },
  footb: q => { q.boxAt(q.W, .16, q.D, 0, q.H - .08, 0, q.base); legs4(q, q.W * .9, q.D * .9, q.H - .16, 0, 0, q.dark); },
  stool: q => { q.cyl(Math.min(q.W, q.D) / 2, .05, 0, q.H - .025, 0, q.base); legs4(q, q.W * .7, q.D * .7, q.H - .05, 0, 0, q.dark, .03); },
  barstool: q => { const s = q.H * .72, me = q.mat('#b9bec3'); q.cyl(q.W * .46, .05, 0, s, 0, q.base); q.boxAt(q.W * .8, q.H - s, .04, 0, s + (q.H - s) / 2, -q.D * .4, q.base); q.cyl(.025, s, 0, s / 2, 0, me); q.cyl(q.W * .45, .02, 0, .01, 0, me); },
  lounge: q => { q.boxAt(q.W, .28, q.D * .85, 0, .3, q.D * .05, q.base); q.boxAt(q.W * .92, q.H - .35, .14, 0, .38 + (q.H - .35) / 2, -q.D / 2 + .12, q.base).rotation.x = -.18; [-1, 1].forEach(a => q.boxAt(.1, .25, q.D * .75, a * (q.W / 2 - .05), .52, 0, q.dark)); legs4(q, q.W * .8, q.D * .7, .17, 0, 0, q.black, .03); },
  recliner: q => { q.boxAt(q.W, .42, q.D * .85, 0, .23, q.D * .07, q.dark); q.boxAt(q.W * .66, .1, q.D * .7, 0, .48, q.D * .1, q.base); q.boxAt(q.W * .72, q.H - .4, .2, 0, .4 + (q.H - .4) / 2, -q.D / 2 + .13, q.base); [-1, 1].forEach(a => q.boxAt(.15, .62, q.D * .8, a * (q.W / 2 - .075), .31, q.D * .06, q.base)); },
  massage: q => { q.boxAt(q.W, .4, q.D * .62, 0, .2, -q.D * .12, q.dark); q.boxAt(q.W * .62, .15, q.D * .45, 0, .47, 0, q.base); q.boxAt(q.W * .7, q.H * .75, .2, 0, q.H * .62, -q.D * .34, q.base).rotation.x = -.35; [-1, 1].forEach(a => { q.boxAt(.14, .72, q.D * .5, a * (q.W / 2 - .07), .36, -q.D * .08, q.dark); q.boxAt(q.W * .3, .45, .2, a * q.W * .2, .25, q.D * .36, q.base); }); },
  beanbag: q => { const s = new q.T.Mesh(new q.T.SphereGeometry(.5, 24, 18), q.base); s.scale.set(q.W, q.H * 1.1, q.D); s.position.y = q.H * .45; s.castShadow = true; q.g.add(s); },
  babychair: q => { q.boxAt(q.W * .7, .06, q.D * .5, 0, .55, 0, q.base); q.boxAt(q.W * .7, q.H - .55, .05, 0, .55 + (q.H - .55) / 2, -q.D * .28, q.base); q.boxAt(q.W, .03, q.D * .4, 0, .72, q.D * .25, q.white); legs4(q, q.W, q.D, .55, 0, 0, q.dark, .035); },
  gaming: q => { q.cyl(Math.min(q.W, q.D) * .45, .04, 0, .06, 0, q.black); q.cyl(.03, .4, 0, .26, 0, q.black); q.boxAt(q.W * .75, .1, q.D * .7, 0, .48, .03, q.base); q.boxAt(q.W * .72, q.H - .5, .09, 0, .5 + (q.H - .5) / 2, -q.D * .34, q.base); q.boxAt(q.W * .2, q.H - .6, .1, 0, .5 + (q.H - .5) / 2, -q.D * .33, q.mat('#B5563A')); [-1, 1].forEach(a => q.boxAt(.06, .04, .28, a * q.W * .42, .68, 0, q.black)); },
  door3: q => { frame3(q); const iw = q.W - .08, p = iw / 3 + .025; for (let i = 0; i < 3; i++) glass3(q, p, q.H - .07, -q.W / 2 + .04 + i * (iw - p) / 2, q.H / 2 - .015, (i - 1) * q.D / 3); },
  door1: q => { frame3(q); glass3(q, q.W / 2 - .04, q.H - .07, -q.W / 2 + .04, q.H / 2 - .015, -q.D * .22); glass3(q, q.W / 2, q.H - .07, -.04, q.H / 2 - .015, q.D * .22); },
  doorS: q => { frame3(q); glass3(q, q.W - .08, q.H - .07, -q.W / 2 + .04, q.H / 2 - .015, q.D / 2, -Math.PI * .43); },
  doorW: q => { frame3(q); glass3(q, q.W / 2 - .04, q.H - .07, -q.W / 2 + .04, q.H / 2 - .015, q.D / 2, -Math.PI * .43); glass3(q, q.W / 2 - .04, q.H - .07, q.W / 2 - .04, q.H / 2 - .015, q.D / 2, -Math.PI * .57); },
  doorF: q => { frame3(q); const n = Math.max(2, Math.round(q.W / .4)), pw = (q.W - .08) / n, a = Math.acos(.55); let x = -q.W / 2 + .04, z = 0; for (let i = 0; i < n; i++) { const s = i % 2 ? 1 : -1; glass3(q, pw, q.H - .07, x, q.H / 2 - .015, z, s * a); x += Math.cos(a) * pw; z -= s * Math.sin(a) * pw; } },
  glassW: q => { frame3(q); glass3(q, q.W - .08, q.H - .07, -q.W / 2 + .04, q.H / 2 - .015, 0); },
  sofa4: q => { const arm = .19, back = .23, s = q.H * .5, p = (q.W - 2 * arm) / 4; q.boxAt(q.W, s * .6, q.D, 0, s * .3, 0, q.dark); for (let i = 0; i < 4; i++) q.boxAt(p - .01, s * .4, q.D - back, -q.W / 2 + arm + p * (i + .5), s * .8, back / 2, q.base); q.boxAt(q.W, q.H, back, 0, q.H / 2, -q.D / 2 + back / 2, q.dark); [-1, 1].forEach(a => q.boxAt(arm, q.H * .75, q.D, a * (q.W / 2 - arm / 2), q.H * .375, 0, q.dark)); },
  sofaM: q => { const t = Math.min(.95, q.D * .6), cw = Math.min(1, q.W * .34), s = q.H * .5; q.boxAt(q.W - cw, s, t, -cw / 2, s / 2, -q.D / 2 + t / 2, q.base); q.boxAt(cw, s, q.D, q.W / 2 - cw / 2, s / 2, 0, q.base); q.boxAt(q.W, q.H, .22, 0, q.H / 2, -q.D / 2 + .11, q.dark); [-1, 1].forEach(a => q.boxAt(.17, q.H * .75, t, a * (q.W / 2 - .085), q.H * .375, -q.D / 2 + t / 2, q.dark)); },
  lamp: q => { q.cyl(q.W * .35, .03, 0, .015, 0, q.black); q.cyl(.012, q.H - .3, 0, (q.H - .3) / 2, 0, q.black); q.cyl(q.W / 2, .3, 0, q.H - .15, 0, new q.T.MeshStandardMaterial({ color: '#fff1c9', emissive: '#ffdf94', emissiveIntensity: .6 })); },
  bunk: q => { [.35, q.H - .4].forEach(y => { q.boxAt(q.W, .1, q.D, 0, y, 0, q.base); q.boxAt(q.W - .08, .15, q.D - .08, 0, y + .12, 0, q.white); q.boxAt(.5, .08, .3, 0, y + .23, -q.D / 2 + .25, q.light); }); legs4(q, q.W, q.D, q.H, 0, 0, q.dark, .07); q.boxAt(.03, .25, q.D * .6, q.W / 2 - .02, q.H - .12, -q.D * .18, q.base); for (let y = .25; y < q.H - .3; y += .28) q.boxAt(.03, .03, .35, q.W / 2 + .01, y, q.D * .33, q.dark); },
  mirror: q => { q.boxAt(q.W, q.H, .04, 0, q.H / 2, 0, q.base).rotation.x = -.1; q.boxAt(q.W - .06, q.H - .06, .01, 0, q.H / 2, .025, q.mat('#cfe0ea')).rotation.x = -.1; },
  deskM: q => { q.boxAt(q.W, .03, q.D, 0, q.H - .015, 0, q.base); [-1, 1].forEach(a => { q.boxAt(.08, q.H - .05, .08, a * q.W * .36, q.H / 2, 0, q.black); q.boxAt(.07, .03, q.D * .9, a * q.W * .36, .015, 0, q.black); }); q.boxAt(q.W * .44, .36, .03, 0, q.H + .3, -q.D * .32, q.black); q.cyl(.02, .15, 0, q.H + .07, -q.D * .32, q.black); },
  deskL: q => { const t = Math.min(.65, q.D * .5, q.W * .5); q.boxAt(q.W, .04, t, 0, q.H - .02, -q.D / 2 + t / 2, q.base); q.boxAt(t, .04, q.D - t, -q.W / 2 + t / 2, q.H - .02, t / 2, q.base); legs4(q, q.W, t, q.H - .04, 0, -q.D / 2 + t / 2, q.dark); [.04, t - .04].forEach(x => q.boxAt(.04, q.H - .04, .04, -q.W / 2 + x, (q.H - .04) / 2, q.D / 2 - .04, q.dark)); q.boxAt(.5, .32, .03, q.W * .17, q.H + .25, -q.D / 2 + .12, q.black); },
  rack: q => { legs4(q, q.W, q.D, q.H, 0, 0, q.dark, .035); const st = (q.H - .15) / 4; for (let i = 0; i < 5; i++) q.boxAt(q.W, .03, q.D, 0, .1 + i * st, 0, q.base); [[-.25, 0], [.2, 1], [-.1, 2], [.25, 3]].forEach(([x, i]) => q.boxAt(q.W * .35, .25, q.D * .7, x * q.W, .24 + i * st, 0, q.mat(i % 2 ? '#e4ddd2' : '#cbb59a'))); },
  wtower: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base); drum3(q, q.W * .32, q.H * .27, '#4f5a65'); drum3(q, q.W * .32, q.H * .75, '#4f5a65'); q.boxAt(q.W * .9, .08, .01, 0, q.H * .51, q.D / 2 + .005, q.dark); },
  robot: q => { q.boxAt(q.W, q.H, q.D * .5, 0, q.H / 2, -q.D * .25, q.base); q.cyl(Math.min(q.W * .42, q.D * .35), .09, 0, .05, q.D * .14, q.mat('#dfe3e6')); },
  treadmill: q => { q.boxAt(q.W, .15, q.D * .88, 0, .08, q.D * .06, q.base); q.boxAt(q.W * .7, .01, q.D * .78, 0, .16, q.D * .06, q.mat('#6b7178')); [-1, 1].forEach(a => q.boxAt(.05, q.H, .06, a * (q.W / 2 - .04), q.H / 2, -q.D * .42, q.dark)); q.boxAt(q.W, .25, .08, 0, q.H - .12, -q.D * .43, q.base); },
  bike: q => { q.boxAt(q.W, .05, .08, 0, .03, -q.D * .36, q.dark); q.boxAt(q.W * .8, .05, .08, 0, .03, q.D * .45, q.dark); q.boxAt(.08, .1, q.D * .85, 0, .15, .03, q.base); q.cyl(.23, .06, 0, .32, -q.D * .25, q.base).rotation.z = Math.PI / 2; q.boxAt(.05, q.H - .3, .05, 0, .3 + (q.H - .3) / 2, -q.D * .3, q.dark); q.boxAt(q.W * .9, .04, .05, 0, q.H - .05, -q.D * .26, q.black); q.boxAt(.05, .65, .05, 0, .5, q.D * .2, q.dark); q.boxAt(.24, .07, .28, 0, .85, q.D * .2, q.black); },
  cattower: q => { q.boxAt(q.W, .05, q.D, 0, .025, 0, q.base); q.cyl(.05, q.H, -q.W * .2, q.H / 2, -q.D * .16, q.light); q.cyl(.05, q.H * .6, q.W * .22, q.H * .3, q.D * .2, q.light); q.cyl(q.W * .28, .06, -q.W * .2, q.H - .03, -q.D * .16, q.base); q.boxAt(q.W * .5, .3, q.D * .5, q.W * .2, q.H * .6, q.D * .15, q.base); q.cyl(q.W * .24, .05, -q.W * .2, q.H * .38, -q.D * .1, q.base); },
  kidset: q => { q.boxAt(q.W, .04, q.D, 0, q.H - .02, 0, q.base); legs4(q, q.W, q.D, q.H - .04, 0, 0, q.white, .05); [-1, 1].forEach(a => { const x = a * q.W * .24; q.boxAt(.28, .04, .28, x, .28, q.D / 2 + .08, q.light); q.boxAt(.28, .26, .03, x, .42, q.D / 2 + .21, q.light); legs4(q, .28, .28, .27, x, q.D / 2 + .08, q.white, .03); }); }
};
