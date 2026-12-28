/* ========== 가구 목록 ========== */
const CATS = { all: '전체', living: '거실', bed: '침실', kitchen: '주방/식당', chair: '의자', door: '중문', study: '서재', storage: '수납', appl: '가전', etc: '욕실/기타' };
const CATALOG = [
  { kind: 'sofa3', cat: 'living', name: '3인 소파', w: 2100, d: 900, h: 800, color: '#cbb59a' },
  { kind: 'sofa2', cat: 'living', name: '2인 소파', w: 1600, d: 850, h: 800, color: '#cbb59a' },
  { kind: 'sofa1', cat: 'living', name: '1인 소파', w: 850, d: 850, h: 800, color: '#b9a48a' },
  { kind: 'sofaL', cat: 'living', name: '코너 소파', w: 2600, d: 1800, h: 800, color: '#a9b3a0' },
  { kind: 'ctable', cat: 'living', name: '거실 테이블', w: 1200, d: 600, h: 400, color: '#8a6a4f' },
  { kind: 'tv', cat: 'living', name: 'TV장', w: 1800, d: 450, h: 450, color: '#6f5643' },
  { kind: 'walltv', cat: 'living', name: '벽걸이 TV 55인치', w: 1240, d: 60, h: 720, color: '#1f2328', inch: 55, kw: '티비 텔레비전 tv 벽걸이' },
  { kind: 'rug', cat: 'living', name: '러그', w: 2000, d: 1400, h: 10, color: '#e4ddd2' },
  { kind: 'bedK', cat: 'bed', name: '킹 침대', w: 1800, d: 2100, h: 450, color: '#eee6d8' },
  { kind: 'bedQ', cat: 'bed', name: '퀸 침대', w: 1600, d: 2050, h: 450, color: '#eee6d8' },
  { kind: 'bedSS', cat: 'bed', name: '슈퍼싱글 침대', w: 1100, d: 2050, h: 450, color: '#e6ebef' },
  { kind: 'bedS', cat: 'bed', name: '싱글 침대', w: 1000, d: 2000, h: 450, color: '#e6ebef' },
  { kind: 'night', cat: 'bed', name: '협탁', w: 450, d: 400, h: 550, color: '#9c7b5e' },
  { kind: 'vanity', cat: 'bed', name: '화장대', w: 1000, d: 450, h: 750, color: '#d9c4a8' },
  { kind: 'ward3', cat: 'bed', name: '옷장 (3자)', w: 900, d: 600, h: 2100, color: '#e3d7c6' },
  { kind: 'ward4', cat: 'bed', name: '옷장 (4자)', w: 1200, d: 600, h: 2100, color: '#e3d7c6' },
  { kind: 'dine4', cat: 'kitchen', name: '4인 식탁', w: 1400, d: 800, h: 750, color: '#b08a64' },
  { kind: 'dine6', cat: 'kitchen', name: '6인 식탁', w: 1800, d: 900, h: 750, color: '#b08a64' },
  { kind: 'dineR', cat: 'kitchen', name: '원형 식탁', w: 1000, d: 1000, h: 750, color: '#c29a72' },
  { kind: 'fridge', cat: 'kitchen', name: '양문형 냉장고', w: 912, d: 920, h: 1800, color: '#d9dcdf' },
  { kind: 'kimchi', cat: 'kitchen', name: '김치냉장고', w: 900, d: 750, h: 900, color: '#d4d8dc' },
  { kind: 'island', cat: 'kitchen', name: '아일랜드 식탁', w: 1800, d: 900, h: 900, color: '#ecebe7' },
  { kind: 'desk', cat: 'study', name: '책상', w: 1200, d: 600, h: 740, color: '#b89b78' },
  { kind: 'chair', cat: 'study', name: '책상 의자', w: 600, d: 600, h: 900, color: '#5b6b7a' },
  { kind: 'shelf', cat: 'study', name: '책장', w: 800, d: 300, h: 1800, color: '#9b7b5c' },
  { kind: 'piano', cat: 'study', name: '피아노', w: 1500, d: 600, h: 1200, color: '#3a3f44' },
  { kind: 'drawer', cat: 'storage', name: '서랍장', w: 800, d: 450, h: 800, color: '#cdb79a' },
  { kind: 'cabinet', cat: 'storage', name: '수납장', w: 1000, d: 400, h: 900, color: '#c9c2b8' },
  { kind: 'hanger', cat: 'storage', name: '행거', w: 1200, d: 500, h: 1700, color: '#8d969e' },
  { kind: 'syshanger', cat: 'storage', name: '시스템 행거', w: 1600, d: 500, h: 2100, color: '#c9ccd0' },
  { kind: 'builtin', cat: 'storage', name: '선택형 붙박이장', w: 2400, d: 600, h: 2250, color: '#ece6dc' },
  { kind: 'washer', cat: 'appl', name: '세탁기', w: 686, d: 750, h: 990, color: '#eef0f2' },
  { kind: 'dryer', cat: 'appl', name: '건조기', w: 686, d: 750, h: 990, color: '#e4e7ea' },
  { kind: 'styler', cat: 'appl', name: '스타일러', w: 445, d: 585, h: 1850, color: '#4a4f55' },
  { kind: 'purifier', cat: 'appl', name: '공기청정기', w: 400, d: 400, h: 700, color: '#f4f5f6' },
  { kind: 'aircon', cat: 'appl', name: '스탠드 에어컨', w: 400, d: 400, h: 1900, color: '#f4f5f6' },
  { kind: 'plant', cat: 'etc', name: '화분', w: 400, d: 400, h: 1000, color: '#7aa077' },
  { kind: 'crib', cat: 'etc', name: '아기침대', w: 700, d: 1200, h: 900, color: '#f1e7d3' },
  { kind: 'doghouse', cat: 'etc', name: '강아지 집', w: 600, d: 500, h: 500, color: '#d9a46c' }
];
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

// ── 시험판 추가 제품 1: 식물 (Claude 작성)
CATS.plant = '식물'; CATS.deco = '조명/장식';
const FLAT = new Set(['rug', 'turf']); // 위에 가구를 올려도 되는 납작한 것
CATALOG.push(
  { kind: 'olive', cat: 'plant', name: '올리브나무', w: 900, d: 900, h: 1800, color: '#a9b894', kw: '화분 나무 식물' },
  { kind: 'ficus', cat: 'plant', name: '떡갈고무나무', w: 750, d: 750, h: 1700, color: '#6f9658', kw: '화분 나무 식물' },
  { kind: 'rubber', cat: 'plant', name: '고무나무', w: 650, d: 650, h: 1400, color: '#5d7d57', kw: '화분 나무 식물 벵갈' },
  { kind: 'areca', cat: 'plant', name: '아레카야자', w: 950, d: 950, h: 1700, color: '#8fae5e', kw: '화분 나무 식물 야자수' },
  { kind: 'monst', cat: 'plant', name: '몬스테라', w: 850, d: 850, h: 1050, color: '#6d9a5c', kw: '화분 식물' },
  { kind: 'sansev', cat: 'plant', name: '산세베리아', w: 350, d: 350, h: 900, color: '#8aa27a', kw: '화분 식물 스투키' },
  { kind: 'topiary', cat: 'plant', name: '둥근 볼트리', w: 550, d: 550, h: 1300, color: '#7d9f5b', kw: '화분 나무 식물 토피어리 율마' },
  { kind: 'maplep', cat: 'plant', name: '단풍나무 화분', w: 1000, d: 1000, h: 1900, color: '#cf8d4d', kw: '화분 나무 식물 발코니' },
  { kind: 'xmas', cat: 'plant', name: '크리스마스트리', w: 1100, d: 1100, h: 1900, color: '#5f8a5c', kw: '나무 성탄 트리' },
  { kind: 'planter', cat: 'plant', name: '화분 파티션', w: 1200, d: 320, h: 1150, color: '#c9ab86', kw: '식물 가림막 화단 플랜터' },
  { kind: 'pshelf', cat: 'plant', name: '식물 선반', w: 900, d: 350, h: 1250, color: '#b08a64', kw: '화분 받침 베란다 정원' },
  { kind: 'vase', cat: 'plant', name: '꽃병', w: 250, d: 250, h: 450, color: '#e9e4da', elev: 750, kw: '꽃 화병 식탁 위' },
  { kind: 'hangp', cat: 'plant', name: '행잉 화분', w: 400, d: 400, h: 900, color: '#8fae5e', elev: 1350, kw: '걸이 식물 천장' },
  { kind: 'turf', cat: 'plant', name: '인조잔디', w: 1800, d: 1200, h: 25, color: '#86a562', kw: '발코니 베란다 잔디 매트' }
);
const leafTop = (q, n, L, w, off) => { let o = ''; const cx = q.w / 2, cy = q.d / 2, r = q.m / 2; for (let i = 0; i < n; i++) { const a = i * 137.5 + (off || 0), k = r * L * (1 - .35 * (i / n)); o += `<ellipse cx="${cx + k / 2}" cy="${cy}" rx="${k / 2}" ry="${r * w}" fill="${i % 2 ? q.color : shade(q.color, .18)}" ${q.L} stroke-opacity=".45" transform="rotate(${a} ${cx} ${cy})"/>`; } return o; };
const bushTop = q => { let o = ''; const r = q.m / 2; for (let i = 0; i < 9; i++) { const a = i * .698, k = r * .58; o += `<circle cx="${q.w / 2 + Math.cos(a) * k}" cy="${q.d / 2 + Math.sin(a) * k}" r="${r * .4}" fill="${i % 2 ? q.color : shade(q.color, .15)}" ${q.L} stroke-opacity=".4"/>`; } return o + `<circle cx="${q.w / 2}" cy="${q.d / 2}" r="${r * .5}" fill="${shade(q.color, .25)}"/>`; };
Object.assign(ICON2, {
  olive: bushTop, topiary: bushTop, maplep: bushTop, ficus: q => leafTop(q, 11, 1, .2), rubber: q => leafTop(q, 11, 1, .17, 20), monst: q => leafTop(q, 8, 1, .26), sansev: q => q.C(q.w / 2, q.d / 2, q.m / 2, '#e7e2d8') + leafTop(q, 9, .8, .09),
  areca: q => leafTop(q, 15, 1, .08), xmas: q => leafTop(q, 18, 1, .1) + `<circle cx="${q.w / 2}" cy="${q.d / 2}" r="${q.m * .06}" fill="#e8c14e"/>`, vase: q => q.C(q.w / 2, q.d / 2, q.m * .3, q.color) + leafTop({ ...q, color: '#e6b3ba' }, 7, 1, .16), hangp: q => leafTop(q, 14, 1, .1) + q.C(q.w / 2, q.d / 2, q.m * .22, '#f1eee8'),
  planter: q => { let o = q.R(0, 0, q.w, q.d, q.color, 15, 1.2); const n = Math.max(2, Math.round(q.w / 230)); for (let i = 0; i < n; i++) o += `<circle cx="${q.w * (i + .5) / n}" cy="${q.d / 2}" r="${q.d * .38}" fill="${i % 2 ? '#86a562' : '#9bb679'}" ${q.L} stroke-opacity=".4"/>`; return o; },
  pshelf: q => { let o = q.R(0, 0, q.w, q.d, q.color, 15, 1.2); for (let i = 0; i < 3; i++) o += `<circle cx="${q.w * (i + .5) / 3}" cy="${q.d / 2}" r="${q.d * .3}" fill="#8fae5e" ${q.L} stroke-opacity=".4"/>`; return o; },
  turf: q => { let o = q.R(0, 0, q.w, q.d, q.color, 10, 1); for (let i = 0; i < 40; i++) { const x = (i * 0.618 % 1) * (q.w - 60) + 20, y = (i * 0.414 % 1) * (q.d - 70) + 50; o += q.ln(x, y, x + 14, y - 34, .28); } return o; }
});
const pot2 = (q, k) => pot3(q, Math.min(q.W, q.D) * (k || .24), Math.min(.4, q.H * .24), '#e7e2d8');
Object.assign(MODEL3, {
  olive: q => growTree3(q, 'olive', 2, Math.min(q.W, q.D) * .24, .36), topiary: q => growTree3(q, 'ball', 2, Math.min(q.W, q.D) * .3, .32, '#8d8a84'), maplep: q => growTree3(q, 'maple', 2, Math.min(q.W, q.D) * .24, .36, '#8d8a84'),
  xmas: q => { growTree3(q, 'xmas', 1, Math.min(q.W, q.D) * .2, .26, '#b08a64'); const r = rng3(9), R = Math.min(q.W, q.D) / 2, C = ['#c0392b', '#d9b45a', '#e9e4da']; for (let i = 0; i < 26; i++) { const f = (i + .5) / 26, a = i * 2.4, y = q.H * (.27 + .62 * f), k = R * (1 - f) * .86 + .03; q.ball(.026 + r() * .01, Math.cos(a) * k, y, Math.sin(a) * k, matPaint(C[i % 3], .2)); } for (let i = 0; i < 24; i++) { const f = i / 24, a = i * 1.9 + 1, y = q.H * (.27 + .62 * f), k = R * (1 - f) * .9 + .03; q.ball(.011, Math.cos(a) * k, y, Math.sin(a) * k, q.glow('#ffcf7a', 2.2)); } q.ball(.05, 0, q.H - .03, 0, q.glow('#ffd66b', 1.6)); },
  ficus: q => { pot2(q); const ph = Math.min(.4, q.H * .24), R = Math.min(q.W, q.D) / 2, r = rng3(4), wood = q.wood('#7a6350'), l = []; [[0, 0, 1], [.05, .7, .86], [-.05, .4, .74]].forEach(([x, z, k], b) => { const top = q.H * k - R * .3, bx = x * 2.2, bz = (z - .35) * .22; q.tube([[x * .5, ph * .9, 0], [bx * .6, (ph + top) / 2, bz * .5], [bx, top, bz]], .014, wood); for (let i = 0; i < 13; i++) { const f = i / 12, y = ph + (top - ph) * (.38 + .62 * f); l.push([[bx * f, y, bz * f], i * 2.4 + b, .85 - f * .55 + r() * .25, R * (.72 + r() * .16), R * .46]); } }); leaves3(q, 'ficus', q.color, l, .8); },
  rubber: q => { pot2(q); const ph = Math.min(.4, q.H * .24), R = Math.min(q.W, q.D) / 2, r = rng3(6), l = []; [-1, 0, 1].forEach(b => { const top = q.H * (.92 - Math.abs(b) * .14); q.tube([[0, ph * .9, 0], [b * R * .3, top, b * .04]], .012, q.wood('#7a6350')); for (let i = 0; i < 12; i++) { const f = i / 11; l.push([[b * R * .3 * f, ph + (top - ph - R * .4) * (.15 + .85 * f), b * .04 * f], i * 2.4 + b, .95 - f * .7, R * (.66 + r() * .12), R * .3]); } }); leaves3(q, 'oval', q.color, l, .6); },
  areca: q => { pot2(q, .2); const ph = Math.min(.4, q.H * .24), R = Math.min(q.W, q.D) / 2, r = rng3(8), l = [], stem = q.paint('#a9b05e'); for (let i = 0; i < 17; i++) { const a = i * 2.4, k = i / 17, h = (q.H - ph) * (.28 + .2 * (1 - k)), lean = .05 + k * .1, x = Math.cos(a) * lean, z = Math.sin(a) * lean; q.tube([[x * .4, ph * .9, z * .4], [x, ph + h, z]], .008, stem); l.push([[x, ph + h - .04, z], a, .12 + k * .5, (q.H - ph - h) * 1.18, R * .62]); } const lm = leaves3(q, 'palm', q.color, l, 1.5); lm.scale.set(.58, 1, .58); },
  monst: q => { pot2(q, .26); const ph = Math.min(.4, q.H * .3), R = Math.min(q.W, q.D) / 2, r = rng3(3), l = [], stem = q.paint('#6f8f52'); for (let i = 0; i < 13; i++) { const a = i * 2.4, k = i / 13, rr = R * (.18 + .42 * k), y = q.H * (.92 - k * .5), x = Math.cos(a) * rr, z = Math.sin(a) * rr; q.tube([[0, ph * .9, 0], [x * .45, ph + (y - ph) * .65, z * .45], [x, y, z]], .007, stem); l.push([[x, y, z], a, 1.05 + r() * .3, R * .62, R * .62]); } leaves3(q, 'monstera', q.color, l, .9); },
  sansev: q => { const R = Math.min(q.W, q.D) / 2, ph = q.H * .3; pot3(q, R * .9, ph, '#d8cfc0'); const r = rng3(2), l = []; for (let i = 0; i < 17; i++) { const a = i * 2.4, k = Math.sqrt(i / 17) * R * .5; l.push([[Math.cos(a) * k, ph * .85, Math.sin(a) * k], a, .03 + k * .8, (q.H - ph * .85) * (.62 + r() * .38), R * .3]); } leaves3(q, 'blade', q.color, l, .08); },
  vase: q => { const R = Math.min(q.W, q.D) / 2, r = rng3(5); q.loft([[0, R * .42, R * .42], [q.H * .14, R * .6, R * .6], [q.H * .3, R * .4, R * .4], [q.H * .4, R * .3, R * .3], [q.H * .43, R * .36, R * .36], [q.H * .42, R * .28, R * .28], [q.H * .3, .01, .01]], 0, 0, 0, matPaint(q.color, .3), 36); const C = ['#f3d6da', '#fbf6ee', '#e6a9b0']; for (let i = 0; i < 11; i++) { const a = i * 2.4, k = R * (.15 + .65 * Math.sqrt(i / 11)), y = q.H * (.92 - .22 * (i / 11)); q.tube([[0, q.H * .38, 0], [Math.cos(a) * k, y, Math.sin(a) * k]], .003, q.paint('#6f8f52')); const b = q.ball(R * (.2 + r() * .06), Math.cos(a) * k, y, Math.sin(a) * k, q.mat(C[i % 3])); b.scale.y = .72; } leaves3(q, 'oval', '#8fae6e', [...Array(9)].map((_, i) => [[0, q.H * .42, 0], i * .7, .7, R * .9, R * .32]), .5); },
  hangp: q => { const R = Math.min(q.W, q.D) / 2, y = q.H * .5; q.tube([[0, q.H, 0], [0, y + q.H * .2, 0]], .004, q.black); [0, 2.09, 4.19].forEach(a => q.tube([[0, y + q.H * .2, 0], [Math.cos(a) * R * .5, y, Math.sin(a) * R * .5]], .003, q.black)); q.loft([[y - .15, R * .25, R * .25], [y - .1, R * .44, R * .44], [y, R * .52, R * .52], [y - .01, R * .46, R * .46], [y - .02, .001, .001]], 0, 0, 0, q.paint('#f1eee8'), 32); const r = rng3(7), l = []; for (let i = 0; i < 46; i++) l.push([[Math.cos(i * 2.4) * R * .3, y - .02, Math.sin(i * 2.4) * R * .3], i * 2.4, .25 + r() * .7, q.H * (.28 + r() * .34), R * .13]); const lm = leaves3(q, 'oval', q.color, l, 2.3); lm.scale.set(.5, 1, .5); },
  planter: q => { const h = q.H * .42; q.boxAt(q.W, h, q.D, 0, h / 2, 0, q.base); q.boxAt(q.W - .05, .01, q.D - .05, 0, h + .003, 0, q.mat('#4d3b2c')); const n = Math.max(2, Math.round(q.W / .26)); for (let i = 1; i < n * 2; i++) q.boxAt(.005, h - .02, .004, -q.W / 2 + q.W * i / (n * 2), h / 2, q.D / 2 + .001, q.dark); for (let i = 0; i < n; i++) { const t = treeMesh('shrub', 1 + i % 2, i % 2 ? '#93b16c' : '#7f9f5e'), s = (q.H - h) / .85; t.scale.set(Math.min(s, q.D / 1.35), s, Math.min(s, q.D / 1.4)); t.position.set(-q.W / 2 + q.W * (i + .5) / n, h - .04, 0); t.rotation.y = i * 1.7; q.g.add(t); } },
  pshelf: q => { const ys = [.12, .44, .74]; [-1, 1].forEach(a => { q.boxAt(.03, q.H * .8, .03, a * (q.W / 2 - .02), q.H * .4, -q.D / 2 + .03, q.base); q.boxAt(.03, q.H * .8, .03, a * (q.W / 2 - .02), q.H * .4, q.D / 2 - .03, q.base); }); const kinds = ['ball', 'shrub', 'bush2', 'ball', 'shrub', 'shrub', 'ball', 'shrub', 'bush2']; ys.forEach((k, j) => { const y = q.H * k; q.boxAt(q.W, .022, q.D, 0, y, 0, q.base); for (let i = 0; i < 3; i++) { const x = q.W * ((i + .5) / 3 - .5), r = Math.min(.09, q.W * .1), h = .13; q.loft([[y + .011, r * .75, r * .75], [y + h, r, r], [y + h, r * .85, r * .85], [y + h - .015, .001, .001]], x, 0, 0, q.mat(['#e7e2d8', '#c98f6b', '#a8b0a4'][(i + j) % 3]), 24); const kd = kinds[j * 3 + i], t = treeMesh(kd, 1 + i % 2), s = q.H * .24 / TREE3[kd].h * (kd === 'ball' ? 1.1 : .9), sx = Math.min(s, q.D * .5 / (TREE3[kd].rx * 1.15)); t.scale.set(sx, s, sx); t.position.set(x, y + h - .03, 0); q.g.add(t); } }); },
  turf: q => { q.boxAt(q.W, .012, q.D, 0, .006, 0, q.paint('#6f8b50')); const im = mt3('turf' + q.color, { map: tex3('grass', 512, 512, [1.7, 1.7], drawGrass), roughness: 1 }), p = q.put(new q.T.PlaneGeometry(q.W, q.D).rotateX(-Math.PI / 2), 0, .014, 0, im), uv = p.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * q.W, uv.getY(i) * q.D); const l = [], r = rng3(12), n = Math.min(900, q.W * q.D * 420 | 0); for (let i = 0; i < n; i++) l.push([[(r() - .5) * (q.W - .02), .012, (r() - .5) * (q.D - .02)], r() * 6.28, r() * .5, .028 + r() * .016, .008]); leaves3(q, 'oval', '#93b06b', l, .4); }
});

// ── 시험판 추가 제품 2: 조명·장식 (Claude 작성)
CATALOG.push(
  { kind: 'pendant', cat: 'deco', name: '펜던트 조명', w: 450, d: 450, h: 700, color: '#e8dcc6', elev: 1600, kw: '등 전등 식탁등' },
  { kind: 'pendant3', cat: 'deco', name: '식탁 3등 조명', w: 1100, d: 220, h: 800, color: '#2f3236', elev: 1500, kw: '등 전등 펜던트' },
  { kind: 'ceill', cat: 'deco', name: '거실 천장등', w: 1200, d: 600, h: 90, color: '#ffffff', elev: 2200, kw: '등 전등 LED' },
  { kind: 'tlamp', cat: 'deco', name: '탁상 스탠드', w: 280, d: 280, h: 480, color: '#efe6d6', elev: 550, kw: '등 협탁 조명 무드등' },
  { kind: 'arcl', cat: 'deco', name: '아크 스탠드', w: 1100, d: 400, h: 1900, color: '#2f3236', kw: '등 장스탠드 조명' },
  { kind: 'curtain', cat: 'deco', name: '커튼 (암막)', w: 2400, d: 160, h: 2250, color: '#cfc4b3', kw: '창문 가림' },
  { kind: 'sheerc', cat: 'deco', name: '쉬폰 커튼', w: 2400, d: 120, h: 2250, color: '#ffffff', kw: '창문 속커튼' },
  { kind: 'blind', cat: 'deco', name: '우드 블라인드', w: 1600, d: 70, h: 1400, color: '#b98f64', elev: 850, kw: '창문 가림' },
  { kind: 'rollb', cat: 'deco', name: '롤스크린', w: 1600, d: 70, h: 1500, color: '#e4ddd0', elev: 750, kw: '창문 가림 블라인드' },
  { kind: 'frame1', cat: 'deco', name: '벽 액자', w: 700, d: 35, h: 900, color: '#b08a64', elev: 1000, kw: '그림 포스터' },
  { kind: 'frame3', cat: 'deco', name: '액자 3개 세트', w: 1500, d: 35, h: 600, color: '#2f3236', elev: 1200, kw: '그림 포스터' },
  { kind: 'clockw', cat: 'deco', name: '벽시계', w: 350, d: 45, h: 350, color: '#f4f1ea', elev: 1600, kw: '시계' },
  { kind: 'mirrorw', cat: 'deco', name: '원형 벽거울', w: 700, d: 40, h: 700, color: '#b08a64', elev: 1150, kw: '거울' },
  { kind: 'shelfwl', cat: 'deco', name: '벽 선반', w: 900, d: 220, h: 300, color: '#b98f64', elev: 1400, kw: '선반 소품' },
  { kind: 'slatp', cat: 'deco', name: '우드 슬랫 파티션', w: 1200, d: 70, h: 2200, color: '#b98f64', kw: '가벽 칸막이 가림막' },
  { kind: 'fishtank', cat: 'deco', name: '어항 (받침장)', w: 900, d: 400, h: 1250, color: '#4a4038', kw: '수족관 물고기' },
  { kind: 'firep', cat: 'deco', name: '전기 벽난로', w: 1200, d: 330, h: 1000, color: '#f3f0ea', kw: '난로 콘솔' }
);
const wave2 = q => { let p = `M0 ${q.d / 2}`; const n = Math.max(6, Math.round(q.w / 110)), s = q.w / n; for (let i = 0; i < n; i++) p += `q${s / 2} ${(i % 2 ? 1 : -1) * q.d * .8} ${s} 0`; return `<path d="${p}" fill="none" stroke="${shade(q.color, -.25)}" stroke-width="${Math.max(18, q.d * .22)}" stroke-linecap="round"/><path d="${p}" fill="none" stroke="${q.color}" stroke-width="${Math.max(10, q.d * .14)}" stroke-linecap="round"/>`; };
const lampTop = (q, r) => q.C(q.w / 2, q.d / 2, r, '#fff1cf') + q.C(q.w / 2, q.d / 2, r * .45, '#ffdf9a');
Object.assign(ICON2, {
  pendant: q => lampTop(q, q.m * .49), tlamp: q => lampTop(q, q.m * .49), clockw: q => q.R(0, 0, q.w, q.d, q.dk, 10, 1.2), curtain: wave2, sheerc: wave2,
  pendant3: q => q.R(0, q.d * .4, q.w, q.d * .2, q.color, 10) + [.17, .5, .83].map(k => q.C(q.w * k, q.d / 2, q.d * .46, '#ffe9b8')).join(''),
  ceill: q => q.R(0, 0, q.w, q.d, '#fff6df', 30, 1.3) + q.R(q.w * .06, q.d * .1, q.w * .88, q.d * .8, '#ffeec2', 20),
  arcl: q => q.C(q.w - q.d * .5, q.d / 2, q.d * .42, q.color) + q.ln(q.w - q.d * .5, q.d / 2, q.d * .5, q.d / 2, .8) + q.C(q.d * .5, q.d / 2, q.d * .46, '#ffe9b8'),
  blind: q => q.R(0, 0, q.w, q.d, q.color, 6, 1.2) + q.ln(0, q.d * .5, q.w, q.d * .5, .4), rollb: q => q.R(0, 0, q.w, q.d, q.color, 30, 1.2),
  frame1: q => q.R(0, 0, q.w, q.d, q.color, 4, 1.2), frame3: q => [0, .345, .69].map(k => q.R(q.w * k, 0, q.w * .31, q.d, q.color, 4, 1.2)).join(''), mirrorw: q => q.R(0, 0, q.w, q.d, q.color, 4, 1.2) + q.R(q.w * .05, q.d * .5, q.w * .9, q.d * .5, '#cfe0e6', 2),
  shelfwl: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.3) + q.C(q.w * .2, q.d * .5, q.d * .3, '#8fae5e') + q.R(q.w * .5, q.d * .2, q.w * .25, q.d * .5, '#e4ddd2', 4),
  slatp: q => { let o = q.R(0, q.d * .3, q.w, q.d * .4, q.dk, 4); const n = Math.max(4, Math.round(q.w / 75)); for (let i = 0; i < n; i++) o += q.R(q.w * (i + .25) / n, 0, q.w / n * .5, q.d, q.color, 3, 1); return o; },
  fishtank: q => q.R(0, 0, q.w, q.d, q.color, 12, 1.3) + q.R(q.w * .04, q.d * .08, q.w * .92, q.d * .84, '#9fd0df', 8) + q.R(q.w * .3, q.d * .4, 90, 34, '#e8833a', 17) + q.R(q.w * .62, q.d * .6, 80, 30, '#f0c14b', 15),
  firep: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.3) + q.R(q.w * .2, q.d * .55, q.w * .6, q.d * .45, '#3a3532', 6) + q.R(q.w * .3, q.d * .7, q.w * .4, q.d * .18, '#f08a3c', 20)
});
const pic3 = (q, w, h, x, y, k) => { // 추상화 그림이 든 액자
  const z = -q.D / 2, d = q.D; [[w, .028, 0, h / 2 - .014], [w, .028, 0, -h / 2 + .014], [.028, h, w / 2 - .014, 0], [.028, h, -w / 2 + .014, 0]].forEach(([a, b, c, e]) => q.boxAt(a, b, d, x + c, y + e, 0, q.wood(q.color), .003)); q.boxAt(w - .05, h - .05, .008, x, y, z + d * .45, q.mat('#fbf9f4'));
  const f = z + d * .45 + .006, iw = w - .05, ih = h - .05, S = [['#c98f6b', '#e9d3b8', '#5f7386'], ['#8d9a7b', '#e6dcc8', '#b9785a'], ['#d9b45a', '#dfe3df', '#4a5560']][k % 3];
  q.boxAt(iw * .72, ih * .3, .004, x, y - ih * .22, f, q.mat(S[1]), .001); const c1 = q.cyl(iw * .2, .004, x + iw * .1, y + ih * .12, f + .002, q.mat(S[0])); c1.rotation.x = Math.PI / 2; const c2 = q.cyl(iw * .13, .004, x - iw * .15, y - ih * .02, f + .005, q.mat(S[2])); c2.rotation.x = Math.PI / 2; };
const cloth3 = (q, x0, x1, fold, m, top) => { // 주름진 천
  const w = x1 - x0, n = Math.max(3, Math.round(w / fold)), sg = n * 10, g = new q.T.PlaneGeometry(w, top - .02, sg, 6), p = g.attributes.position, amp = q.D * .34; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / w + .5, v = p.getY(i) / (top - .02) + .5, a = u * n * 2 * Math.PI; p.setZ(i, Math.sin(a + Math.sin(u * 9) * .5) * amp * (1.05 - .25 * v)); p.setX(i, p.getX(i) + Math.sin(a * 2) * fold * .06); } g.computeVertexNormals(); return q.put(g, (x0 + x1) / 2, .02 + (top - .02) / 2, 0, m); };
const rod3 = q => { const y = q.H - .025; const r = q.cyl(.014, q.W, 0, y, 0, q.metal('#8d8579')); r.rotation.z = Math.PI / 2; [-1, 1].forEach(a => q.ball(.025, a * q.W / 2, y, 0, q.metal('#8d8579'))); };
const dbl = (q, key, o) => mt3(key, { side: q.T.DoubleSide, ...o });
const bulb3 = (q, r, x, y, z) => { const b = q.ball(r, x, y, z, q.glow('#ffe2ae', 2)); b.castShadow = false; };
const fire3 = (q, w, x, y, z) => { const r = rng3(5); for (let i = 0; i < 16; i++) { const f = q.cone(.022 + r() * .014, .001, .1 + r() * .16, x + (r() - .5) * w, y, z + (r() - .5) * .05, q.glow(['#ff7a1e', '#ffb03a', '#ff5a14'][i % 3], 2.4)); f.position.y += f.geometry.parameters.height / 2; f.castShadow = false; } };
Object.assign(MODEL3, {
  pendant: q => { const h = Math.min(q.H * .42, .32), R = Math.min(q.W, q.D) / 2; q.tube([[0, h, 0], [0, q.H, 0]], .004, q.black); q.cyl(.05, .02, 0, q.H - .01, 0, q.black); q.loft([[0, R, R], [h * .45, R * .9, R * .9], [h * .85, R * .42, R * .42], [h, R * .1, R * .1]].slice(0, 4), 0, 0, 0, dbl(q, 'pd' + q.color, { color: q.color, roughness: .8, emissive: '#ffcf85', emissiveIntensity: .18 }), 48); bulb3(q, .05, 0, h * .4, 0); },
  pendant3: q => { q.boxAt(q.W, .03, .05, 0, q.H - .015, 0, q.base); [-.36, 0, .36].forEach((k, i) => { const x = q.W * k, y = [.05, .16, .05][i], R = Math.min(.1, q.D * .46); q.tube([[x, y + .24, 0], [x, q.H - .02, 0]], .003, q.black); q.cone(R, R * .32, .2, x, y + .13, 0, dbl(q, 'pt' + q.color, { color: q.color, roughness: .5 })); bulb3(q, .035, x, y + .05, 0); }); },
  ceill: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, .02); const m = q.boxAt(q.W * .94, .01, q.D * .88, 0, .002, 0, q.glow('#fff2d6', 1.6), .004); m.castShadow = false; },
  tlamp: q => { const R = Math.min(q.W, q.D) / 2; q.loft([[0, R * .5, R * .5], [.015, R * .52, R * .52], [q.H * .12, R * .42, R * .42], [q.H * .28, R * .5, R * .5], [q.H * .46, R * .2, R * .2], [q.H * .52, .012, .012]], 0, 0, 0, matPaint('#c9b9a4', .3), 36); q.loft([[q.H * .5, R, R], [q.H, R * .68, R * .68]], 0, 0, 0, dbl(q, 'tl' + q.color, { color: q.color, emissive: '#ffd08a', emissiveIntensity: .5, roughness: .9 }), 40); bulb3(q, .035, 0, q.H * .7, 0); },
  arcl: q => { const x0 = q.W / 2 - .17, x1 = -q.W / 2 + .19, P = []; for (let i = 0; i <= 18; i++) { const t = i / 18, a = t * Math.PI * .92; P.push([x0 + (x1 - x0) * (1 - Math.cos(a)) / 2 * 1.02, Math.min(q.H - .02, .04 + (q.H - .06) * Math.pow(Math.sin(Math.min(a, Math.PI / 2 + (a - Math.PI / 2) * .42)), .8)), 0]); } q.tube(P, .012, q.metal('#8d8f92')); q.cyl(.16, .05, x0, .025, 0, matMarble()); const e = P[P.length - 1]; q.loft([[e[1] - .2, .18, .18], [e[1] - .1, .15, .15], [e[1], .03, .03]].slice(0, 3), e[0], 0, 0, dbl(q, 'ar' + q.color, { color: q.color, roughness: .45 }), 44); bulb3(q, .05, e[0], e[1] - .15, 0); },
  curtain: q => { rod3(q); const m = dbl(q, 'cu' + q.color, { color: q.color, roughness: 1 }), k = Math.min(.3, .75 / q.W + .06); [-1, 1].forEach(a => cloth3(q, a < 0 ? -q.W / 2 : q.W / 2 - q.W * k, a < 0 ? -q.W / 2 + q.W * k : q.W / 2, .085, m, q.H - .03)); },
  sheerc: q => { rod3(q); cloth3(q, -q.W / 2, q.W / 2, .1, q.sheer(q.color), q.H - .03).castShadow = false; },
  blind: q => { q.boxAt(q.W, .05, q.D * .8, 0, q.H - .025, 0, q.base); const n = Math.min(42, Math.max(6, Math.round(q.H / .045))); for (let i = 0; i < n; i++) q.boxAt(q.W - .01, .004, .046, 0, .03 + (q.H - .09) * i / (n - 1), 0, q.base, .001).rotation.x = .5; [-.35, 0, .35].forEach(k => q.boxAt(.018, q.H - .06, .003, q.W * k, q.H / 2, .026, q.light, .001)); q.boxAt(q.W, .02, .04, 0, .01, 0, q.base); },
  rollb: q => { const r = q.cyl(.03, q.W, 0, q.H - .032, 0, q.base); r.rotation.z = Math.PI / 2; q.boxAt(q.W - .02, q.H - .05, .004, 0, (q.H - .05) / 2 + .01, .024, q.fab(q.color), .001); q.boxAt(q.W - .02, .022, .012, 0, .012, .024, q.white); q.tube([[q.W / 2 - .02, q.H - .05, .034], [q.W / 2 - .02, q.H * .35, .034]], .002, q.white); },
  frame1: q => pic3(q, q.W, q.H, 0, q.H / 2, 0), frame3: q => [0, 1, 2].forEach(i => pic3(q, q.W * .31, q.H, (i - 1) * q.W * .345, q.H / 2, i)),
  clockw: q => { const R = Math.min(q.W, q.H) / 2, y = q.H / 2, z = q.D / 2; const t = (r, h, zz, m) => { const c = q.cyl(r, h, 0, y, zz, m); c.rotation.x = Math.PI / 2; }; t(R, q.D, 0, q.wood('#a98563')); t(R * .92, .004, z, q.base); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = q.boxAt(.007, i % 3 ? .02 : .036, .004, Math.sin(a) * R * .78, y + Math.cos(a) * R * .78, z + .003, q.black, .001); b.rotation.z = -a; } [[.55, 1.05, .009], [.7, -1.05, .006]].forEach(([l, a, w]) => { const b = q.boxAt(w, R * l, .004, Math.sin(a) * R * l / 2, y + Math.cos(a) * R * l / 2, z + .007, q.black, .001); b.rotation.z = -a; }); t(.012, .016, z + .004, q.black); },
  mirrorw: q => { const R = Math.min(q.W, q.H) / 2, r = q.put(new q.T.TorusGeometry(R - .014, .014, 14, 64), 0, q.H / 2, 0, q.wood(q.color)); r.scale.set(q.W / 2 / R, q.H / 2 / R, 1); const c = q.cyl(R - .014, .01, 0, q.H / 2, 0, q.mirror()); c.rotation.x = Math.PI / 2; },
  shelfwl: q => { q.boxAt(q.W, .028, q.D, 0, .014, 0, q.base); [-.36, .36].forEach(k => q.boxAt(.02, .003, q.D * .8, q.W * k, -.001, 0, q.black)); books3(q, -q.W * .08, q.W * .2, .028, 0, q.D * .8, q.H * .8, rng3(3)); q.loft([[.028, .035, .035], [.08, .055, .055], [.15, .025, .025], [.19, .032, .032]], q.W * .36, 0, 0, q.paint('#c98f6b'), 28); q.loft([[.028, .045, .045], [.11, .055, .055], [.11, .045, .045], [.1, .001, .001]], -q.W * .34, 0, 0, q.mat('#e7e2d8'), 26); const t = treeMesh('shrub', 2, '#8fae6e'); t.scale.setScalar(Math.min(.2, q.H * .6)); t.position.set(-q.W * .34, .09, 0); q.g.add(t); },
  slatp: q => { q.boxAt(q.W, .05, q.D, 0, .025, 0, q.dark); q.boxAt(q.W, .05, q.D, 0, q.H - .025, 0, q.dark); const n = Math.min(40, Math.max(4, Math.round(q.W / .075))); for (let i = 0; i < n; i++) q.boxAt(.032, q.H - .1, q.D * .85, -q.W / 2 + q.W * (i + .5) / n, q.H / 2, 0, q.base, .004); },
  fishtank: q => { const s = q.H * .56, h = q.H - s; const b = { ...q, H: s }; fronts3(b, { rows: [[1, 2, 'd']] }); const x = q.W / 2, z = q.D / 2; q.boxAt(q.W - .02, .05, q.D - .02, 0, s + .03, 0, q.mat('#c8b594')); q.boxAt(q.W - .03, h * .78, q.D - .03, 0, s + .02 + h * .4, 0, mt3('water', { color: '#a9dbe6', transparent: true, opacity: .32, roughness: .05, depthWrite: false })).castShadow = false; [[q.W, .005, 0, z], [q.W, .005, 0, -z], [.005, q.D, x, 0], [.005, q.D, -x, 0]].forEach(([w, d, a, c]) => q.boxAt(w, h - .04, d, a, s + (h - .04) / 2, c, q.glass(), .001)); q.boxAt(q.W, .04, q.D, 0, q.H - .02, 0, q.black); const g = q.boxAt(q.W * .9, .006, q.D * .5, 0, q.H - .043, 0, q.glow('#eaf6ff', 1.6)); g.castShadow = false; const r = rng3(4), l = []; for (let i = 0; i < 26; i++) l.push([[(r() - .5) * q.W * .85, s + .05, (r() - .5) * q.D * .5 - .04], r() * 6.3, .1 + r() * .25, h * (.3 + r() * .4), .035]); leaves3(q, 'blade', '#6fa04e', l, .5); [['#f0803a', -.22, .4, .08], ['#f4c14d', .2, .55, 0], ['#f0803a', .05, .3, -.05], ['#e9e9ee', -.08, .62, .05]].forEach(([c, a, y, zz], i) => { const f = q.ball(.03, q.W * a, s + h * y, zz, q.paint(c)); f.scale.set(1.25, .62, .35); const t = q.cone(.022, .002, .035, q.W * a + (i % 2 ? .048 : -.048), s + h * y, zz, q.paint(c)); t.rotation.z = i % 2 ? Math.PI / 2 : -Math.PI / 2; t.scale.z = .25; }); q.ball(.05, q.W * .3, s + .08, 0, q.mat('#8b857b')).scale.y = .7; },
  firep: q => { const ow = q.W * .6, oh = q.H * .56; [-1, 1].forEach(a => { q.boxAt((q.W - ow) / 2, q.H - .05, q.D - .04, a * (ow + (q.W - ow) / 2) / 2, (q.H - .05) / 2, 0, q.base); q.boxAt((q.W - ow) / 2 * .62, q.H * .66, .014, a * (ow + (q.W - ow) / 2) / 2, q.H * .48, q.D / 2 - .016, q.base); }); q.boxAt(ow + .01, q.H - .05 - oh, q.D - .04, 0, oh + (q.H - .05 - oh) / 2, 0, q.base); q.boxAt(q.W + .0, .05, q.D, 0, q.H - .025, 0, q.base, .01); q.boxAt(ow, oh, .03, 0, oh / 2, -q.D / 2 + .05, q.paint('#2a2624')); q.boxAt(ow, .03, q.D - .05, 0, .015, 0, q.paint('#2a2624')); [[-.12, .3], [.1, -.25], [0, .05]].forEach(([k, r], i) => { const c = q.cyl(.03, ow * .55, ow * k, .06 + (i === 2 ? .05 : 0), .02, q.wood('#5a4030')); c.rotation.set(0, r, Math.PI / 2, 'YXZ'); }); fire3(q, ow * .55, 0, .07, .02); q.boxAt(ow, oh, .004, 0, oh / 2, q.D / 2 - .05, q.glass(), .001); }
});

// ── 시험판 추가 제품 3: 거실·침실·수납·가전 (Claude 작성)
CATALOG.push(
  { kind: 'sofaR', cat: 'living', name: '리클라이너 소파 3인', w: 2150, d: 1000, h: 1000, color: '#8a6a52', kw: '가죽 소파 전동' },
  { kind: 'sofabed', cat: 'living', cat2: 'bed', name: '소파베드', w: 2000, d: 950, h: 850, color: '#9aa7a0', kw: '접이식 침대' },
  { kind: 'daybed', cat: 'living', cat2: 'bed', name: '데이베드', w: 2050, d: 900, h: 750, color: '#d8cfc0', kw: '침대 소파' },
  { kind: 'pouf', cat: 'living', cat2: 'chair', name: '푸프 스툴', w: 550, d: 550, h: 400, color: '#c9a184', kw: '의자 발받침' },
  { kind: 'ctbl2', cat: 'living', name: '네스트 테이블', w: 1000, d: 700, h: 420, color: '#b98f64', kw: '거실 테이블 겹치는' },
  { kind: 'sidec', cat: 'living', name: 'ㄷ자 사이드 테이블', w: 500, d: 350, h: 600, color: '#b98f64', kw: '소파 테이블 노트북' },
  { kind: 'bedH', cat: 'bed', name: '호텔식 침대 (협탁 포함)', w: 2600, d: 2150, h: 450, color: '#cbbfae', kw: '퀸 침대 헤드보드' },
  { kind: 'bedSt', cat: 'bed', name: '수납 침대 (퀸)', w: 1600, d: 2050, h: 500, color: '#d6cab8', kw: '서랍 침대' },
  { kind: 'wardS', cat: 'bed', cat2: 'storage', name: '슬라이딩 옷장', w: 1800, d: 650, h: 2200, color: '#ece7dd', kw: '장롱 미닫이' },
  { kind: 'dressing', cat: 'bed', name: '전신거울 화장대', w: 1200, d: 450, h: 1500, color: '#d6b890', kw: '화장대 거울' },
  { kind: 'glassc', cat: 'storage', cat2: 'kitchen', name: '유리 장식장', w: 800, d: 400, h: 1800, color: '#a98563', kw: '그릇장 진열장' },
  { kind: 'bookf', cat: 'storage', cat2: 'study', name: '전면 책장', w: 900, d: 300, h: 1100, color: '#ecdfc8', kw: '아이 책꽂이' },
  { kind: 'hallst', cat: 'storage', name: '현관 벤치 수납', w: 1000, d: 400, h: 1800, color: '#c9ab86', kw: '옷걸이 신발' },
  { kind: 'dryrack', cat: 'storage', cat2: 'etc', name: '빨래 건조대', w: 1500, d: 600, h: 1050, color: '#d7dbde', kw: '빨래 널이' },
  { kind: 'hamper', cat: 'storage', cat2: 'etc', name: '빨래 바구니', w: 450, d: 350, h: 600, color: '#d9cbb4', kw: '세탁 바구니' },
  { kind: 'oventw', cat: 'appl', cat2: 'kitchen', name: '빌트인 오븐장', w: 600, d: 600, h: 2200, color: '#e6e2da', kw: '키큰장 전자레인지' },
  { kind: 'winec', cat: 'appl', cat2: 'kitchen', name: '와인 냉장고', w: 550, d: 600, h: 1450, color: '#35393d', kw: '와인셀러' },
  { kind: 'dehum', cat: 'appl', name: '제습기', w: 380, d: 280, h: 620, color: '#f2f2ef', kw: '습기' },
  { kind: 'fan', cat: 'appl', name: '선풍기', w: 380, d: 380, h: 1000, color: '#f2f2ef', kw: '써큘레이터' },
  { kind: 'cooler', cat: 'appl', cat2: 'kitchen', name: '정수기 (스탠드)', w: 300, d: 400, h: 1150, color: '#f2f2ef', kw: '냉온수기' },
  { kind: 'desktop', cat: 'appl', cat2: 'study', name: 'PC·모니터 세트', w: 700, d: 350, h: 500, color: '#2f3236', elev: 740, kw: '컴퓨터 책상 위' }
);
Object.assign(ICON2, {
  sofaR: q => q.R(0, 0, q.w, q.d, q.dk, 90, 1.4) + [0, 1, 2].map(i => q.R(q.w * .1 + q.w * .8 / 3 * i + 8, q.d * .2, q.w * .8 / 3 - 16, q.d * .5, q.color, 50) + q.R(q.w * .1 + q.w * .8 / 3 * i + 20, q.d * .73, q.w * .8 / 3 - 40, q.d * .24, q.lt, 40)).join(''),
  sofabed: q => q.R(0, 0, q.w, q.d, q.dk, 60, 1.4) + [0, 1].map(i => q.R(q.w * .06 + q.w * .44 * i + 5, q.d * .2, q.w * .44 - 10, q.d * .76, q.color, 40)).join('') + q.R(q.w * .1, q.d * .06, q.w * .2, q.d * .2, q.lt, 40) + q.R(q.w * .7, q.d * .06, q.w * .2, q.d * .2, q.lt, 40),
  daybed: q => q.R(0, 0, q.w, q.d, '#b98f64', 20, 1.4) + q.R(q.w * .03, q.d * .06, q.w * .94, q.d * .9, q.color, 50) + [.08, .4, .72].map(k => q.R(q.w * k, q.d * .06, q.w * .2, q.d * .24, q.lt, 40)).join(''),
  pouf: q => q.C(q.w / 2, q.d / 2, q.m * .49, q.color) + q.C(q.w / 2, q.d / 2, q.m * .08, q.dk),
  ctbl2: q => q.C(q.w - q.d * .32, q.d * .66, q.d * .32, q.lt) + q.C(q.d * .47, q.d * .49, q.d * .47, q.color), sidec: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.3),
  bedH: q => q.R(0, 0, q.w, q.d * .055, q.dk, 10, 1.3) + [0, q.w - q.w * .17].map(x => q.R(x, q.d * .06, q.w * .17, q.d * .2, '#b98f64', 8, 1.2) + q.C(x + q.w * .085, q.d * .15, q.w * .045, '#fff1cf')).join('') + q.R(q.w * .19, q.d * .055, q.w * .62, q.d * .945, '#fbfaf6', 30, 1.4) + q.R(q.w * .19, q.d * .36, q.w * .62, q.d * .64, q.color, 24) + [.225, .515].map(k => q.R(q.w * k, q.d * .09, q.w * .26, q.d * .17, '#fff', 50)).join(''),
  bedSt: q => q.R(0, 0, q.w, q.d, '#b98f64', 16, 1.4) + q.R(q.w * .03, q.d * .06, q.w * .94, q.d * .92, '#fbfaf6', 30) + q.R(q.w * .03, q.d * .38, q.w * .94, q.d * .6, q.color, 24) + [.08, .53].map(k => q.R(q.w * k, q.d * .09, q.w * .39, q.d * .17, '#fff', 50)).join('') + q.ln(0, q.d * .62, q.w * .03, q.d * .62, .8) + q.ln(q.w * .97, q.d * .62, q.w, q.d * .62, .8),
  wardS: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.4) + q.R(0, q.d * .86, q.w * .52, q.d * .07, q.dk, 2) + q.R(q.w * .48, q.d * .93, q.w * .52, q.d * .07, q.dk, 2) + q.ln(q.w * .04, q.d * .42, q.w * .96, q.d * .42, .5),
  dressing: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.3) + q.R(q.w * .6, 0, q.w * .4, q.d * .12, '#cfe0e6', 4) + q.C(q.w * .3, q.d * .5, q.d * .16, q.lt),
  glassc: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.4) + q.R(q.w * .06, q.d * .12, q.w * .88, q.d * .78, '#dbe9ed', 4) + q.ln(q.w / 2, q.d * .9, q.w / 2, q.d, .8),
  bookf: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.4) + [0, 1, 2, 3].map(i => q.R(q.w * (.05 + .235 * i), q.d * .45, q.w * .2, q.d * .4, ['#e6a27c', '#8fb0c9', '#f0cf7a', '#9dbb8b'][i], 6)).join(''),
  hallst: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.4) + q.R(q.w * .04, q.d * .28, q.w * .92, q.d * .66, '#e4ddd0', 24) + [.2, .4, .6, .8].map(k => q.C(q.w * k, q.d * .13, 14, q.dk)).join(''),
  dryrack: q => q.R(0, 0, q.w, q.d, '#ffffff', 10, 1.2) + [.1, .26, .42, .58, .74, .9].map(k => q.ln(0, q.d * k, q.w, q.d * k, .6)).join('') + q.R(q.w * .12, q.d * .18, q.w * .22, q.d * .3, '#e9b9a4', 6) + q.R(q.w * .5, q.d * .5, q.w * .28, q.d * .3, '#a9c3d3', 6),
  hamper: q => q.R(0, 0, q.w, q.d, q.color, 60, 1.4) + q.R(q.w * .1, q.d * .12, q.w * .8, q.d * .76, '#f6f3ec', 40),
  oventw: q => q.R(0, 0, q.w, q.d, q.color, 6, 1.4) + q.R(q.w * .06, q.d * .88, q.w * .88, q.d * .12, '#2f3236', 3) + q.ln(0, 0, q.w, q.d, .3) + q.ln(q.w, 0, 0, q.d, .3),
  winec: q => q.R(0, 0, q.w, q.d, q.color, 10, 1.4) + [.25, .5, .75].map(k => q.C(q.w * k, q.d * .5, q.w * .09, '#7c2f3a')).join(''),
  dehum: q => q.R(0, 0, q.w, q.d, q.color, 40, 1.4) + [.3, .42, .54, .66].map(k => q.ln(q.w * .2, q.d * k, q.w * .8, q.d * k, .5)).join(''),
  fan: q => q.C(q.w / 2, q.d / 2, q.m * .36, q.dk) + q.R(0, q.d * .5, q.w, q.d * .22, q.color, 40, 1.3), cooler: q => q.R(0, 0, q.w, q.d, q.color, 24, 1.4) + q.R(q.w * .2, q.d * .7, q.w * .6, q.d * .22, '#3a4147', 10),
  desktop: q => q.R(q.w * .02, q.d * .06, q.w * .7, q.d * .12, q.color, 6, 1.3) + q.R(q.w * .06, q.d * .6, q.w * .5, q.d * .3, q.dk, 10) + q.R(q.w * .76, 0, q.w * .24, q.d, q.color, 8, 1.3) + q.C(q.w * .65, q.d * .75, q.d * .08, q.dk)
});
const drawersFront = (q, x, w, y, h, z, n, m) => { for (let i = 0; i < n; i++) { q.boxAt(w - .006, h / n - .006, .018, x, y + h / n * (i + .5), z, m || q.base, .003); q.boxAt(Math.min(.14, w * .35), .01, .016, x, y + h / n * (i + 1) - .035, z + .016, q.metal('#a9a39a')); } };
const cups3 = (q, y, w, d, k) => { const r = rng3(k), C = ['#f3efe7', '#cdd8d6', '#c98f6b', '#e4d3b8']; const n = Math.max(2, Math.floor(w / .15)); for (let i = 0; i < n; i++) { const x = -w / 2 + w * (i + .5) / n, c = q.paint(C[r() * 4 | 0]); if (r() < .4) for (let j = 0; j < 4; j++) q.cyl(.05, .006, x, y + .005 + j * .009, 0, c); else q.loft([[y, .022, .022], [y + .05, .038, .038], [y + .09, .042, .042], [y + .085, .036, .036], [y + .02, .001, .001]], x, 0, (r() - .5) * d * .3, c, 22); } };
Object.assign(MODEL3, {
  sofaR: q => { const arm = q.W * .085, w = (q.W - 2 * arm) / 3, s = q.H * .45; q.boxAt(q.W - .04, s * .7, q.D * .82, 0, .04 + s * .35, -q.D * .06, q.dark, .03); [-1, 1].forEach(a => { q.soft(arm + .02, q.H * .6, q.D * .84, a * (q.W / 2 - arm / 2), .03 + q.H * .3, -q.D * .05, q.base, .06, .012); }); for (let i = 0; i < 3; i++) { const x = -q.W / 2 + arm + w * (i + .5); q.soft(w - .012, .2, q.D * .56, x, s, q.D * .03, q.base, .06, .022); q.soft(w - .02, q.H * .4, .2, x, s + q.H * .24, -q.D * .28, q.base, .07, .03).rotation.x = -.18; q.soft(w * .8, q.H * .18, .15, x, q.H - .1, -q.D * .38, q.base, .06, .02).rotation.x = -.1; q.soft(w - .02, s * .72, .1, x, .06 + s * .4, q.D * .36, q.base, .04, .014); } const b = q.boxAt(.012, .05, .09, q.W / 2 + .001, q.H * .38, q.D * .1, q.metal()); b.castShadow = false; },
  sofabed: q => { const s = q.H * .48; legs3s(q, q.W, q.D, .12, 0, 0); q.boxAt(q.W - .03, .06, q.D - .08, 0, .15, 0, q.wood('#8a6a4c')); for (let i = 0; i < 2; i++) { const w = (q.W - .02) / 2, x = (i - .5) * w; q.soft(w - .012, s - .16, q.D * .78, x, .17 + (s - .16) / 2, q.D * .09, q.base, .05, .016); q.soft(w - .012, q.H * .56, .17, x, s + q.H * .2, -q.D / 2 + .13, q.base, .06, .02).rotation.x = -.16; for (let a = -1; a < 2; a++) q.ball(.012, x + a * w * .28, s + q.H * .26, -q.D / 2 + .235, q.dark); } [-1, 1].forEach(a => { const b = q.cyl(.085, q.D * .66, a * (q.W / 2 - .1), s + .1, q.D * .08, q.dark); b.rotation.x = Math.PI / 2; }); },
  daybed: q => { const w = q.wood('#b98f64'), y = q.H * .3; legs3s(q, q.W, q.D, y, 0, 0, w); q.boxAt(q.W, .07, q.D, 0, y, 0, w); q.boxAt(q.W, .05, .035, 0, q.H - .025, -q.D / 2 + .02, w); const n = Math.round(q.W / .16); for (let i = 0; i <= n; i++) q.cyl(.009, q.H - y, -q.W / 2 + .03 + (q.W - .06) * i / n, (q.H + y) / 2, -q.D / 2 + .02, w); [-1, 1].forEach(a => { q.boxAt(.035, .05, q.D * .8, a * (q.W / 2 - .02), q.H * .82, -q.D * .1, w); q.boxAt(.035, q.H * .82 - y, .035, a * (q.W / 2 - .02), (q.H * .82 + y) / 2, q.D * .28, w); }); q.soft(q.W - .1, .18, q.D - .09, 0, y + .12, .02, q.base, .05, .016); [-.33, 0, .33].forEach((k, i) => q.soft(q.W * .29, .34, .15, q.W * k, y + .36, -q.D / 2 + .15, i === 1 ? q.fab(tint3(q.color)) : q.base, .06, .03).rotation.x = -.15); pillow3(q, .4, q.W * .28, y + .34, .02, '#c98f6b', -.3); },
  pouf: q => { const a = q.W / 2, b = q.D / 2, h = q.H; q.loft([[0, a * .82, b * .82], [h * .12, a * .95, b * .95], [h * .45, a, b], [h * .8, a * .95, b * .95], [h * .96, a * .74, b * .74], [h, a * .4, b * .4], [h * .985, .001, .001]], 0, 0, 0, q.base, 44); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, c = Math.cos(t), s = Math.sin(t); q.tube([[c * a * .955, h * .14, s * b * .955], [c * a * 1.002, h * .45, s * b * 1.002], [c * a * .955, h * .8, s * b * .955], [c * a * .75, h * .963, s * b * .75], [c * a * .06, h * .992, s * b * .06]], .004, q.dark); } q.cyl(.03, .012, 0, h * .995, 0, q.dark); },
  ctbl2: q => { const t = (r, h, x, z, m) => { q.loft([[h - .03, r - .02, r - .02], [h - .015, r, r], [h, r, r], [h, .001, .001]], x, 0, z, m, 56); for (let i = 0; i < 3; i++) { const a = i * 2.094 + .5; q.tube([[x + Math.cos(a) * r * .62, h - .03, z + Math.sin(a) * r * .62], [x + Math.cos(a) * r * .84, .012, z + Math.sin(a) * r * .84]], .011, q.black); } }; const R = Math.min(q.D * .47, q.W * .34), r = Math.min(q.D * .32, q.W * .24); t(R, q.H, -q.W / 2 + R, -q.D / 2 + R, q.base); t(r, q.H * .74, q.W / 2 - r, q.D / 2 - r, matMarble()); q.boxAt(.2, .025, .15, -q.W / 2 + R, q.H + .013, -q.D / 2 + R, q.paint('#5f7386'), .003).rotation.y = .4; q.loft([[q.H, .03, .03], [q.H + .05, .05, .05], [q.H + .05, .042, .042], [q.H + .015, .001, .001]], -q.W / 2 + R * 1.4, 0, -q.D / 2 + R * 1.3, q.paint('#e7e2d8'), 24); },
  sidec: q => { q.boxAt(q.W, .024, q.D, 0, q.H - .012, 0, q.base); const x = -q.W / 2 + .02; [-1, 1].forEach(a => { const z = a * (q.D / 2 - .03); q.boxAt(.022, q.H - .024, .022, x, q.H / 2 - .012, z, q.black, .003); q.boxAt(q.W - .02, .02, .022, 0, .01, z, q.black, .003); }); q.boxAt(.022, .02, q.D - .06, x, .01, 0, q.black, .003); q.loft([[q.H, .03, .03], [q.H + .08, .038, .038], [q.H + .08, .032, .032], [q.H + .01, .001, .001]], q.W * .22, 0, 0, q.paint('#e7e2d8'), 24); },
  bedH: q => { const mw = Math.min(q.W * .62, 1.85), hb = Math.max(1.1, q.H * 2.4), nw = (q.W - mw) / 2 - .05; const n = Math.max(4, Math.round(q.W / .33)); q.boxAt(q.W, hb, .04, 0, hb / 2, -q.D / 2 + .02, q.wood('#8a6a4c')); for (let i = 0; i < n; i++) q.soft(q.W / n - .008, hb - .3, .07, -q.W / 2 + q.W * (i + .5) / n, hb / 2 + .14, -q.D / 2 + .075, q.base, .03, .01); const ph = Math.max(.16, q.H - .26); q.boxAt(mw, ph * .7, q.D - .14, 0, ph * .65, .05, q.dark, .03); q.boxAt(mw * .86, ph * .35, q.D * .86, 0, ph * .17, .03, q.black); bedding3(q, 0, mw - .06, -q.D / 2 + .12, q.D - .16, ph, { mh: q.H - ph }); [-1, 1].forEach(a => { const x = a * (q.W / 2 - nw / 2 - .01), z = -q.D / 2 + .33, w = q.wood('#a98563'); q.boxAt(nw, .4, .42, x, .29, z, w); drawersFront(q, x, nw, .1, .38, z + .215, 2, w); q.loft([[.49, .06, .06], [.51, .06, .06], [.52, .012, .012], [.64, .012, .012]], x, 0, z - .03, q.metal('#c2a878'), 26); q.cone(.12, .08, .17, x, .72, z - .03, dbl(q, 'hl', { color: '#fff3dc', emissive: '#ffd08a', emissiveIntensity: .7, roughness: .9 })); }); },
  bedSt: q => { const w = q.wood('#b98f64'), ph = Math.max(.2, q.H - .2); q.boxAt(q.W, ph, q.D - .05, 0, ph / 2, .02, w); q.boxAt(q.W, Math.max(.95, q.H * 1.9), .06, 0, Math.max(.95, q.H * 1.9) / 2, -q.D / 2 + .03, w); q.boxAt(q.W * .94, .3, .06, 0, Math.max(.95, q.H * 1.9) - .2, -q.D / 2 + .08, q.base, .03); [-1, 1].forEach(a => [0, 1].forEach(i => { const z = -q.D * .1 + q.D * .3 * i + .08; q.boxAt(.016, ph - .05, q.D * .29, a * (q.W / 2 + .004), ph / 2 + .01, z, w, .003); q.boxAt(.014, .012, .16, a * (q.W / 2 + .018), ph - .07, z, q.metal('#a9a39a')); })); bedding3(q, 0, q.W - .06, -q.D / 2 + .1, q.D - .14, ph, { mh: q.H - ph }); },
  wardS: q => { q.boxAt(q.W, q.H, q.D - .06, 0, q.H / 2, -.03, q.base, .006); const n = Math.max(2, Math.round(q.W / .95)), w = q.W / n; for (let i = 0; i < n; i++) { const x = -q.W / 2 + w * (i + .5), z = q.D / 2 - (i % 2 ? .012 : .035); q.boxAt(w + .02, q.H - .08, .02, x, q.H / 2, z, q.base, .003); if (i % 2) q.boxAt(w - .06, q.H - .16, .004, x, q.H / 2, z + .012, q.mirror(), .001); [-1, 1].forEach(a => q.boxAt(.018, q.H - .08, .024, x + a * (w / 2), q.H / 2, z + .002, q.metal('#b9ab94'), .002)); } q.boxAt(q.W, .035, .07, 0, q.H - .018, q.D / 2 - .035, q.metal('#b9ab94'), .003); q.boxAt(q.W, .03, .07, 0, .015, q.D / 2 - .035, q.metal('#b9ab94'), .003); },
  dressing: q => { const h = Math.min(.74, q.H * .5), mw = q.W * .38, x = q.W / 2 - mw / 2; q.boxAt(q.W - mw, .03, q.D, -mw / 2, h - .015, 0, q.base); q.boxAt(q.W - mw - .02, .13, q.D - .03, -mw / 2, h - .095, 0, q.base); drawersFront(q, -mw / 2 - (q.W - mw) / 4 + .01, (q.W - mw) / 2 - .02, h - .155, .12, q.D / 2 - .008, 1); drawersFront(q, -mw / 2 + (q.W - mw) / 4 - .01, (q.W - mw) / 2 - .02, h - .155, .12, q.D / 2 - .008, 1); [-1, 1].forEach(a => q.cone(.012, .018, h - .15, -q.W / 2 + .05, (h - .15) / 2, a * (q.D / 2 - .06), q.base)); q.boxAt(mw, q.H, .035, x, q.H / 2, -q.D / 2 + .02, q.base); q.boxAt(mw - .05, q.H - .06, .006, x, q.H / 2, -q.D / 2 + .042, q.mirror(), .001); q.boxAt(mw, .24, q.D - .04, x, .12, .02, q.base); drawersFront(q, x, mw - .01, .02, .2, q.D / 2 - .002, 1); [[-.28, '#e6b3ba', .1], [-.2, '#d9c7ae', .07], [-.36, '#b7c0b0', .13]].forEach(([k, c, a]) => q.cyl(.018, a, q.W * k, h + a / 2, -q.D * .2, q.paint(c))); const st = Math.min(.44, h * .6); q.soft(.36, .08, .32, -mw / 2, st, q.D * .1, q.fab('#e4ddd0'), .035, .01); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => q.cyl(.01, st - .04, -mw / 2 + a * .14, (st - .04) / 2, q.D * .1 + b * .12, q.black)); },
  glassc: q => { const s = q.H * .26, t = .022; const b = { ...q, H: s }; fronts3(b, { rows: [[1, 2, 'd']], foot: .05 }); [-1, 1].forEach(a => q.boxAt(t, q.H - s, q.D - .02, a * (q.W / 2 - t / 2), (q.H + s) / 2, -.01, q.base)); q.boxAt(q.W, .03, q.D, 0, q.H - .015, 0, q.base); q.boxAt(q.W - .02, q.H - s, .012, 0, (q.H + s) / 2, -q.D / 2 + .008, q.light); const n = Math.max(2, Math.round((q.H - s) / .36)); for (let i = 0; i < n; i++) { const y = s + (q.H - s) * i / n; if (i) q.boxAt(q.W - .05, .008, q.D - .06, 0, y, -.01, q.glass(), .001); cups3(q, y + (i ? .005 : .001), q.W - .12, q.D, 11 + i); } [-1, 1].forEach(a => { const w = q.W / 2 - .006, x = a * q.W / 4; q.boxAt(w - .05, q.H - s - .1, .004, x, (q.H + s) / 2, q.D / 2 - .012, q.glass(), .001); [[w, .032, 0, (q.H - s) / 2 - .046], [w, .032, 0, -(q.H - s) / 2 + .018]].forEach(([p, h, c, e]) => q.boxAt(p, h, .02, x + c, (q.H + s) / 2 + e, q.D / 2 - .01, q.base, .003)); [-1, 1].forEach(e => q.boxAt(.028, q.H - s - .03, .02, x + e * (w / 2 - .014), (q.H + s) / 2 - .015, q.D / 2 - .01, q.base, .003)); q.boxAt(.01, .14, .016, a * .03, s + (q.H - s) * .4, q.D / 2 + .008, q.metal('#c2a878')); }); },
  bookf: q => { const n = 4, C = ['#e6a27c', '#8fb0c9', '#f0cf7a', '#9dbb8b', '#d58f9b', '#b9a5cf', '#f4efe4']; [-1, 1].forEach(a => q.boxAt(.024, q.H, q.D, a * (q.W / 2 - .012), q.H / 2, 0, q.base)); q.boxAt(q.W - .04, q.H - .06, .01, 0, q.H / 2, -q.D / 2 + .01, q.base); const r = rng3(6); for (let i = 0; i < n; i++) { const y = .06 + (q.H - .1) * i / n, z = q.D / 2 - .05 - q.D * .19 * i, h = (q.H - .1) / n; q.boxAt(q.W - .04, .012, .09, 0, y, z, q.base); q.boxAt(q.W - .04, .055, .01, 0, y + .03, z + .045, q.base); const m = Math.max(2, Math.round(q.W / .23)); for (let j = 0; j < m; j++) { const bh = h * (.78 + r() * .16); const b = q.boxAt((q.W - .08) / m * .86, bh, .012, -q.W / 2 + .04 + (q.W - .08) * (j + .5) / m, y + bh / 2 + .006, z - .012, q.paint(C[r() * 7 | 0]), .002); b.rotation.x = -.14; const c = q.boxAt((q.W - .08) / m * .5, bh * .16, .003, b.position.x, y + bh * .72, z - .012 + .006 - bh * .03, q.paint(C[r() * 7 | 0]), .001); c.rotation.x = -.14; } } },
  hallst: q => { const s = Math.min(.46, q.H * .27); q.boxAt(q.W, q.H, .025, 0, q.H / 2, -q.D / 2 + .013, q.base); for (let i = 1; i < 8; i++) q.boxAt(.004, q.H - s - .28, .004, -q.W / 2 + q.W * i / 8, s + (q.H - s - .28) / 2, -q.D / 2 + .026, q.dark, .001); q.boxAt(q.W, .028, q.D, 0, s - .05, 0, q.base); [-1, 0, 1].forEach(a => q.boxAt(.025, s - .06, q.D - .01, a * (q.W / 2 - .0125), (s - .06) / 2, 0, q.base)); q.boxAt(q.W - .03, .02, q.D - .02, 0, .05, 0, q.base); q.soft(q.W - .03, .06, q.D - .04, 0, s - .01, .01, q.fab('#e4ddd0'), .025, .006); q.boxAt(q.W, .025, q.D * .72, 0, q.H - .28, -q.D * .13, q.base); q.boxAt(q.W, .025, q.D * .72, 0, q.H - .013, -q.D * .13, q.base); [-1, 1].forEach(a => q.boxAt(.025, .26, q.D * .72, a * (q.W / 2 - .0125), q.H - .145, -q.D * .13, q.base)); [-.32, -.1, .12, .34].forEach(k => q.tube([[q.W * k, q.H - .4, -q.D / 2 + .03], [q.W * k, q.H - .42, -q.D / 2 + .08], [q.W * k, q.H - .38, -q.D / 2 + .09]], .007, q.black)); const c = q.soft(.36, .72, .09, -q.W * .32, q.H - .78, -q.D / 2 + .1, q.fab('#b98d6a'), .045, .01); c.scale.x = .85; q.soft(.26, .3, .09, q.W * .12, q.H - .6, -q.D / 2 + .1, q.leather('#5b4636'), .04, .01); [-.36, -.24, .14, .26].forEach((k, i) => { const x = q.W * k; q.soft(.085, .07, .25, x, .095, .02, q.leather(i < 2 ? '#e9e4da' : '#5b4636'), .03, .008); }); q.boxAt(q.W * .36, .17, q.D * .5, q.W * .24, q.H - .18, -q.D * .13, q.fab('#cdbfa6'), .015); },
  dryrack: q => { const m = q.metal('#cfd4d7'), y = q.H - .02, a = q.W / 2, b = q.D / 2; q.tube([[-a, y, -b], [a, y, -b], [a, y, b], [-a, y, b], [-a, y, -b]], .01, m); const n = 7; for (let i = 1; i < n; i++) q.tube([[-a, y, -b + q.D * i / n], [a, y, -b + q.D * i / n]], .004, m); [-1, 1].forEach(k => { q.tube([[k * (a - .22), y, -b], [k * (a - .22), .012, b * .9], [k * (a - .3), .012, b * .9]], .009, m); q.tube([[k * (a - .26), y, b], [k * (a - .26), .012, -b * .9]], .009, m); }); q.tube([[-(a - .22), .2, b * .72], [a - .22, .2, b * .72]], .006, m); [[-.33, '#e9b9a4', .3, 2, .5], [-.05, '#f3efe7', .26, 4, .62], [.28, '#a9c3d3', .34, 3, .55]].forEach(([k, c, w, i, h]) => { const z = -b + q.D * i / n; [-1, 1].forEach(s => q.boxAt(w, h * q.H * (s > 0 ? .9 : .75), .006, q.W * k, y - h * q.H * (s > 0 ? .45 : .375), z + s * .011, q.fab(c), .002)); q.boxAt(w, .012, .03, q.W * k, y + .005, z, q.fab(c), .005); }); },
  hamper: q => { const a = q.W / 2, b = q.D / 2, h = q.H; q.loft([[0, a * .84, b * .84, 0, 5], [h * .5, a * .93, b * .93, 0, 5], [h * .97, a, b, 0, 5], [h, a * .98, b * .98, 0, 5], [h, a * .9, b * .88, 0, 5], [h * .82, a * .86, b * .84, 0, 5]], 0, 0, 0, q.base, 44); q.loft([[h * .8, a * .87, b * .85, 0, 5], [h * .95, a * .7, b * .62, 0, 4], [h * 1.0, a * .3, b * .28, 0, 3], [h * .99, .001, .001]], 0, 0, 0, q.fab('#f6f3ec'), 40); [-1, 1].forEach(k => q.tube([[k * a * .98, h * .82, -.06], [k * (a + .02), h * .78, 0], [k * a * .98, h * .82, .06]], .01, q.leather('#8a6a4c'))); },
  oventw: q => { const z = q.D / 2; fronts3(q, { rows: [[.62, 1, 'r'], [.6, 1, 'x'], [.42, 1, 'x'], [.62, 1, 'd']], foot: .08, none: false }); const y0 = .08, H = q.H - .02 - y0, u = H / 2.26, a = y0 + .62 * u, b = a + .6 * u; [[a, .6 * u, 0], [b, .42 * u, 1]].forEach(([y, h, k]) => { q.boxAt(q.W - .02, h - .02, .03, 0, y + h / 2, z + .004, q.paint('#23272b'), .004); q.boxAt(q.W * .74, h * .56, .004, 0, y + h * .4, z + .02, q.paint('#3a4147'), .002); q.boxAt(q.W * .8, .018, .02, 0, y + h * .74, z + .04, q.metal('#c9cdd0')); q.boxAt(q.W * .2, .03, .003, 0, y + h * .87, z + .02, q.glow('#bfe4ff', .9), .001); if (!k) [-.3, .3].forEach(e => { const c = q.cyl(.018, .02, q.W * e, y + h * .87, z + .026, q.metal('#c9cdd0')); c.rotation.x = Math.PI / 2; }); }); },
  winec: q => { q.boxAt(q.W, q.H, q.D - .05, 0, q.H / 2, -.025, q.base, .012); q.boxAt(q.W - .06, q.H - .16, .006, 0, q.H / 2 + .02, q.D / 2 - .05, q.paint('#15181a'), .002); const n = Math.max(4, Math.round((q.H - .2) / .13)), m = Math.max(3, Math.floor((q.W - .1) / .1)); for (let i = 0; i < n; i++) { const y = .14 + (q.H - .24) * i / n; q.boxAt(q.W - .08, .014, .02, 0, y - .006, q.D / 2 - .035, q.wood('#b98f64'), .002); for (let j = 0; j < m; j++) { const c = q.cyl(.034, .024, (j - (m - 1) / 2) * (q.W - .1) / m, y + .042, q.D / 2 - .036, q.paint(['#4a1620', '#233a2a', '#5c2430', '#8a7a3a'][(i * 3 + j * 5) % 4])); c.rotation.x = Math.PI / 2; } } q.boxAt(q.W - .02, q.H - .04, .008, 0, q.H / 2, q.D / 2 - .008, q.glass(), .002); [[q.W, .04, 0, q.H - .02], [q.W, .06, 0, .03]].forEach(([w, h, x, y]) => q.boxAt(w, h, .024, x, y, q.D / 2 - .012, q.base, .004)); [-1, 1].forEach(a => q.boxAt(.03, q.H, .024, a * (q.W / 2 - .015), q.H / 2, q.D / 2 - .012, q.base, .004)); q.boxAt(.016, q.H * .5, .026, -q.W / 2 + .045, q.H / 2, q.D / 2 + .012, q.metal('#c9cdd0')); },
  dehum: q => { q.boxAt(q.W, q.H - .04, q.D, 0, q.H / 2 + .02, 0, q.base, .05); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { const c = q.cyl(.02, .02, a * q.W * .36, .02, b * q.D * .32, q.black); c.rotation.z = Math.PI / 2; }); for (let i = 0; i < 7; i++) q.boxAt(q.W * .66, .008, .006, 0, q.H * (.52 + i * .045), q.D / 2, q.paint('#b9bdbf'), .001); q.boxAt(q.W * .7, q.H * .24, .012, 0, q.H * .24, q.D / 2 - .002, q.paint('#dfe3e4'), .01); q.boxAt(q.W * .3, .004, q.D * .3, 0, q.H + .001, q.D * .12, q.black, .001); q.boxAt(.05, .012, .004, 0, q.H * .42, q.D / 2 + .002, q.glow('#8fd3ff', 1.4), .001); },
  fan: q => { const R = Math.min(q.W / 2, q.H * .24), y = q.H - R; q.loft([[0, q.W * .4, q.D * .4], [.018, q.W * .4, q.D * .4], [.035, .035, .035]], 0, 0, 0, q.base, 44); q.cyl(.014, y - .03, 0, (y - .03) / 2, 0, q.metal('#d5d8da')); const m = q.ball(.055, 0, y, -.03, q.base); m.scale.z = 1.5; [.045, -.0].forEach(z => { q.put(new q.T.TorusGeometry(R, .006, 10, 56), 0, y, .02 + z, q.base); for (let k = 1; k < 4; k++) q.put(new q.T.TorusGeometry(R * k / 4, .0016, 6, 44), 0, y, .02 + z + (z ? .015 : -.01), q.base); }); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12; q.tube([[Math.cos(a) * .03, y + Math.sin(a) * .03, .085], [Math.cos(a) * R * .7, y + Math.sin(a) * R * .7, .078], [Math.cos(a) * R, y + Math.sin(a) * R, .065]], .0014, q.base); } for (let i = 0; i < 5; i++) { const a = i * 1.2566, b = q.boxAt(R * .3, R * .78, .004, Math.sin(a) * R * .46, y + Math.cos(a) * R * .46, .04, mt3('fanb', { color: '#c4d8e0', transparent: true, opacity: .75, roughness: .2 }), .002); b.rotation.set(0, .35, -a, 'ZYX'); } const c = q.cyl(.03, .02, 0, y, .088, q.metal('#c9cdd0')); c.rotation.x = Math.PI / 2; },
  cooler: q => { const y = q.H * .72; q.boxAt(q.W, y, q.D, 0, y / 2, 0, q.base, .02); q.boxAt(q.W, q.H - y - .15, q.D, 0, q.H - (q.H - y - .15) / 2, 0, q.base, .02); q.boxAt(q.W, .17, q.D * .5, 0, y + .075, -q.D * .25, q.base, .01); q.boxAt(q.W * .8, .012, q.D * .44, 0, y + .004, q.D * .24, q.black, .003); [-.18, .18].forEach((k, i) => { q.cyl(.012, .05, q.W * k, y + .13, q.D * .18, q.metal()); q.boxAt(.05, .02, .003, q.W * k, y + .2, q.D / 2 + .001, q.glow(i ? '#ff9d7a' : '#8fd3ff', 1.3), .001); }); q.boxAt(q.W - .03, y * .8, .008, 0, y * .45, q.D / 2 + .001, q.base, .004); q.loft([[y + .012, .026, .026], [y + .09, .034, .034], [y + .09, .03, .03], [y + .02, .001, .001]], q.W * -.18, 0, q.D * .22, q.glass(), 20); },
  desktop: q => { const mw = q.W * .7, x = -q.W / 2 + mw / 2 + .005, mh = Math.min(q.H * .66, mw * .58), y = q.H - mh / 2, z = -q.D * .32; q.boxAt(mw, mh, .025, x, y, z, q.base, .006); const s = q.boxAt(mw - .02, mh - .025, .003, x, y + .004, z + .014, q.glow('#7fa8c9', .45), .001); s.castShadow = false; [['#e9eef2', -.2, .1, .34, .5], ['#c98f6b', .22, .18, .24, .3], ['#8fae9a', .22, -.2, .24, .26]].forEach(([c, a, b, w, h]) => { q.boxAt(mw * w, mh * h, .001, x + mw * a, y + mh * b * .6, z + .0165, q.glow(c, .35), .0004).castShadow = false; }); q.boxAt(.05, q.H - mh, .02, x, (q.H - mh) / 2 + .02, z - .015, q.base); q.boxAt(.24, .012, .17, x, .006, z, q.base); q.boxAt(mw * .74, .016, q.D * .32, x - .02, .009, q.D * .26, q.dark, .004); for (let i = 0; i < 4; i++) q.boxAt(mw * .7, .004, q.D * .055, x - .02, .019, q.D * (.15 + i * .073), q.paint('#4a4f55'), .001); const m = q.ball(.03, x + mw * .46, .012, q.D * .26, q.dark); m.scale.set(1, .6, 1.6); const tw = q.W * .24; q.boxAt(tw, q.H * .82, q.D, q.W / 2 - tw / 2, q.H * .41, 0, q.base, .008); q.boxAt(tw * .8, q.H * .7, .004, q.W / 2 - tw / 2, q.H * .42, q.D / 2 + .001, q.paint('#1b1e21'), .002); [.6, .28].forEach(k => { const t = q.put(new q.T.TorusGeometry(tw * .28, .005, 8, 36), q.W / 2 - tw / 2, q.H * k, q.D / 2 + .005, q.glow('#8fc7ff', 1.6)); t.castShadow = false; }); }
});
Object.assign(CLEAR2, { sofaR: { b: 550 }, sofabed: { b: 900 }, bedH: { l: 100, r: 100, b: 600 }, bedSt: { l: 550, r: 550, b: 600 }, wardS: { b: 600 }, dressing: { b: 700 }, glassc: { b: 500 }, bookf: { b: 500 }, hallst: { b: 600 }, dryrack: { b: 500 }, oventw: { b: 800 }, winec: { b: 600 }, cooler: { b: 500 } });

// ── 시험판 추가 제품 4: 욕실·발코니·아이·반려동물 (Claude 작성)
CATALOG.push(
  { kind: 'toiletP', cat: 'etc', name: '양변기', w: 400, d: 700, h: 780, color: '#ffffff', kw: '변기 욕실 화장실' },
  { kind: 'sinkP', cat: 'etc', name: '세면대 하부장', w: 800, d: 500, h: 850, color: '#c9ab86', kw: '욕실 화장실 세면기' },
  { kind: 'tubF', cat: 'etc', name: '독립형 욕조', w: 1600, d: 750, h: 580, color: '#ffffff', kw: '욕실 반신욕' },
  { kind: 'balset', cat: 'etc', cat2: 'chair', name: '발코니 테이블 세트', w: 1300, d: 650, h: 750, color: '#3b4248', kw: '베란다 티테이블 의자' },
  { kind: 'campch', cat: 'etc', cat2: 'chair', name: '캠핑 의자', w: 600, d: 650, h: 850, color: '#8d9a7b', kw: '베란다 접이식 의자' },
  { kind: 'stroller', cat: 'etc', name: '유모차', w: 550, d: 900, h: 1050, color: '#5f6b76', kw: '아기 현관' },
  { kind: 'bikeR', cat: 'etc', name: '자전거', w: 600, d: 1700, h: 1050, color: '#b9543f', kw: '현관 창고 로드' },
  { kind: 'tent', cat: 'etc', name: '아이 인디언 텐트', w: 1200, d: 1200, h: 1550, color: '#f1e8d8', kw: '놀이방 아이방 티피' },
  { kind: 'slide', cat: 'etc', name: '실내 미끄럼틀', w: 700, d: 1500, h: 1000, color: '#f2c14e', kw: '놀이방 아이방' },
  { kind: 'toybox', cat: 'etc', cat2: 'storage', name: '장난감 정리함', w: 900, d: 350, h: 800, color: '#ecdfc8', kw: '아이방 수납' },
  { kind: 'petbed', cat: 'etc', name: '반려동물 방석', w: 700, d: 550, h: 180, color: '#c9b79f', kw: '강아지 고양이 쿠션' },
  { kind: 'litter', cat: 'etc', name: '고양이 화장실', w: 550, d: 450, h: 450, color: '#eceae4', kw: '반려동물' },
  { kind: 'yoga', cat: 'etc', name: '짐볼·아령 세트', w: 750, d: 550, h: 550, color: '#a9bfd1', kw: '홈트 운동' }
);
Object.assign(ICON2, {
  toiletP: q => q.R(q.w * .04, 0, q.w * .92, q.d * .26, q.color, 30, 1.4) + `<ellipse cx="${q.w / 2}" cy="${q.d * .62}" rx="${q.w * .44}" ry="${q.d * .37}" fill="${q.color}" ${q.L} stroke-width="1.4"/><ellipse cx="${q.w / 2}" cy="${q.d * .64}" rx="${q.w * .28}" ry="${q.d * .25}" fill="#e3eef1" ${q.L} stroke-opacity=".5"/>`,
  sinkP: q => q.R(0, 0, q.w, q.d, '#fbfbf9', 12, 1.4) + q.R(q.w * .14, q.d * .24, q.w * .72, q.d * .64, '#e3eef1', 60) + q.R(q.w * .47, q.d * .06, q.w * .06, q.d * .3, '#aab1b5', 10),
  tubF: q => q.R(0, 0, q.w, q.d, q.color, q.d * .48, 1.5) + q.R(q.w * .06, q.d * .12, q.w * .88, q.d * .76, '#e3eef1', q.d * .38) + q.C(q.w * .5, q.d * .5, 24, '#aab1b5'),
  balset: q => q.R(0, q.d * .16, q.w * .3, q.d * .68, q.lt, 40, 1.3) + q.R(q.w * .7, q.d * .16, q.w * .3, q.d * .68, q.lt, 40, 1.3) + q.C(q.w / 2, q.d / 2, Math.min(q.w * .23, q.d * .48), q.color),
  campch: q => q.R(0, q.d * .08, q.w, q.d * .84, '#3b4248', 30, 1.3) + q.R(q.w * .12, q.d * .05, q.w * .76, q.d * .88, q.color, 60), petbed: q => q.R(0, 0, q.w, q.d, q.dk, q.d * .42, 1.4) + q.R(q.w * .14, q.d * .18, q.w * .72, q.d * .64, q.lt, q.d * .3),
  stroller: q => q.R(q.w * .14, q.d * .2, q.w * .72, q.d * .62, q.color, 90, 1.4) + q.R(q.w * .14, q.d * .2, q.w * .72, q.d * .26, q.dk, 80) + q.R(q.w * .08, 0, q.w * .84, q.d * .06, '#2f3236', 20) + [[.02, .74], [.86, .74], [0, .2], [.88, .2]].map(([x, y]) => q.R(q.w * x, q.d * y, q.w * .12, q.d * .2, '#2f3236', 20)).join(''),
  bikeR: q => q.R(q.w * .46, 0, q.w * .08, q.d * .38, '#2f3236', 20) + q.R(q.w * .46, q.d * .62, q.w * .08, q.d * .38, '#2f3236', 20) + q.R(q.w * .47, q.d * .18, q.w * .06, q.d * .62, q.color, 10) + q.R(0, q.d * .7, q.w, q.d * .03, '#2f3236', 14) + q.R(q.w * .39, q.d * .22, q.w * .22, q.d * .15, '#4a3a30', 40),
  tent: q => q.R(0, 0, q.w, q.d, q.color, 20, 1.4) + q.ln(0, 0, q.w, q.d, .5) + q.ln(q.w, 0, 0, q.d, .5) + q.C(q.w / 2, q.d / 2, q.m * .05, '#b98f64'), slide: q => q.R(q.w * .08, 0, q.w * .84, q.d * .3, q.dk, 24, 1.4) + q.R(q.w * .16, q.d * .28, q.w * .68, q.d * .72, q.color, 40, 1.4) + q.R(q.w * .26, q.d * .3, q.w * .48, q.d * .66, q.lt, 30),
  toybox: q => { let o = q.R(0, 0, q.w, q.d, q.color, 10, 1.4); const C = ['#e6a27c', '#8fb0c9', '#f0cf7a', '#9dbb8b']; for (let i = 0; i < 4; i++) o += q.R(q.w * (.03 + .24 * i), q.d * .2, q.w * .22, q.d * .72, C[i], 16); return o; },
  litter: q => q.R(0, 0, q.w, q.d, q.color, 90, 1.4) + q.R(q.w * .3, q.d * .6, q.w * .4, q.d * .36, '#8b8f92', 60), yoga: q => q.C(q.d * .5, q.d * .5, q.d * .49, q.color) + [.3, .62].map(k => q.R(q.w * .78, q.d * k, q.w * .2, q.d * .1, '#3b4248', 10)).join('')
});
const wheel3 = (q, r, t, x, y, z, turn) => { const g = new q.T.TorusGeometry(r - t, t, 10, 44); const w = q.put(g, x, y, z, q.black); w.rotation.y = turn ? Math.PI / 2 : 0; const n = r > .2 ? 14 : 6; for (let i = 0; i < n; i++) { const a = i * 2 * Math.PI / n, c = Math.cos(a) * (r - t), s = Math.sin(a) * (r - t); q.tube([[x, y, z], turn ? [x, y + c, z + s] : [x + c, y + s, z]], r > .2 ? .0012 : .004, q.metal('#c9cdd0')); } const h = q.cyl(.018, .05, x, y, z, q.metal()); h.rotation.set(turn ? 0 : Math.PI / 2, 0, turn ? Math.PI / 2 : 0); };
Object.assign(MODEL3, {
  toiletP: q => { const g = new q.T.Group(); toilet3(g, .38, .69); const b = new q.T.Box3().setFromObject(g), s = b.getSize(V3()); g.scale.set(q.W / s.x, q.H / s.y, q.D / s.z); g.position.set(-(b.min.x + b.max.x) / 2 * g.scale.x, 0, -(b.min.z + b.max.z) / 2 * g.scale.z); q.g.add(g); },
  sinkP: q => { const h = q.H - .14; const b = { ...q, H: h }; fronts3(b, { rows: [[1, 2, 'r']], foot: .14 }); q.boxAt(q.W + .0, .025, q.D, 0, h + .012, 0, matMarble(), .004); const a = q.W * .33, d = q.D * .36; q.loft([[h + .025, a * .8, d * .8, .02, 5], [h + .12, a, d, .02, 5], [h + .13, a * .985, d * .98, .02, 5], [h + .125, a * .93, d * .9, .02, 5], [h + .05, a * .8, d * .76, .02, 4], [h + .04, .001, .001, .02, 2]], 0, 0, 0, matCer(), 48); const m = q.metal(), z = -q.D * .38; q.tube([[0, h + .02, z], [0, h + .26, z], [0, h + .27, z + .04], [0, h + .27, z + .13], [0, h + .245, z + .14]], .011, m); q.boxAt(.014, .012, .07, 0, h + .285, z - .01, m, .003); q.cyl(.028, .13, q.W * .42, h + .09, -q.D * .2, q.mat('#c98f6b')); },
  tubF: q => { const a = q.W / 2, b = q.D / 2, h = q.H; q.loft([[0, a * .8, b * .7, 0, 2.4], [h * .1, a * .84, b * .76, 0, 2.4], [h * .9, a * .98, b * .97, 0, 2.5], [h * .97, a, b, 0, 2.5], [h, a * .985, b * .97, 0, 2.5], [h * .985, a * .94, b * .89, 0, 2.5], [h * .6, a * .85, b * .76, 0, 2.5], [h * .22, a * .7, b * .56, 0, 2.4], [h * .2, .001, .001]], 0, 0, 0, matCer(), 64); const m = q.metal(), z = -b - .0; q.tube([[a * .1, h * .97, z + .05], [a * .1, h + .2, z + .05], [a * .1, h + .22, z + .1], [a * .1, h + .2, z + .2]], .012, m); q.boxAt(.6 * .5, .014, .3, -a * .55, h + .01, 0, q.fab('#e9dfd0'), .005); },
  balset: q => { const R = Math.min(q.W * .22, q.D * .46), m = q.metal(q.color); q.loft([[q.H - .025, R - .01, R - .01], [q.H - .012, R, R], [q.H, R, R], [q.H, .001, .001]], 0, 0, 0, q.wood('#b08a64'), 52); q.cyl(.02, q.H - .03, 0, q.H / 2, 0, m); q.loft([[0, R * .62, R * .62], [.015, R * .62, R * .62], [.03, .03, .03]], 0, 0, 0, m, 44); [-1, 1].forEach(a => { const x = a * (q.W / 2 - .22), w = .4, d = Math.min(.42, q.D * .7), s = q.H * .6, y = q.H * 1.08, X = u => x + a * u; [-1, 1].forEach(e => { const z = e * d / 2; q.tube([[X(-w / 2 + .02), .01, z], [X(-w / 2 + .05), s, z]], .009, m); q.tube([[X(w / 2), .01, z], [X(w / 2 - .06), s, z], [X(w / 2 - .02), y, z]], .009, m); }); q.tube([[X(w / 2 - .02), y, -d / 2], [X(w / 2 - .02), y, d / 2]], .009, m); for (let i = 0; i < 5; i++) q.boxAt(.012, .055, d - .02, X(w / 2 - .055 + i * .008), s + .1 + i * (y - s - .13) / 4, 0, q.wood('#b08a64'), .003); q.soft(w - .05, .05, d, X(-.01), s + .02, 0, q.fab('#e4ddd0'), .022, .006); }); q.loft([[q.H, .025, .025], [q.H + .07, .034, .034], [q.H + .07, .029, .029], [q.H + .01, .001, .001]], R * .4, 0, R * .3, q.paint('#f4f1ea'), 22); const t = treeMesh('shrub', 1, '#9db77d'); t.scale.setScalar(.16); t.position.set(-R * .3, q.H + .06, 0); q.g.add(t); q.cone(.035, .045, .075, -R * .3, q.H + .038, 0, q.mat('#c98f6b')); },
  campch: q => { const m = q.black, a = q.W / 2 - .02, b = q.D / 2 - .02, s = q.H * .46; [-1, 1].forEach(e => { q.tube([[e * a, .015, b], [e * (a - .05), s, -b * .55], [e * (a - .07), q.H, -b]], .011, m); q.tube([[e * a, .015, -b], [e * (a - .02), s + .16, b * .8]], .011, m); q.boxAt(.06, .025, q.D * .62, e * (a - .02), s + .19, .02, q.wood('#a98563'), .01); }); q.tube([[-a, .06, -b * .9], [a, .06, -b * .9]], .009, m); q.tube([[-a, .06, b * .9], [a, .06, b * .9]], .009, m); const P = [[b * .85, s - .01], [b * .4, s - .075], [-b * .1, s - .09], [-b * .5, s - .02], [-b * .72, s + q.H * .2], [-b, q.H]], w = q.W * .8, fm = dbl(q, 'cc' + q.color, { color: q.color, roughness: 1 }); for (let i = 1; i < P.length; i++) { const [z0, y0] = P[i - 1], [z1, y1] = P[i], L = Math.hypot(z1 - z0, y1 - y0); const c = q.boxAt(w, .012, L + .012, 0, (y0 + y1) / 2, (z0 + z1) / 2, fm, .005); c.rotation.x = Math.atan2(y1 - y0, z0 - z1) ; } },
  stroller: q => { const m = q.metal('#5b6167'), a = q.W / 2 - .05, b = q.D / 2, rf = .09, rr = .13; [-1, 1].forEach(e => { q.tube([[e * a, rr, -b * .55], [e * (a - .02), q.H * .5, 0], [e * (a - .03), q.H * .97, -b * .92]], .012, m); q.tube([[e * (a - .04), rf + .05, b * .78], [e * (a - .02), q.H * .52, -.02]], .012, m); wheel3(q, rr, .02, e * (a + .025), rr, -b * .55, 1); wheel3(q, rf, .017, e * (a - .02), rf, b * .8, 1); }); q.tube([[-(a - .03), q.H * .97, -b * .92], [a - .03, q.H * .97, -b * .92]], .018, q.leather('#4a3a30')); q.tube([[-a, rr, -b * .55], [a, rr, -b * .55]], .01, m); q.boxAt(q.W * .62, .12, q.D * .42, 0, .24, 0, q.fab('#3b4248'), .03); q.soft(q.W * .68, .1, q.D * .34, 0, q.H * .46, q.D * .1, q.base, .04, .01); const k = q.soft(q.W * .68, .46, .09, 0, q.H * .62, -q.D * .12, q.base, .04, .012); k.rotation.x = -.45; q.soft(q.W * .6, .2, .05, 0, q.H * .32, q.D * .27, q.base, .02, .004).rotation.x = -.35; const c = new q.T.SphereGeometry(.29, 32, 14, 0, Math.PI, 0, Math.PI / 2), h = q.put(c, 0, q.H * .68, -q.D * .06, dbl(q, 'st' + q.color, { color: shade(q.color, -.15), roughness: 1 })); h.rotation.y = Math.PI; h.scale.set(q.W * .37 / .29, 1.05, 1); q.tube([[-a + .02, q.H * .56, q.D * .1], [-a * .6, q.H * .6, q.D * .27], [a * .6, q.H * .6, q.D * .27], [a - .02, q.H * .56, q.D * .1]], .013, q.black); },
  bikeR: q => { const R = Math.min(.34, q.D * .2, q.H * .33), b = q.D / 2, zr = -b + R, zf = b - R, m = q.paint(q.color), k = q.black, sy = q.H * .86; wheel3(q, R, .016, 0, R, zr, 1); wheel3(q, R, .016, 0, R, zf, 1); const bb = [0, R * .85, zr + (zf - zr) * .42], st = [0, sy - .1, zr + (zf - zr) * .3], hd = [0, q.H * .82, zf - .16], hl = [0, q.H * .68, zf - .13]; q.tube([bb, st], .015, m); q.tube([st, hd], .015, m); q.tube([hl, bb], .018, m); q.tube([hd, hl], .018, m); [-1, 1].forEach(e => { q.tube([bb, [e * .05, R, zr]], .008, m); q.tube([[0, st[1] - .05, st[2]], [e * .05, R, zr]], .007, m); q.tube([hl, [e * .045, hl[1] - .06, hl[2] + .01], [e * .05, R, zf]], .01, m); }); q.tube([st, [0, sy, st[2] - .02]], .012, k); const s = q.soft(.14, .05, .26, 0, sy + .02, st[2] - .02, q.leather('#2f2a27'), .024, .006); s.scale.x = .85; q.tube([hd, [0, q.H - .04, hd[2] + .02], [0, q.H - .03, hd[2] + .07]], .013, k); q.tube([[-q.W / 2 + .02, q.H - .02, hd[2] + .02], [-.1, q.H - .03, hd[2] + .08], [.1, q.H - .03, hd[2] + .08], [q.W / 2 - .02, q.H - .02, hd[2] + .02]], .011, k); const c = q.put(new q.T.TorusGeometry(.085, .006, 8, 40), .045, bb[1], bb[2], q.metal()); c.rotation.y = Math.PI / 2; [-1, 1].forEach(e => { q.tube([[e * .05, bb[1], bb[2]], [e * .07, bb[1] - e * .15, bb[2] + e * .06]], .008, q.metal()); q.boxAt(.09, .018, .07, e * .115, bb[1] - e * .15, bb[2] + e * .06, k); }); [-.085, .085].forEach(y => q.tube([[.045, bb[1] + y, bb[2]], [.05, R + y * .45, zr]], .003, k)); q.tube([[-.03, R * .9, bb[2] - .06], [-.14, .012, bb[2] - .12]], .008, k); },
  tent: q => { const a = q.W / 2 - .03, b = q.D / 2 - .03, h = q.H * .9, m = dbl(q, 'tn' + q.color, { color: q.color, roughness: 1 }), w = q.wood('#b98f64'); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([x, z]) => q.tube([[x * a, .01, z * b], [-x * a * .1, q.H, -z * b * .1]], .012, w)); const tri = P => { const g = new q.T.BufferGeometry(); g.setAttribute('position', new q.T.Float32BufferAttribute(P.flat(), 3)); g.setAttribute('uv', new q.T.Float32BufferAttribute(P.map(p => [p[0] + p[2], p[1]]).flat(), 2)); g.computeVertexNormals(); return q.put(g, 0, 0, 0, m); }; const t = .05, L = [-a, .01, -b], R = [a, .01, -b], F = [a, .01, b], G = [-a, .01, b], u = [[-t, h, -t], [t, h, -t], [t, h, t], [-t, h, t]]; tri([L, R, u[1], L, u[1], u[0]]); tri([R, F, u[2], R, u[2], u[1]]); tri([G, L, u[0], G, u[0], u[3]]); const c = [0, h * .62, b * .4]; tri([G, [-a * .55, .01, b + .02], u[3], [-a * .55, .01, b + .02], [-a * .35, h * .3, b * .78], u[3]]); tri([F, u[2], [a * .55, .01, b + .02], [a * .55, .01, b + .02], u[2], [a * .35, h * .3, b * .78]]); tri([u[3], c, u[2], u[3], [-a * .35, h * .3, b * .78], c, u[2], c, [a * .35, h * .3, b * .78]].slice(0, 9)); q.soft(q.W * .82, .06, q.D * .8, 0, .035, 0, q.fab('#e6d3c0'), .025, .008); pillow3(q, .34, -.2, .2, -q.D * .2, '#d58f9b', .3); pillow3(q, .32, .18, .19, -q.D * .2, '#8fb0c9', -.3); const C = ['#d58f9b', '#f0cf7a', '#8fb0c9', '#9dbb8b']; for (let i = 0; i < 7; i++) { const k = i / 6, g = q.cone(.001, .035, .06, -a * .4 + a * .8 * k, h * .52 - Math.sin(k * Math.PI) * .06, b * .52 + .03, q.paint(C[i % 4])); g.scale.z = .1; } },
  slide: q => { const zt = -q.D * .24, y = q.H * .62, m = q.base, w = q.W * .62; q.boxAt(q.W * .84, .05, q.D * .24, 0, y, zt - .02, q.dark, .02); [-1, 1].forEach(e => { q.boxAt(.05, q.H, q.D * .24, e * q.W * .42, q.H / 2, zt - .02, q.white, .024); q.soft(.05, .1, q.D * .72, e * w / 2, y * .55 + .06, q.D * .14, m, .022, .002).rotation.x = Math.atan2(y - .06, q.D * .66); }); const s = q.boxAt(w, .035, q.D * .74, 0, y * .55, q.D * .14, q.light, .015); s.rotation.x = Math.atan2(y - .06, q.D * .66); q.boxAt(w, .035, q.D * .1, 0, .07, q.D * .45, q.light, .015); q.boxAt(w, .06, .05, 0, .03, q.D * .47, q.white, .015); for (let i = 0; i < 3; i++) q.boxAt(q.W * .8, .04, .13, 0, y * (i + .8) / 3.8, zt - q.D * .13 - .11 + i * .045, q.dark, .015); [-1, 1].forEach(e => q.boxAt(.04, y * .82, .05, e * q.W * .39, y * .42, zt - q.D * .13 - .06, q.white, .015).rotation.x = .16); },
  toybox: q => { const C = ['#e6a27c', '#8fb0c9', '#f0cf7a', '#9dbb8b'], n = Math.max(2, Math.round(q.W / .3)), k = Math.max(2, Math.round(q.H / .27)), t = .02; [-1, 1].forEach(a => q.boxAt(t, q.H, q.D, a * (q.W / 2 - t / 2), q.H / 2, 0, q.base)); q.boxAt(q.W, .02, q.D, 0, q.H - .01, 0, q.base); q.boxAt(q.W - .02, q.H - .02, .01, 0, q.H / 2, -q.D / 2 + .006, q.base); for (let j = 0; j < k; j++) { const y = .03 + (q.H - .06) * j / k, h = (q.H - .06) / k; q.boxAt(q.W - .04, .012, q.D - .02, 0, y, 0, q.base); for (let i = 0; i < n; i++) { const w = (q.W - .05) / n, x = -q.W / 2 + .025 + w * (i + .5), m = q.paint(C[(i + j * 2) % 4]), b = h * .62; [[w - .02, b, .008, 0, q.D / 2 - .02], [w - .02, b, .008, 0, -q.D / 2 + .04]].forEach(([a, c, d, e, z]) => q.boxAt(a, c, d, x + e, y + .01 + b / 2, z, m, .003)); [-1, 1].forEach(e => q.boxAt(.008, b, q.D - .06, x + e * (w / 2 - .014), y + .01 + b / 2, .01, m, .003)); q.boxAt(w - .02, b * .5, q.D - .07, x, y + b * .3, .01, m, .003); if ((i + j) % 2 === 0) q.ball(Math.min(.05, h * .22), x - w * .16, y + b * .82, .04, q.paint(C[(i + j + 1) % 4])); else q.boxAt(.07, .07, .07, x + w * .1, y + b * .85, .05, q.wood(C[(i + 2) % 4]), .008).rotation.y = .5; } } const e = q.ball(.075, -q.W * .24, q.H + .06, 0, q.fab('#b98d6a')); e.scale.y = .95; q.ball(.055, -q.W * .24, q.H + .165, .005, q.fab('#b98d6a')); [-1, 1].forEach(a => { q.ball(.02, -q.W * .24 + a * .04, q.H + .21, 0, q.fab('#b98d6a')); q.ball(.026, -q.W * .24 + a * .045, q.H + .028, .06, q.fab('#c9a184')); q.ball(.006, -q.W * .24 + a * .02, q.H + .175, .053, q.black); }); },
  petbed: q => { const a = q.W / 2, b = q.D / 2, h = q.H; q.loft([[0, a * .92, b * .9, 0, 2.6], [h * .4, a, b, 0, 2.6], [h * .85, a * .95, b * .93, 0, 2.6], [h, a * .84, b * .8, 0, 2.6], [h * .82, a * .72, b * .66, 0, 2.6], [h * .42, a * .66, b * .58, 0, 2.6], [h * .4, .001, .001]], 0, 0, 0, q.base, 56); q.loft([[h * .38, a * .68, b * .6, 0, 2.6], [h * .56, a * .6, b * .52, 0, 2.6], [h * .6, .001, .001]], 0, 0, 0, q.fab('#f3ece0'), 48); },
  litter: q => { const a = q.W / 2, b = q.D / 2, h = q.H; q.loft([[0, a * .88, b * .88, 0, 5], [h * .38, a * .97, b * .97, 0, 5], [h * .4, a, b, 0, 5], [h * .43, a, b, 0, 5], [h * .45, a * .96, b * .96, 0, 5], [h * .85, a * .86, b * .84, 0, 5], [h * .97, a * .72, b * .68, 0, 4], [h, a * .5, b * .46, 0, 4], [h, .001, .001]], 0, 0, 0, q.base, 52); const c = q.cyl(Math.min(a * .46, h * .27), .03, 0, h * .6, b * .9, q.paint('#5b6167')); c.rotation.x = Math.PI / 2 - .1; q.put(new q.T.TorusGeometry(Math.min(a * .46, h * .27), .014, 12, 40), 0, h * .6, b * .9 + .014, q.white).rotation.x = -.1; q.boxAt(a * .5, .02, .03, 0, h + .015, 0, q.white, .008); },
  yoga: q => { const R = Math.min(q.D * .5, q.H * .5, q.W * .37), x = -q.W / 2 + R; q.ball(R, x, R, 0, matPaint(q.color, .35)); for (let i = -3; i < 4; i++) { const r = Math.sqrt(Math.max(.0001, 1 - (i * .22) ** 2)) * R, t = q.put(new q.T.TorusGeometry(r + .001, .003, 6, 56), x, R + i * .22 * R, 0, q.dark); t.rotation.x = Math.PI / 2; } [[-.12, '#d58f9b'], [.1, '#3b4248']].forEach(([z, c]) => { const X = q.W / 2 - .11, b = q.cyl(.013, .2, X, .045, q.D * z * 1.6, q.metal()); b.rotation.z = Math.PI / 2; [-1, 1].forEach(e => { const w = q.cyl(.045, .055, X + e * .075, .045, q.D * z * 1.6, q.paint(c)); w.rotation.z = Math.PI / 2; }); }); }
});
Object.assign(CLEAR2, { toiletP: { b: 600 }, sinkP: { b: 700 }, tubF: { b: 600 }, balset: { b: 400 }, slide: { b: 600 }, toybox: { b: 500 } });

// ── 시험판 추가 제품 5: 전자제품 (LG·삼성 등 실제 판매 제품 크기). Claude 작성, 2026-12-28
// 크기는 제조사 제품 페이지의 사양표(lge.co.kr, samsung.com/sec)에서 옮김. 그 밖의 회사는 memo 에 어디 표기인지 적음.
// 한 줄 = 종류: [모양, 회사, 이름, 색, [[크기 이름, 모델, 가로, 깊이, 높이, 덧붙임], …], 나머지]
//   크기가 여러 개면 제품 정보에서 골라 바꿀 수 있음. 모양이 null 이면 원래 있던 제품의 크기만 실제에 맞춤.
//   sit: 올려놓는 제품 → 놓은 자리의 책상·조리대 높이로 자동으로 올라감 ('wash' = 세탁기 위에 쌓는 건조기)
const KIT6 = { cat2: 'kitchen' }, LIV6 = { cat2: 'living' }, STU6 = { cat2: 'study' };
const on6 = (o, kw) => Object.assign({ sit: 1, elev: 0, kw }, o);
const ELEC6 = {
  /* 냉장고·김치냉장고 */
  fridge: ['fr2', 'LG', 'LG 양문형 냉장고', '#d9dcdf', [['832L', 'S836MRQ032', 913, 913, 1790], ['661L 슬림', 'S656P003', 913, 735, 1790]], { cat2: 'appl', kw: '디오스 2도어' }],
  e_lg4: ['fr4', 'LG', 'LG 4도어 냉장고', '#d8d3c8', [['857L', 'M875AAA061', 914, 918, 1860]], { ...KIT6, kw: '디오스 오브제 프리스탠딩' }],
  fridgeB: ['fr4', 'LG', 'LG 4도어 냉장고 키친핏', '#cfd6d2', [['613L', 'M626AAA022', 914, 698, 1860]], { cat: 'kitchen', cat2: 'appl', kw: '디오스 오브제 빌트인 슬림 핏앤맥스' }],
  e_lgice: ['fr4d', 'LG', 'LG 얼음정수 냉장고', '#b9bdc0', [['4도어', 'J842ND79', 912, 929, 1784]], { ...KIT6, kw: '시그니처 정수기 냉장고' }],
  fridge1: ['fr1', 'LG', 'LG 컨버터블 냉장고', '#dcd8cf', [['1도어', 'X326', 598, 670, 1860]], { cat: 'kitchen', cat2: 'appl', kw: '냉장전용 냉동전용 원도어 오브제' }],
  e_lgt: ['frT', 'LG', 'LG 일반 냉장고', '#cfd3d6', [['507L', 'B502S53', 780, 730, 1800]], { ...KIT6, kw: '2도어 상냉동' }],
  e_ss4: ['fr4', '삼성', '삼성 4도어 냉장고', '#e3ded4', [['869L', 'RF85DB91F1AP', 912, 916, 1853], ['900L 하이브리드', 'RF91DB90LEW6', 912, 916, 1870]], { ...KIT6, kw: '비스포크 프리스탠딩' }],
  e_ss4k: ['fr4', '삼성', '삼성 4도어 냉장고 키친핏', '#cdd3d8', [['585L', 'RF60DB9A62APG', 912, 683, 1853]], { ...KIT6, kw: '비스포크 빌트인 정수기 냉장고 인피니트' }],
  e_ss1: ['fr1', '삼성', '삼성 1도어 냉장고', '#dfe3df', [['409L 키친핏', 'RR40C7805AP', 595, 688, 1853]], { ...KIT6, kw: '비스포크 냉장전용 원도어' }],
  e_ss2: ['frB', '삼성', '삼성 2도어 냉장고', '#e6d9cf', [['333L 키친핏', 'RB33A3662AP', 595, 669, 1853]], { ...KIT6, kw: '비스포크 하냉동 슬림' }],
  e_sst: ['frT', '삼성', '삼성 일반 냉장고', '#eceeef', [['525L', 'RT53DG7A1CWW', 790, 725, 1855]], { ...KIT6, kw: '2도어 상냉동' }],
  e_ssm: ['fr1', '삼성', '삼성 소형 냉장고', '#f2f3f3', [['89L', 'RR09BG014WW', 475, 448, 842]], { ...KIT6, kw: '미니 냉장고 원룸' }],
  kimchi: ['kimT', 'LG', 'LG 김치냉장고 뚜껑식', '#d4d8dc', [['2칸', 'Z225MEE151', 920, 691, 949], ['1칸', 'K132SS123', 666, 612, 900]], { cat2: 'appl', kw: '김치톡톡 디오스' }],
  e_lgk: ['kimS', 'LG', 'LG 김치냉장고 스탠드', '#cfd0cc', [['327L 3도어', 'K331S141', 666, 737, 1802], ['386L 3도어 핏앤맥스', 'Z386SLL261', 697, 696, 1860], ['402L 4도어', 'Z402MBG153', 750, 795, 1787], ['491L 4도어', 'Z493MNR171S', 835, 838, 1860]], { ...KIT6, kw: '김치톡톡 디오스' }],
  e_ssk: ['kimS', '삼성', '삼성 김치냉장고 스탠드', '#e3ded4', [['313L 3도어 키친핏', 'RQ33DB7411AP', 695, 600, 1853], ['418L 4도어 키친핏', 'RQ42DB94Q2AP', 795, 697, 1853], ['487L 4도어', 'RQ49DB9431AP', 795, 794, 1853], ['583L 4도어', 'RQ58DB9471AP', 795, 892, 1853]], { ...KIT6, kw: '김치플러스 비스포크' }],
  e_sskt: ['kimT', '삼성', '삼성 김치냉장고 뚜껑식', '#cfd6da', [['221L 2칸', 'RP22C3231Z3', 925, 702, 973], ['126L 1칸', 'RP13C1022S9', 650, 575, 920]], { ...KIT6, kw: '김치플러스' }],
  winec: [null, 'LG', 'LG 와인셀러', '#35393d', [['121병', 'W1212GB', 595, 585, 1488], ['77병', 'W0772GB', 595, 580, 1198], ['8병', 'W0082GBE', 282, 534, 497]], { kw: '와인 냉장고' }],
  /* 주방 가전 */
  dishw: [null, 'LG', 'LG 식기세척기', '#e4e7ea', [['12인용 빌트인', 'DUE6BGH1E', 598, 567, 815]], { cat: 'kitchen', cat2: 'appl', kw: '디오스 식세기' }],
  e_dish6: ['dishT', '삼성', '삼성 식기세척기 탁상형', '#f3f2ee', [['작은 것', 'DW30CB305CE0', 555, 500, 450]], on6(KIT6, '비스포크 식세기 6인용')],
  e_lgmw: ['mwave', 'LG', 'LG 전자레인지', '#eceae5', [['23L', 'MW23BP', 476, 369, 272]], on6(KIT6, '렌지')],
  e_ssmw: ['mwave', '삼성', '삼성 전자레인지', '#f4f4f2', [['23L', 'MS23C3513AW', 489, 374, 275]], on6(KIT6, '렌지')],
  e_lgov: ['mwave', 'LG', 'LG 광파오븐', '#d9d2c5', [['32L', 'ML32WW1', 527, 472, 389]], on6(KIT6, '오븐 전자레인지')],
  e_ssov: ['mwave', '삼성', '삼성 큐커 오븐', '#e6dfd3', [['32L', 'MC32B7388CE', 523, 515, 330]], on6(KIT6, '비스포크 오븐 전자레인지')],
  e_lgin: ['induc', 'LG', 'LG 인덕션 3구', '#23272b', [['빌트인', 'BEI3', 580, 520, 59]], on6(KIT6, '전기레인지 가스레인지 하이라이트')],
  e_ssin: ['induc', '삼성', '삼성 인덕션 3구', '#2b2f33', [['빌트인', 'NZ63DB607CFE', 600, 520, 48], ['8cm 케이스', 'NZ63DB607CFE', 600, 520, 85]], on6(KIT6, '비스포크 전기레인지 가스레인지')],
  e_ssin1: ['induc1', '삼성', '삼성 인덕션 1구', '#3a3f44', [['더 플레이트', 'NZ31DG200CFK', 310, 320, 46]], on6(KIT6, '휴대용 전기레인지')],
  e_airf: ['airf', '필립스', '필립스 에어프라이어', '#2f3337', [['6.2L', 'HD9270', 403, 315, 307]], on6(KIT6, '튀김기')],
  e_rice: ['rice', '쿠첸', '쿠첸 전기밥솥', '#e9e4dc', [['10인용', '121', 301, 397, 294, 'LG전자 온라인몰 표기'], ['6인용', '121', 266, 356, 273, 'LG전자 온라인몰 표기']], on6(KIT6, '압력밥솥 쿠쿠')],
  e_coffee: ['coffee', '드롱기', '드롱기 커피머신', '#34383c', [['전자동', 'ECAM22.110', 238, 430, 351, '쇼핑몰 표기']], on6(KIT6, '에스프레소')],
  e_caps: ['caps', '네스프레소', '네스프레소 캡슐머신', '#4a3b34', [['버츄오 플러스', '버츄오 플러스', 142, 412, 325]], on6(KIT6, '커피머신')],
  e_toast: ['toast', '발뮤다', '발뮤다 토스터', '#2f3236', [['', '더 토스터', 357, 321, 209, '쇼핑몰 표기']], on6(KIT6, '오븐 토스터기')],
  e_food: ['foodw', '미닉스', '미닉스 음식물처리기', '#eae6df', [['더 플렌더', 'MNFD-200G', 195, 422, 341, '쇼핑몰 표기']], on6(KIT6, '음식물 쓰레기 건조')],
  e_wp: ['wpur', 'LG', 'LG 정수기', '#efece6', [['냉온정', 'WD520ACB', 168, 400, 398], ['정수 전용', 'WD121MCB', 132, 230, 358], ['얼음', 'WD724RH', 240, 497, 465]], on6(KIT6, '퓨리케어 얼음정수기 직수')],
  /* 세탁·의류 */
  washer: [null, 'LG', 'LG 드럼세탁기', '#eef0f2', [['25kg', 'FX25', 700, 830, 990], ['21kg', 'F21WDLPR', 700, 770, 990], ['12kg', 'F12VVAR', 600, 615, 850]], { kw: '트롬 세탁기' }],
  dryer: [null, 'LG', 'LG 건조기', '#e4e7ea', [['25kg', 'RD25', 700, 824, 990], ['19kg', 'RG19KN', 700, 820, 990]], { sit: 'wash', kw: '트롬 쌓기 직렬' }],
  wtower: [null, 'LG', 'LG 워시타워', '#e4e7ea', [['', '워시타워', 700, 830, 1890]], { kw: '트롬 세탁기 건조기 일체형' }],
  e_lgcb: ['washer', 'LG', 'LG 워시콤보', '#d6d9d6', [['', 'FH25KA', 700, 830, 990]], { kw: '트롬 올인원 세탁건조기 일체형' }],
  e_lgmini: ['miniw', 'LG', 'LG 미니워시', '#eef0f2', [['4kg', 'F4WC', 700, 770, 360, '드럼세탁기 아래에 받쳐 쓰는 제품']], { kw: '아기옷 트윈워시 소형 세탁기' }],
  e_lgtop: ['topw', 'LG', 'LG 통돌이 세탁기', '#dfe3e6', [['22kg', 'T22BVD', 690, 730, 1023], ['19kg', 'T19DX8', 632, 670, 1040]], { kw: '일반 세탁기' }],
  e_ssw: ['washer', '삼성', '삼성 드럼세탁기', '#e2ddd3', [['25kg', 'WF25DG8650BE', 686, 875, 984], ['21kg', 'WF21DG6650BW', 686, 796, 984], ['13kg 슬림', 'WW13BB844DGH', 600, 725, 850]], { kw: '비스포크 그랑데 세탁기' }],
  e_ssd: ['dryer', '삼성', '삼성 건조기', '#e2ddd3', [['21kg', 'DV21DG8600BE', 686, 844, 984], ['10kg 슬림', 'DV10BB8440GH', 600, 650, 850]], { sit: 'wash', elev: null, kw: '비스포크 그랑데 쌓기 직렬' }],
  e_ssone: ['wtower', '삼성', '삼성 원바디 세탁건조', '#dcd7cd', [['24/22kg', 'WF2422HDEEH', 686, 872, 1890]], { kw: '비스포크 세탁기 건조기 일체형 타워' }],
  e_sscb: ['washer', '삼성', '삼성 AI 콤보', '#4c5157', [['25kg', 'WD25DB8995BZ', 686, 875, 1110]], { kw: '비스포크 올인원 세탁건조기 일체형' }],
  e_sstop: ['topw', '삼성', '삼성 통돌이 세탁기', '#5a5f66', [['25kg', 'WA25B8377KV', 700, 748, 1151], ['16kg', 'WA16CG6441BY', 637, 701, 1093]], { kw: '통버블 일반 세탁기' }],
  e_minid: ['minid', '미닉스', '미닉스 미니건조기', '#f3f3f1', [['', '미니건조기', 490, 418, 631, '쇼핑몰 표기']], { kw: '소형 건조기 원룸' }],
  styler: [null, 'LG', 'LG 스타일러', '#4a4f55', [['3벌', 'S3MF', 445, 585, 1850], ['5벌', 'SC5GMR60H', 600, 620, 1965]], { kw: '의류관리기' }],
  e_ssair: ['styler', '삼성', '삼성 에어드레서', '#6b6f73', [['3~5벌', 'DF18CB8700CR', 445, 595, 1960], ['5~9벌', 'DF24CB9600ER', 595, 595, 1960]], { kw: '비스포크 의류관리기 스타일러' }],
  e_lgshoe: ['shoec', 'LG', 'LG 슈케어', '#d9d4ca', [['4켤레', 'SS5RWS60E', 380, 390, 1008]], { kw: '신발관리기 스타일러 현관' }],
  e_ssshoe: ['shoec', '삼성', '삼성 슈드레서', '#dccfc0', [['3켤레', 'DJ30B9500BE', 450, 361, 1135]], { kw: '신발관리기 비스포크 현관' }],
  /* 냉난방·공기 */
  aircon: ['acTw', 'LG', 'LG 스탠드 에어컨', '#f1f0ec', [['타워 18평', 'FQ18GN5BK2', 380, 295, 1915], ['쿨 18평', 'FQ18GC1EA1', 350, 288, 1795], ['뷰 18평', 'FQ18GV3ER1', 350, 295, 1840]], { kw: '휘센 에어콘' }],
  e_ssac: ['acPn', '삼성', '삼성 무풍 에어컨', '#eceae4', [['갤러리 19평', 'AF19DX837WFT', 415, 309, 1910], ['갤러리 17평', 'AF17DX738BZRT', 415, 286, 1830]], { kw: '비스포크 스탠드 에어콘' }],
  e_lgwa: ['acWl', 'LG', 'LG 벽걸이 에어컨', '#f8f8f6', [['6평', 'SQ06FA1WAJ', 754, 189, 308], ['큰 것', 'SQ13', 998, 210, 330]], { elev: 1950, kw: '휘센 에어콘 방' }],
  e_sswa: ['acWl', '삼성', '삼성 벽걸이 에어컨', '#f8f8f6', [['6평', 'AR06D1150HZT', 698, 190, 255]], { elev: 2000, kw: '에어콘 방' }],
  e_lgwin: ['acWn', 'LG', 'LG 창호형 에어컨', '#f1f0ec', [['', 'WQ05FCWX45', 329, 259, 925]], { elev: 900, kw: '창문형 휘센 에어콘 방' }],
  e_lgpt: ['acPt', 'LG', 'LG 이동식 에어컨', '#f4f4f2', [['8평', 'PQ08DAWCS', 493, 460, 773]], { kw: '휘센 에어콘 방' }],
  e_out: ['acOt', 'LG', '에어컨 실외기', '#e6e6e2', [['17~18평용', 'FQ18 실외기', 870, 330, 650], ['25평용', 'FQ25 실외기', 870, 320, 800]], { kw: '실외기실' }],
  purifier: [null, 'LG', 'LG 공기청정기 360˚', '#f4f5f6', [['작은 것', 'AS195DWWA', 343, 343, 587], ['2단', 'AS285DWWA', 376, 376, 1073], ['M7', 'AS356NGMA', 377, 377, 1100]], { kw: '퓨리케어' }],
  e_sspu: ['purS', '삼성', '삼성 공기청정기', '#ece8e0', [['33㎡', 'AX033DB900UGD', 320, 320, 545], ['100㎡', 'AX100DB900UDD', 320, 320, 1070]], { kw: '인피니트 비스포크' }],
  dehum: [null, 'LG', 'LG 제습기', '#f2f2ef', [['20L', 'DQ205PSVAS', 415, 296, 715], ['23L', 'DQ235MEGAS', 410, 210, 640]], { kw: '휘센 습기' }],
  e_ssdh: ['dehum', '삼성', '삼성 제습기', '#e6dfd3', [['18L', 'AY18CG7500GED', 420, 220, 652]], { kw: '인버터 습기' }],
  e_humid: ['humid', 'LG', 'LG 가습기', '#f1efe9', [['하이드로타워', 'HY704RWUAB', 310, 310, 986], ['하이드로에센셜', 'HY505RWLL', 270, 270, 750]], { kw: '퓨리케어 정수 가습기' }],
  fan: [null, '삼성', '삼성 선풍기', '#f2f2ef', [['35cm', 'SFN-W35GFVP', 419, 345, 910, '높이는 16cm 더 올릴 수 있음']], { kw: '스탠드' }],
  e_circ: ['circ', '신일', '신일 서큘레이터', '#f2f2ef', [['', 'SIF-BZ10R', 300, 300, 855, '쇼핑몰 표기']], { kw: '써큘레이터 선풍기' }],
  e_radi: ['radi', '신일', '신일 라디에이터', '#f4f4f1', [['7핀', 'SER-K15LT', 365, 240, 638, '쇼핑몰 표기']], { kw: '난방 히터 난로' }],
  /* 청소 */
  robot: ['robo', 'LG', 'LG 로봇청소기', '#f1f0ec', [['로보킹 올인원', 'B94AHB', 411, 441, 497]], { kw: '스테이션 거치대' }],
  e_ssro: ['robo', '삼성', '삼성 로봇청소기', '#e9e6df', [['비스포크 스팀', 'VR7MD96516H', 445, 510, 547]], { kw: '제트봇 스테이션 거치대' }],
  e_rbrk: ['robo', '로보락', '로보락 로봇청소기', '#33373b', [['S9 MaxV Ultra', 'S9 MaxV Ultra', 409, 440, 470, '쇼핑몰 표기']], { kw: '스테이션 거치대' }],
  e_lgvc: ['stick', 'LG', 'LG 무선청소기 타워', '#e9e4da', [['A9 올인원타워', '코드제로 A9', 300, 298, 1100, '타워 폭 256·높이 1,009, 청소기를 꽂은 크기']], { kw: '코드제로 거치대' }],
  e_ssvc: ['stick', '삼성', '삼성 무선청소기 타워', '#f0eee9', [['제트 청정스테이션', 'VS28D950AIW', 300, 300, 930, '스테이션 높이 755, 청소기 높이 930']], { kw: '비스포크 제트 거치대' }],
  /* TV·음향·영상 */
  e_lgtv: ['tvSt', 'LG', 'LG TV (스탠드)', '#1f2328', [['55인치', '55형 스탠드 포함', 1228, 235, 772], ['65인치', '65형 QNED', 1456, 295, 904], ['75인치', '75형 스탠드 포함', 1678, 361, 1027], ['77인치', '77형 올레드', 1719, 319, 1057], ['83인치', '83형 올레드', 1847, 321, 1115], ['85인치', '85형 스탠드 포함', 1890, 362, 1148], ['98인치', '98형 스탠드 포함', 2182, 465, 1358]], on6(LIV6, '티비 텔레비전 올레드 큐네드')],
  e_sstv: ['tvSt', '삼성', '삼성 TV (스탠드)', '#1f2328', [['55인치', 'KQ55QND90AFXKR', 1227, 237, 768], ['43인치', 'KU43UD8000FXKR', 966, 195, 600], ['50인치', 'KU50UD8000FXKR', 1118, 226, 685], ['65인치', 'KQ65QND90AFXKR', 1446, 271, 891], ['75인치', 'KQ75QND90AFXKR', 1670, 301, 1017], ['83인치', 'KQ83SD85AEXKR', 1851, 333, 1134], ['85인치', 'KQ85QND90AFXKR', 1892, 321, 1143]], on6(LIV6, '티비 텔레비전 네오 QLED')],
  e_stby: ['stby', 'LG', 'LG 스탠바이미', '#ece7dc', [['2 (27형)', '27LX6', 623, 398, 1265], ['2 Max (32형)', '32LX6', 724, 420, 1308]], { ...LIV6, kw: '이동식 티비 모니터 침실' }],
  e_move: ['stby', '삼성', '삼성 무빙스타일', '#e9ebec', [['32형', 'LS32DM702UK-ST', 714, 500, 1222, '받침 500×500, 높이 1,012~1,222. 화면 폭 714는 같은 32형 모니터 기준']], { ...LIV6, kw: '이동식 티비 모니터 침실' }],
  e_lgsb: ['sbar', 'LG', 'LG 사운드바', '#2b2f33', [['S77S', 'S77S', 890, 126, 62], ['H7', 'H7SAWM74', 1200, 143, 63]], on6(LIV6, '스피커 홈시어터')],
  e_sssb: ['sbar', '삼성', '삼성 사운드바', '#2b2f33', [['Q990D', 'HW-Q990D', 1232, 138, 70], ['슈퍼슬림', 'HW-S801D', 1160, 40, 38]], on6(LIV6, '스피커 홈시어터')],
  e_woof: ['woof', 'LG', 'LG 사운드바 우퍼', '#2b2f33', [['', 'S77S 우퍼', 195, 280, 361]], { ...LIV6, kw: '서브우퍼 스피커 저음' }],
  e_sswf: ['woof', '삼성', '삼성 사운드바 우퍼', '#2b2f33', [['Q990D', 'HW-Q990D 우퍼', 220, 410, 413], ['슈퍼슬림', 'HW-S801D 우퍼', 238, 238, 241]], { ...LIV6, kw: '서브우퍼 스피커 저음' }],
  e_mfr: ['mfr', '삼성', '삼성 뮤직프레임', '#2b2f33', [['', 'HW-LS60D', 353, 143, 365]], on6(LIV6, '액자 스피커')],
  e_xbm: ['spk6', 'LG', 'LG 엑스붐 스피커', '#2b2f33', [['스테이지 301', '스테이지 301', 312, 282, 311]], on6(LIV6, '블루투스')],
  e_sspj: ['proj', '삼성', '삼성 초단초점 프로젝터', '#f1f0ec', [['더 프리미어 9', 'LPDU9', 550, 384, 141]], on6(LIV6, '빔프로젝터 프리미어')],
  e_lgpj: ['projS', 'LG', 'LG 시네빔 쇼츠', '#e9e7e1', [['', 'PU615U', 110, 160, 160]], on6(LIV6, '빔프로젝터')],
  e_ps5: ['ps5', '소니', '플레이스테이션5 슬림', '#f4f5f6', [['눕힘', 'PS5 슬림', 358, 216, 96, '해외 매체 표기'], ['세움', 'PS5 슬림', 96, 216, 358, '해외 매체 표기']], on6(LIV6, '게임기 플스')],
  e_xbox: ['xbox', '마이크로소프트', '엑스박스 시리즈 X', '#23272b', [['', 'Xbox Series X', 151, 151, 301, '해외 매체 표기']], on6(LIV6, '게임기')],
  e_nsw: ['nsw', '닌텐도', '닌텐도 스위치2 독', '#2b2f33', [['', '스위치2 독', 201, 51, 115]], on6(LIV6, '게임기')],
  massage: [null, 'LG', 'LG 안마의자', '#5a4a40', [['MX6', 'MH65CC', 743, 1548, 1134, '눕히면 깊이 1,750'], ['MX8', 'MH81CC', 755, 1510, 1141, '눕히면 깊이 1,790'], ['아르테', 'MH20BR', 753, 1007, 1127, '눕히면 깊이 1,307']], { cat: 'living', cat2: 'appl', kw: '힐링미' }],
  e_tiiun: ['tiiun', 'LG', 'LG 틔운 식물재배기', '#dfe4dc', [['', 'L061E1P2', 595, 590, 815]], { ...LIV6, kw: '채소 화분 식물' }],
  e_tiiunm: ['tiiunm', 'LG', 'LG 틔운 미니', '#eef0ea', [['', 'L023E1', 480, 165, 261]], on6(LIV6, '채소 식물재배기')],
  /* 컴퓨터 */
  desktop: [null, '', '', null, null, { sit: 1, elev: 0, cat2: 'appl' }],
  e_lgmo: ['moni', 'LG', 'LG 모니터', '#2b2f33', [['27형', '27U411B', 612, 220, 452], ['32형', '32U721SA', 714, 210, 510], ['34형 와이드', '34SR60QC', 809, 223, 483]], on6(STU6, '컴퓨터 PC 책상 위')],
  e_ssmo: ['moni', '삼성', '삼성 모니터', '#2b2f33', [['32형', 'LS32D804U', 714, 220, 585]], on6(STU6, '컴퓨터 PC 뷰피니티 책상 위')],
  e_lgai: ['aio', 'LG', 'LG 일체형 PC', '#f3f3f1', [['27형', '27V70Q', 614, 181, 465]], on6(STU6, '컴퓨터 올인원 책상 위')],
  e_lgpc: ['tower', 'LG', 'LG 데스크톱 본체', '#2b2f33', [['', 'B90MV', 173, 385, 356]], { ...STU6, kw: '컴퓨터 PC 타워 책상 아래' }],
  e_sspr: ['print', '삼성', '삼성 잉크젯 복합기', '#f1f1ef', [['', 'SL-T1672DW', 449, 373, 198]], on6(STU6, '프린터 스캐너')],
  e_capr: ['print', '캐논', '캐논 무한잉크 복합기', '#2f3337', [['', 'G3010', 445, 330, 163, '사용 설명서 표기']], on6(STU6, '프린터 스캐너')]
};
const vName6 = (c, i) => (c.base + ' ' + c.va[i][0]).trim();
Object.entries(ELEC6).forEach(([kind, [shape, brand, base, color, va, o]]) => {
  let c = CATALOG.find(x => x.kind === kind); const old = c ? ' ' + c.name : '';
  if (!c) { c = { kind, cat: 'appl' }; CATALOG.push(c); }
  if (shape) SAME[kind] = shape;
  const kw = ((c.kw || '') + ' ' + (o.kw || '') + old + ' ' + (va || []).map(v => v[0] + ' ' + v[1]).join(' ')).trim();
  Object.assign(c, o, { kw });
  if (c.elev === null) delete c.elev;
  if (color) c.color = color;
  if (va) { Object.assign(c, { brand, base, va, w: va[0][2], d: va[0][3], h: va[0][4] }); c.name = vName6(c, 0); }
});
{ // 냉장고 → 주방 → 세탁 → 냉난방 → 청소 → TV → 컴퓨터 순서로 보이게
  const ord = Object.keys(ELEC6), set = CATALOG.filter(c => ELEC6[c.kind]);
  set.forEach(c => CATALOG.splice(CATALOG.indexOf(c), 1)); CATALOG.push(...set.sort((a, b) => ord.indexOf(a.kind) - ord.indexOf(b.kind)));
}
/* ---- 크기 고르기와 실제 크기 안내 ---- */
const realOf = it => { const c = KIND[it.kind]; return c && c.va ? c.va[it.va || 0] || c.va[0] : null; };
function applyVa(it, i) {
  const c = KIND[it.kind], v = c.va[i]; if (!v) return;
  if (!it.name || c.va.some((x, j) => vName6(c, j) === it.name) || it.name === c.name) it.name = vName6(c, i);
  if (i) it.va = i; else delete it.va; it.w = v[2]; it.d = v[3]; it.h = v[4];
}
function realHTML(it, u) {
  const c = KIND[it.kind], v = realOf(it); if (!v) return '';
  const same = it.w === v[2] && it.d === v[3] && it.h === v[4], now = it.va || 0;
  return (c.va.length > 1 ? `<div class="pg"><div class="pt">실제 제품 고르기</div><div class="inch va6">${c.va.map((x, i) => `<button data-va="${i}" class="${i === now ? 'on' : ''}">${esc(x[0])}</button>`).join('')}</div></div>` : '')
    + `<div class="pg more real6"><div class="pt">실제 제품 크기</div><p class="small">${esc(c.brand)} ${esc(v[1])}<br>가로 ${fmt(v[2])} × 깊이 ${fmt(v[3])} × 높이 ${fmt(v[4])} ${u}${v[5] ? '<br>' + esc(v[5]) : ''}</p>${same ? '' : '<button class="btn" id="pReal">실제 크기로 맞추기</button>'}</div>`;
}
function bindReal(box) {
  box.querySelectorAll('[data-va]').forEach(b => b.onclick = () => updateSel(it => applyVa(it, +b.dataset.va)));
  if ($('pReal')) $('pReal').onclick = () => updateSel(it => applyVa(it, it.va || 0));
}
/* ---- 올려놓는 제품: 놓은 자리의 가구·조리대 높이로 ---- */
const COUNTER_H = 860; // 3D 조리대 윗면
const SURF6 = new Set(['tv', 'tvL', 'cabinet', 'drawer', 'chest5', 'night', 'console', 'ctable', 'ctbl2', 'ctableR', 'sidet', 'sidec', 'range', 'island', 'shoe', 'vanity', 'dressing', 'kimchi', 'e_sskt', 'e_ssm', 'dishw', 'trolley', 'shelfW', 'e_lgmini']);
const isWash6 = k => (SAME[k] || k) === 'washer', inBox6 = (o, x, y) => { const a = -o.rot * Math.PI / 180, dx = x - o.x, dy = y - o.y; return Math.abs(dx * Math.cos(a) - dy * Math.sin(a)) <= o.w / 2 && Math.abs(dx * Math.sin(a) + dy * Math.cos(a)) <= o.d / 2; };
function fxRects6(L) { // 도면 그림 좌표의 사각형 → 지금 도면 방향의 mm
  const p = planSize(), b = baseType(S.type), m = baseMpp(b), W = b.imgW * m.x, H = b.imgH * m.y, o = S.type.o || NO_TURN;
  return L.map(q => { const a = turnPt(q[0] * m.x, q[1] * m.y, o, W, H), c = turnPt((q[0] + q[2]) * m.x, (q[1] + q[3]) * m.y, o, W, H); return { x1: Math.min(a[0], c[0]) * p.kx, y1: Math.min(a[1], c[1]) * p.ky, x2: Math.max(a[0], c[0]) * p.kx, y2: Math.max(a[1], c[1]) * p.ky }; });
}
let _cr = { key: null, r: [] };
function counterRects() { // 도면에 그려진 주방 조리대 (지금 도면 방향 기준)
  const key = S.type.id + JSON.stringify(mpp()) + JSON.stringify(S.type.o || 0); if (_cr.key === key) return _cr.r;
  const f = (window.FX3D || {})[baseType(S.type).id] || {}, r = fxRects6((f.counter || []).concat(f.isl ? [f.isl] : []));
  _cr = { key, r }; return r;
}
const isSurf6 = o => SURF6.has(o.kind) || TABLES.has(o.kind) || isWash6(o.kind), upOn6 = o => !!((KIND[o.kind] || {}).sit && o.elev > 0);
// 붙기·거리 안내에서 뺄 것: 위에 올려 둔 물건, 올려놓을 물건 밑의 가구
const skip6 = (o, it) => upOn6(o) !== upOn6(it) && (upOn6(o) || isSurf6(o)) || ((KIND[it.kind] || {}).sit === 1 && isSurf6(o));
const riders6 = it => isSurf6(it) ? S.items.filter(o => o !== it && !o.hidden && upOn6(o) && inBox6(it, o.x, o.y)).map(o => ({ o, x: o.x, y: o.y, rot: o.rot })) : [];
function carry6(list, from, it) { // 가구를 옮기거나 돌리면 위에 둔 것도 같이
  const da = it.rot - from.rot, a = da * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
  if (da || it.x !== from.x || it.y !== from.y) list.forEach(r => { const dx = r.x - from.x, dy = r.y - from.y; r.o.x = it.x + (da ? Math.round(dx * c - dy * s) : dx); r.o.y = it.y + (da ? Math.round(dx * s + dy * c) : dy); r.o.rot = ((r.rot + da) % 360 + 360) % 360; });
}
const tvOn6 = it => it._tv != null ? it._tv : S.items.some(o => o !== it && !o.hidden && (o.kind === 'walltv' || SAME[o.kind] === 'tvSt') && inBox6({ ...it, w: it.w + 600, d: it.d + 600 }, o.x, o.y)); // 진짜 TV를 놓으면 TV장에 그려진 TV는 뺌
const autoElevAll = () => S.items.forEach(autoElev);
function autoElev(it) {
  const c = it && KIND[it.kind]; if (!c || !c.sit || it.fixEl) return;
  const wash = c.sit === 'wash'; let top = null;
  S.items.forEach(o => { if (o === it || o.hidden || o.elev > 0 || !(wash ? isWash6(o.kind) : isSurf6(o))) return; if (inBox6(o, it.x, it.y) && o.h <= 1300) top = Math.max(top || 0, o.h); });
  if (wash) { // 세탁기 위에 놓으면 뒤를 맞춰 쌓음
    const o = top && S.items.find(o => o !== it && !o.hidden && isWash6(o.kind) && o.h === top && inBox6(o, it.x, it.y));
    if (!o) { delete it.elev; return; }
    if (!it.elev) { const a = o.rot * Math.PI / 180, k = (it.d - o.d) / 2; it.rot = o.rot; it.x = Math.round(o.x - Math.sin(a) * k); it.y = Math.round(o.y + Math.cos(a) * k); }
    it.elev = top; return;
  }
  if (top == null && counterRects().some(r => it.x >= r.x1 && it.x <= r.x2 && it.y >= r.y1 && it.y <= r.y2)) top = COUNTER_H;
  it.elev = top || 0;
}
/* ---- 위에서 본 그림 (아래쪽 = 앞) ---- */
const doorIc6 = (n, two) => q => q.R(0, 0, q.w, q.d * .95, q.dk, 14, 1.3) + q.R(0, q.d * .9, q.w, q.d * .1, q.color, 6, 1.2) + (n > 1 ? q.ln(q.w / 2, q.d * .9, q.w / 2, q.d, .9) : '') + q.R(q.w * .06, q.d * .06, q.w * .88, q.d * .76, q.lt, 10, .7) + (two ? q.ln(q.w * .06, q.d * .44, q.w * .94, q.d * .44, .3) : '');
const boxIc6 = r => q => q.R(0, 0, q.w, q.d, q.color, r, 1.3);
const PLATE6 = (q, L) => q.R(0, 0, q.w, q.d, q.color, 16, 1.3) + L.map(([x, y, r]) => `<circle cx="${q.w * x}" cy="${q.d * y}" r="${q.w * r}" fill="none" stroke="#c9ced2" vector-effect="non-scaling-stroke"/>`).join('');
Object.assign(ICON2, {
  fr2: doorIc6(2), fr4: doorIc6(2, 1), fr4d: q => doorIc6(2, 1)(q) + q.R(q.w * .16, q.d * .92, q.w * .16, q.d * .06, '#2b2f33', 4), fr1: doorIc6(1), frB: doorIc6(1, 1), frT: doorIc6(1, 1),
  kimS: q => doorIc6(q.w < 720 ? 1 : 2, 1)(q),
  kimT: q => q.R(0, 0, q.w, q.d, q.dk, 16, 1.3) + (q.w > 800 ? [0, 1].map(i => q.R(q.w * (.03 + .48 * i), q.d * .05, q.w * .46, q.d * .86, q.color, 24)).join('') : q.R(q.w * .04, q.d * .05, q.w * .92, q.d * .86, q.color, 24)) + q.R(q.w * .4, q.d * .93, q.w * .2, q.d * .04, '#2b2f33', 6),
  winec: q => q.R(0, 0, q.w, q.d, q.color, 10, 1.4) + q.R(q.w * .06, q.d * .9, q.w * .88, q.d * .07, '#6f858f', 4) + [.25, .5, .75].map(k => q.C(q.w * k, q.d * .46, q.w * .08, '#7c2f3a')).join(''),
  dishT: q => q.R(0, 0, q.w, q.d, q.color, 24, 1.3) + q.R(q.w * .08, q.d * .88, q.w * .84, q.d * .08, '#3a4147', 6) + q.C(q.w / 2, q.d * .44, q.m * .28, q.lt),
  mwave: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.3) + q.R(q.w * .04, q.d * .92, q.w * .72, q.d * .08, '#2b2f33', 3) + q.R(q.w * .79, q.d * .92, q.w * .17, q.d * .08, '#59616a', 3) + [.3, .42, .54].map(k => q.ln(q.w * .3, q.d * k, q.w * .7, q.d * k, .35)).join(''),
  induc: q => PLATE6(q, [[.28, .34, .15], [.74, .32, .12], [.3, .7, .1], [.3, .7, .13]]) + q.R(q.w * .36, q.d * .9, q.w * .3, q.d * .05, '#59616a', 6), induc1: q => PLATE6(q, [[.5, .45, .34], [.5, .45, .2]]) + q.R(q.w * .3, q.d * .88, q.w * .4, q.d * .06, '#59616a', 6),
  airf: q => q.R(0, 0, q.w, q.d * .9, q.color, 90, 1.3) + q.R(q.w * .36, q.d * .82, q.w * .28, q.d * .18, q.dk, 14) + q.C(q.w / 2, q.d * .4, q.m * .2, q.lt),
  rice: q => q.R(0, 0, q.w, q.d, q.color, 110, 1.3) + q.C(q.w / 2, q.d * .42, q.w * .36, q.lt) + q.C(q.w / 2, q.d * .42, q.w * .08, q.dk) + q.R(q.w * .28, q.d * .84, q.w * .44, q.d * .1, '#2b2f33', 12),
  coffee: q => q.R(0, 0, q.w, q.d, q.color, 16, 1.3) + q.C(q.w / 2, q.d * .28, q.w * .28, '#8a5a3a') + q.R(q.w * .18, q.d * .78, q.w * .64, q.d * .2, '#aeb4b8', 6),
  caps: q => q.R(q.w * .1, 0, q.w * .8, q.d, q.color, 50, 1.3) + q.C(q.w / 2, q.d * .56, q.w * .38, q.lt) + q.C(q.w / 2, q.d * .9, q.w * .24, '#aeb4b8'),
  toast: q => q.R(0, 0, q.w, q.d, q.color, 12, 1.3) + q.R(q.w * .06, q.d * .92, q.w * .88, q.d * .08, '#8f7a5a', 3) + q.R(q.w * .4, q.d * .1, q.w * .2, q.d * .14, '#aeb4b8', 10),
  foodw: q => q.R(0, 0, q.w, q.d, q.color, 50, 1.3) + q.C(q.w / 2, q.d * .42, q.w * .36, q.lt) + q.R(q.w * .3, q.d * .82, q.w * .4, q.d * .05, '#59616a', 8),
  wpur: q => q.R(0, 0, q.w, q.d * .8, q.color, 24, 1.3) + q.R(q.w * .12, q.d * .8, q.w * .76, q.d * .2, '#c3c8cb', 10) + q.C(q.w / 2, q.d * .76, q.w * .12, '#6fa8c9'),
  miniw: q => q.R(0, 0, q.w, q.d, q.color, 20, 1.3) + q.C(q.w / 2, q.d * .48, q.m * .3, '#cdd8e2') + q.R(q.w * .3, q.d * .92, q.w * .4, q.d * .04, q.dk, 6),
  topw: q => q.R(0, 0, q.w, q.d, q.color, 26, 1.3) + q.R(q.w * .05, 0, q.w * .9, q.d * .17, '#2b2f33', 12) + q.R(q.w * .08, q.d * .22, q.w * .84, q.d * .7, '#7d8b96', 60) + q.C(q.w / 2, q.d * .56, q.m * .27, '#cdd8e2'),
  minid: q => q.R(0, 0, q.w, q.d, q.color, 40, 1.3) + q.C(q.w / 2, q.d * .55, q.m * .28, '#cdd8e2'),
  shoec: q => q.R(0, 0, q.w, q.d, q.color, 16, 1.3) + q.R(q.w * .06, q.d * .9, q.w * .88, q.d * .1, '#6f858f', 4) + [.32, .68].map(k => q.R(q.w * k - q.w * .1, q.d * .24, q.w * .2, q.d * .52, '#8a6a4f', 40)).join(''),
  acTw: q => q.R(0, 0, q.w, q.d, q.color, 90, 1.4) + q.R(q.w * .08, q.d * .74, q.w * .12, q.d * .2, '#59616a', 10) + q.R(q.w * .8, q.d * .74, q.w * .12, q.d * .2, '#59616a', 10) + q.C(q.w / 2, q.d * .42, q.m * .22, q.lt),
  acPn: q => q.R(0, 0, q.w, q.d, q.dk, 40, 1.3) + q.R(0, q.d * .62, q.w, q.d * .3, q.color, 16) + [.2, .35, .5, .65, .8].map(k => q.C(q.w * k, q.d * .77, 6, '#8d969e')).join(''),
  acWl: q => q.R(0, 0, q.w, q.d, q.color, 40, 1.3) + q.R(q.w * .06, q.d * .7, q.w * .88, q.d * .16, '#aeb7bd', 14) + `<line x1="0" y1="0" x2="${q.w}" y2="0" stroke="#5b8def" stroke-width="2" vector-effect="non-scaling-stroke"/>`,
  acWn: q => q.R(0, 0, q.w, q.d, q.color, 20, 1.3) + q.R(q.w * .12, q.d * .84, q.w * .76, q.d * .1, '#8d969e', 8) + `<line x1="0" y1="0" x2="${q.w}" y2="0" stroke="#5b8def" stroke-width="2" vector-effect="non-scaling-stroke"/>`,
  acPt: q => q.R(0, 0, q.w, q.d, q.color, 60, 1.3) + q.R(q.w * .1, q.d * .56, q.w * .8, q.d * .28, '#8d969e', 20) + q.C(q.w / 2, q.d * .2, q.m * .14, '#c3c8cb'),
  acOt: q => q.R(0, 0, q.w, q.d, q.color, 12, 1.4) + [.15, .3, .45, .6, .75, .9].map(k => q.ln(q.w * k, q.d * .1, q.w * k, q.d * .9, .35)).join('') + q.R(q.w * .08, q.d * .9, q.w * .58, q.d * .1, '#8d969e', 4),
  purS: q => q.R(0, 0, q.w, q.d, q.color, 40, 1.3) + q.C(q.w / 2, q.d / 2, q.m * .34, q.lt) + q.C(q.w / 2, q.d / 2, q.m * .1, '#59616a'),
  humid: q => q.C(q.w / 2, q.d / 2, q.m * .49, q.color) + q.C(q.w / 2, q.d / 2, q.m * .3, '#cfe0e6') + q.C(q.w / 2, q.d / 2, q.m * .1, '#fff'),
  circ: q => q.C(q.w / 2, q.d / 2, q.m * .46, q.color) + q.C(q.w / 2, q.d * .55, q.m * .34, q.lt) + q.C(q.w / 2, q.d * .55, q.m * .1, q.dk),
  radi: q => [0, 1, 2, 3, 4, 5, 6].map(i => q.R(q.w * (.02 + .125 * i), q.d * .06, q.w * .1, q.d * .88, q.color, 14)).join('') + q.R(q.w * .88, q.d * .16, q.w * .12, q.d * .68, '#59616a', 10),
  robo: q => q.R(0, 0, q.w, q.d * .62, q.color, 40, 1.3) + q.C(q.w / 2, q.d - Math.min(q.w * .4, q.d * .36), Math.min(q.w * .4, q.d * .36), '#dfe3e6') + q.C(q.w / 2, q.d - Math.min(q.w * .4, q.d * .36), 40, '#4a4f55'),
  stick: q => q.R(0, 0, q.w, q.d, q.color, 60, 1.3) + q.R(q.w * .22, q.d * .1, q.w * .56, q.d * .42, q.dk, 30) + q.C(q.w / 2, q.d * .58, q.m * .13, '#59616a') + q.R(q.w * .12, q.d * .78, q.w * .76, q.d * .14, '#8d969e', 16),
  tvSt: q => q.R(q.w * .22, q.d * .14, q.w * .56, q.d * .72, '#8d969e', 16, 1) + q.R(0, q.d * .36, q.w, Math.max(28, q.d * .16), q.color, 5, 1.4) + `<line x1="0" y1="${q.d * .36 + Math.max(28, q.d * .16)}" x2="${q.w}" y2="${q.d * .36 + Math.max(28, q.d * .16)}" stroke="#5b8def" stroke-width="2" vector-effect="non-scaling-stroke"/>`,
  stby: q => q.C(q.w / 2, q.d / 2, Math.min(q.w, q.d) * .49, q.color) + q.R(0, q.d * .5, q.w, 42, '#2b2f33', 8, 1.3) + q.C(q.w / 2, q.d * .44, 30, q.dk),
  sbar: q => q.R(0, 0, q.w, q.d, q.color, q.d * .3, 1.2) + q.C(q.w / 2, q.d / 2, q.d * .16, '#8d969e'), woof: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.3) + q.R(q.w * .1, q.d * .9, q.w * .8, q.d * .06, '#59616a', 4),
  mfr: q => q.R(0, 0, q.w, q.d * .6, q.color, 8, 1.3) + q.R(0, q.d * .6, q.w, q.d * .16, '#d9c4a8', 3), spk6: q => q.R(0, 0, q.w, q.d, q.color, 40, 1.3) + q.R(q.w * .08, q.d * .86, q.w * .84, q.d * .1, '#59616a', 10),
  proj: q => q.R(0, 0, q.w, q.d, q.color, 50, 1.3) + q.R(q.w * .28, q.d * .06, q.w * .44, q.d * .26, '#2b2f33', 26) + q.R(q.w * .06, q.d * .72, q.w * .88, q.d * .2, q.dk, 20), projS: q => q.R(0, 0, q.w, q.d, q.color, 20, 1.3) + q.R(q.w * .2, q.d * .08, q.w * .6, q.d * .26, '#2b2f33', 10),
  ps5: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.2) + (q.w > q.d ? q.R(0, q.d * .86, q.w, q.d * .14, '#23272b', 4) : q.R(q.w * .3, 0, q.w * .4, q.d, '#23272b', 4)), xbox: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.3) + q.C(q.w / 2, q.d / 2, q.m * .38, '#3f7f3f'), nsw: q => q.R(0, 0, q.w, q.d, q.color, 10, 1.2) + q.R(q.w * .12, q.d * .3, q.w * .76, q.d * .3, '#59616a', 4),
  tiiun: q => q.R(0, 0, q.w, q.d, q.color, 14, 1.3) + q.R(q.w * .05, q.d * .9, q.w * .9, q.d * .08, '#8fb7c4', 4) + [.28, .5, .72].map(k => q.C(q.w * k, q.d * .46, q.w * .1, '#7aa077')).join(''), tiiunm: q => q.R(0, 0, q.w, q.d, q.color, 30, 1.2) + [.2, .4, .6, .8].map(k => q.C(q.w * k, q.d * .5, q.d * .24, '#7aa077')).join(''),
  moni: q => q.R(q.w * .3, q.d * .1, q.w * .4, q.d * .8, '#aeb4b8', 10, 1) + q.R(0, q.d * .42, q.w, 45, q.color, 6, 1.3), aio: q => q.R(q.w * .3, q.d * .05, q.w * .4, q.d * .9, '#aeb4b8', 10, 1) + q.R(0, q.d * .42, q.w, 48, q.color, 6, 1.3),
  tower: q => q.R(0, 0, q.w, q.d, q.color, 8, 1.3) + [.3, .4, .5, .6].map(k => q.ln(q.w * .2, q.d * k, q.w * .8, q.d * k, .6)).join('') + q.C(q.w / 2, q.d * .92, 10, '#8fd3ff'),
  print: q => q.R(0, 0, q.w, q.d, q.color, 16, 1.3) + q.R(q.w * .1, q.d * .1, q.w * .8, q.d * .56, '#cfd8dd', 6) + q.R(q.w * .2, q.d * .82, q.w * .6, q.d * .18, '#ffffff', 3)
});
/* ---- 입체 모양 (m 단위, +z = 앞) ---- */
const SIDE6 = '#a3a8ab', DARK6 = '#1b1f23';
function doors6(q, rows, o) { // 냉장고 문. rows = [높이 비율, 칸 수] 아래부터. 손잡이는 문 사이 홈
  o = o || {}; const z = q.D / 2, f = .035, top = q.H - .012, th = .055, g = .007, x0 = -q.W / 2 + .003, W = q.W - .006, sum = rows.reduce((a, r) => a + r[0], 0);
  q.boxAt(q.W - .004, q.H - f, q.D - th - .006, 0, f + (q.H - f) / 2, -(th + .006) / 2, q.paint(o.side || SIDE6), .006); q.boxAt(q.W - .06, f, q.D - .14, 0, f / 2, -.03, q.black); q.boxAt(W - .02, top - f, .01, 0, (top + f) / 2, z - th - .002, q.paint(DARK6), .001);
  let y = f; rows.forEach(([k, n], r) => { const h = (top - f) * k / sum, w = W / n; for (let i = 0; i < n; i++) q.boxAt(w - g, h - (r < rows.length - 1 ? .022 : g), th - .008, x0 + w * (i + .5), y + (h - (r < rows.length - 1 ? .022 : g)) / 2, z - th / 2 + .002, o.up && r === rows.length - 1 ? o.up : q.base, .005); y += h; });
}
const face6 = (q, w, h, x, y, m, p) => q.boxAt(w, h, .004, x, y, q.D / 2 + (p || .001), m, .001);
const scr6 = () => mt3('screen', { color: '#10151b', roughness: .12, envMapIntensity: 1.3 });
const scrOn6 = () => mt3('screenOn', { color: '#2e4a63', emissive: '#3f6f98', emissiveIntensity: .35, roughness: .18, envMapIntensity: .8 });
const disc6 = (q, r, h, x, y, z, m) => { const c = q.cyl(r, h, x, y, z, m); c.rotation.x = Math.PI / 2; return c; };
const ring6 = (q, r, t, x, y, z, m) => q.put(new q.T.TorusGeometry(r, t, 10, 44), x, y, z, m);
const leaf6 = (q, x, y, z, r) => { for (let i = 0; i < 6; i++) { const a = i * 1.047, b = q.ball(r, x + Math.cos(a) * r * .9, y + r * (.7 + (i % 2) * .5), z + Math.sin(a) * r * .9, q.paint(i % 2 ? '#7fa568' : '#5f8a52')); b.scale.set(1, .55, 1); } };
Object.assign(MODEL3, {
  fr2: q => { doors6(q, [[1, 2]]); [-1, 1].forEach(a => { q.boxAt(.016, q.H * .5, .022, a * .034, q.H * .56, q.D / 2 + .022, q.metal('#c5c9cc'), .004); [-.22, .22].forEach(k => q.boxAt(.012, .014, .024, a * .034, q.H * (.56 + k), q.D / 2 + .008, q.metal('#c5c9cc'), .002)); }); face6(q, .1, .035, -q.W * .25, q.H * .72, q.glow('#bfe4ff', .5)); },
  fr4: q => doors6(q, [[.41, 2], [.59, 2]]), fr1: q => doors6(q, [[1, 1]]), frB: q => doors6(q, [[.42, 1], [.58, 1]]),
  frT: q => { doors6(q, [[.67, 1], [.33, 1]]); [.52, .8].forEach((k, i) => q.boxAt(.018, i ? .22 : .42, .022, -q.W * .42, q.H * k - (i ? .02 : .1), q.D / 2 + .012, q.metal('#c5c9cc'), .004)); },
  fr4d: q => { doors6(q, [[.41, 2], [.59, 2]]); const x = -q.W * .26, y = q.H * .66; face6(q, .2, .34, x, y, q.paint('#23272b'), .002); face6(q, .15, .16, x, y - .06, q.paint('#0f1316'), .004); q.boxAt(.03, .03, .03, x, y + .035, q.D / 2 + .012, q.metal()); face6(q, .12, .03, x, y + .12, q.glow('#bfe4ff', .9), .005); },
  kimS: q => doors6(q, [[.23, 1], [.23, 1], [.54, q.W < .72 ? 1 : 2]]),
  kimT: q => { const n = q.W > .8 ? 2 : 1, w = q.W / n; q.boxAt(q.W, q.H - .09, q.D, 0, .02 + (q.H - .09) / 2, 0, q.base, .014); q.boxAt(q.W - .06, .03, q.D - .08, 0, .015, 0, q.black); for (let i = 0; i < n; i++) q.boxAt(w - .008, .07, q.D - .015, -q.W / 2 + w * (i + .5), q.H - .036, .004, q.light, .02); face6(q, q.W * .3, .045, 0, q.H - .13, q.paint(DARK6)); face6(q, q.W * .12, .014, 0, q.H - .13, q.glow('#bfe4ff', .9), .003); },
  dishT: q => { q.boxAt(q.W, q.H - .015, q.D, 0, q.H / 2 + .007, 0, q.base, .025); face6(q, q.W * .92, q.H * .66, 0, q.H * .42, q.paint('#23272b')); face6(q, q.W * .8, q.H * .5, 0, q.H * .42, q.glass(), .004); face6(q, q.W * .3, .02, 0, q.H * .86, q.glow('#bfe4ff', .8)); q.boxAt(q.W * .5, .012, .016, 0, q.H * .78, q.D / 2 + .008, q.metal()); },
  mwave: q => { q.boxAt(q.W, q.H - .012, q.D - .02, 0, q.H / 2 + .006, -.01, q.base, .012); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => q.cyl(.012, .014, a * q.W * .42, .007, b * q.D * .38, q.black)); q.boxAt(q.W * .76, q.H - .03, .018, -q.W * .115, q.H / 2 + .006, q.D / 2 - .01, q.base, .004); face6(q, q.W * .62, q.H * .62, -q.W * .115, q.H * .52, q.paint('#14181b'), .001); q.boxAt(.014, q.H * .7, .02, q.W * .235, q.H * .52, q.D / 2 + .01, q.metal('#c5c9cc'), .004); q.boxAt(q.W * .22, q.H - .03, .018, q.W * .385, q.H / 2 + .006, q.D / 2 - .01, q.dark, .004); face6(q, q.W * .15, .03, q.W * .385, q.H * .82, q.glow('#bfe4ff', .9)); disc6(q, Math.min(.024, q.H * .1), .016, q.W * .385, q.H * .4, q.D / 2 + .008, q.metal()); },
  induc: q => { const h = q.H > .07 ? q.H : .008; if (h > .02) q.boxAt(q.W - .03, h - .006, q.D - .03, 0, (h - .006) / 2, 0, q.metal('#8d9297'), .004); q.boxAt(q.W, .007, q.D, 0, h - .0035, 0, mt3('glasstop', { color: '#14171a', roughness: .1, envMapIntensity: 1.2 }), .003); [[-.22, -.16, .085], [.24, -.18, .07], [-.2, .2, .075]].forEach(([x, z, r]) => { const c = ring6(q, r, .0014, q.W * x, h + .0005, q.D * z, q.paint('#9aa1a6')); c.rotation.x = Math.PI / 2; }); q.boxAt(q.W * .26, .001, .02, q.W * .02, h + .0004, q.D * .42, q.glow('#ff8a6a', .8), .0004); },
  induc1: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, .012); [.09, .05].forEach(r => { const c = ring6(q, r, .0014, 0, q.H + .0005, -q.D * .06, q.paint('#c5c9cc')); c.rotation.x = Math.PI / 2; }); q.boxAt(q.W * .4, .001, .02, 0, q.H + .0004, q.D * .4, q.glow('#ff8a6a', .8), .0004); },
  airf: q => { const a = q.W / 2, b = q.D * .45; q.loft([[0, a * .8, b * .84, 0, 3], [.012, a * .84, b * .88, 0, 3], [q.H * .5, a, b, 0, 3], [q.H * .88, a * .94, b * .95, 0, 3], [q.H, a * .66, b * .7, 0, 3], [q.H, .001, .001]], 0, 0, -q.D * .04, q.base, 44); q.boxAt(.07, .035, .06, 0, q.H * .36, q.D / 2 - .03, q.dark, .01); q.boxAt(q.W * .3, .001, q.D * .2, 0, q.H + .001, q.D * .02, q.glow('#ffb38a', .5), .0004); },
  rice: q => { const a = q.W / 2, b = q.D / 2; q.loft([[0, a * .78, b * .8, 0, 3], [q.H * .12, a * .94, b * .95, 0, 3], [q.H * .55, a, b, 0, 3], [q.H * .8, a * .96, b * .96, 0, 3], [q.H * .97, a * .7, b * .72, 0, 3], [q.H, a * .3, b * .3], [q.H, .001, .001]], 0, 0, 0, q.base, 44); const k = q.loft([[q.H * .6, a * 1.003, b * 1.003, 0, 3], [q.H * .615, a * 1.004, b * 1.004, 0, 3]], 0, 0, 0, q.metal(), 44); q.cyl(.03, .016, 0, q.H + .004, -b * .2, q.metal()); const s = q.boxAt(q.W * .42, .05, .006, 0, q.H * .74, b * .965, q.paint(DARK6), .002); s.rotation.x = -.25; const g = q.boxAt(q.W * .2, .022, .003, 0, q.H * .745, b * .972, q.glow('#bfe4ff', 1), .001); g.rotation.x = -.25; },
  coffee: q => { q.boxAt(q.W, q.H * .3, q.D, 0, q.H * .15, 0, q.base, .012); q.boxAt(q.W, q.H, q.D * .6, 0, q.H / 2, -q.D * .2, q.base, .014); q.boxAt(q.W, q.H * .28, q.D * .86, 0, q.H * .86, -q.D * .07, q.base, .014); q.boxAt(q.W * .8, .01, q.D * .3, 0, q.H * .3 + .003, q.D * .32, q.metal(), .002); q.boxAt(.07, .07, .05, 0, q.H * .66, q.D * .2, q.metal('#8d9297'), .006); [-1, 1].forEach(a => q.cyl(.005, .03, a * .014, q.H * .54, q.D * .22, q.metal())); q.loft([[q.H * .31, .022, .022], [q.H * .5, .036, .036], [q.H * .5, .032, .032], [q.H * .33, .001, .001]], 0, 0, q.D * .28, q.paint('#fbfaf6'), 24); q.boxAt(q.W * .5, .03, .004, 0, q.H * .88, q.D * .36 + .002, q.glow('#bfe4ff', .7), .001); q.loft([[q.H, .05, .05], [q.H + .03, .06, .06], [q.H + .03, .001, .001]], 0, 0, -q.D * .2, q.glass(), 24); },
  caps: q => { q.boxAt(q.W * .8, .03, q.D, 0, .015, 0, q.base, .012); q.loft([[0, q.W * .36, q.D * .22], [q.H * .7, q.W * .36, q.D * .22], [q.H * .72, .001, .001]], 0, 0, -q.D * .26, q.glass(), 30); q.loft([[q.H * .02, q.W * .24, q.W * .24], [q.H * .6, q.W * .26, q.W * .26], [q.H * .62, q.W * .46, q.D * .24], [q.H * .94, q.W * .48, q.D * .25], [q.H, q.W * .34, q.D * .18], [q.H, .001, .001]], 0, 0, -q.D * .02, q.base, 36); q.cyl(q.W * .2, .025, 0, q.H * .58, q.D * .18, q.metal()); q.loft([[.032, .026, .026], [.12, .04, .04], [.12, .036, .036], [.04, .001, .001]], 0, 0, q.D * .28, q.paint('#fbfaf6'), 24); },
  toast: q => { q.boxAt(q.W, q.H - .015, q.D - .01, 0, q.H / 2 + .007, -.005, q.base, .012); face6(q, q.W * .92, q.H * .56, 0, q.H * .56, q.paint('#3b2a1c')); face6(q, q.W * .88, q.H * .5, 0, q.H * .56, q.glass(), .004); q.boxAt(q.W * .7, .01, .016, 0, q.H * .9, q.D / 2 + .012, q.metal('#b9a07a'), .003); [-.18, .18].forEach(k => disc6(q, .016, .014, q.W * k, q.H * .15, q.D / 2 + .004, q.metal('#b9a07a'))); },
  foodw: q => { q.boxAt(q.W, q.H - .012, q.D, 0, q.H / 2 + .006, 0, q.base, .04); q.boxAt(q.W - .02, .004, q.D * .5, 0, q.H + .001, -q.D * .1, q.dark, .002); q.boxAt(q.W * .5, .002, .03, 0, q.H + .001, q.D * .34, q.glow('#bfe4ff', .8), .0006); },
  wpur: q => { const d = q.D * .8; q.boxAt(q.W, q.H, d, 0, q.H / 2, -q.D * .1, q.base, .016); q.boxAt(q.W * .96, .022, q.D * .3, 0, .011, q.D * .34, q.light, .006); q.boxAt(q.W * .78, .004, q.D * .16, 0, .023, q.D * .38, q.metal('#aeb4b8'), .001); q.boxAt(q.W * .5, .05, .05, 0, q.H * .74, q.D * .31, q.dark, .008); q.cyl(.007, .03, 0, q.H * .74 - .035, q.D * .325, q.metal()); q.boxAt(q.W * .5, .002, .03, 0, q.H + .001, q.D * .18, q.glow('#bfe4ff', .9), .0006); },
  miniw: q => { q.boxAt(q.W, q.H - .02, q.D - .03, 0, q.H / 2 + .01, -.015, q.base, .01); q.boxAt(q.W - .008, q.H - .05, .028, 0, q.H / 2 + .01, q.D / 2 - .015, q.base, .006); q.boxAt(q.W * .5, .02, .01, 0, q.H * .86, q.D / 2 + .001, q.paint(DARK6), .003); face6(q, q.W * .16, .03, q.W * .36, q.H * .8, q.glow('#bfe4ff', .8)); },
  topw: q => { const y = q.H - .1; q.boxAt(q.W, y - .02, q.D, 0, y / 2 + .01, 0, q.base, .018); q.boxAt(q.W, .1, q.D * .2, 0, q.H - .05, -q.D * .4, q.base, .012); const p = q.boxAt(q.W * .86, .003, q.D * .11, 0, q.H - .03, -q.D * .285, q.paint(DARK6), .001); p.rotation.x = .75; const g = q.boxAt(q.W * .2, .003, .03, q.W * .1, q.H - .026, -q.D * .282, q.glow('#bfe4ff', .8), .001); g.rotation.x = .75; const lid = q.boxAt(q.W * .9, .024, q.D * .7, 0, y + .008, q.D * .12, mt3('lid6', { color: '#2a3138', roughness: .12, envMapIntensity: 1.2 }), .01); lid.castShadow = true; q.boxAt(q.W * .3, .012, .02, 0, y + .024, q.D * .43, q.metal(), .004); },
  minid: q => { q.boxAt(q.W, q.H - .02, q.D, 0, q.H / 2 + .01, 0, q.base, .03); const y = q.H * .5, r = q.W * .32; ring6(q, r, .016, 0, y, q.D / 2 + .004, q.metal('#cfd3d6')); disc6(q, r * .95, .008, 0, y, q.D / 2 + .003, q.paint('#20262b')); face6(q, q.W * .3, .03, q.W * .2, q.H * .9, q.glow('#bfe4ff', .7)); },
  shoec: q => { const n = q.H > 1.05 ? 3 : 2; q.boxAt(q.W, q.H, .02, 0, q.H / 2, -q.D / 2 + .01, q.base); [-1, 1].forEach(a => q.boxAt(.02, q.H, q.D - .02, a * (q.W / 2 - .01), q.H / 2, -.01, q.base, .004)); q.boxAt(q.W, .04, q.D - .02, 0, q.H - .02, -.01, q.base, .004); q.boxAt(q.W, .16, q.D - .02, 0, .08, -.01, q.base, .004); for (let i = 0; i < n; i++) { const y = .17 + (q.H - .22) * i / n; q.boxAt(q.W - .04, .008, q.D - .06, 0, y, -.01, q.metal('#c5c9cc'), .001); [-1, 1].forEach(a => { q.loft([[y + .005, .036, .12, 0, 3], [y + .03, .038, .125, 0, 3], [y + .06, .034, .1, -.02, 3], [y + .1, .028, .04, -.06], [y + .1, .001, .001, -.06]], a * .052, 0, 0, q.paint(['#8a6a4f', '#f1eee8', '#3f4a55'][i % 3]), 24); }); } q.boxAt(q.W - .01, q.H - .2, .012, 0, .16 + (q.H - .2) / 2, q.D / 2 - .008, q.glass(), .002); face6(q, q.W * .3, .02, 0, .1, q.glow('#bfe4ff', .8)); },
  acTw: q => { const z = q.D / 2; q.boxAt(q.W, .04, q.D, 0, .02, 0, q.dark, .012); q.boxAt(q.W - .01, q.H - .05, q.D - .01, 0, .04 + (q.H - .05) / 2, 0, q.base, Math.min(.06, q.D * .2)); [-1, 1].forEach(a => { q.boxAt(.034, q.H * .56, .01, a * (q.W / 2 - .062), q.H * .64, z - .003, q.paint('#3a4147'), .004); for (let i = 0; i < 14; i++) q.boxAt(.03, .004, .012, a * (q.W / 2 - .062), q.H * (.38 + i * .04), z - .001, q.paint('#8d969e'), .001); }); q.boxAt(q.W * .5, q.H * .9, .006, 0, q.H * .52, z - .001, q.light, .002); face6(q, .06, .014, 0, q.H * .84, q.glow('#bfe4ff', 1), .004); },
  acPn: q => { const z = q.D / 2; q.boxAt(q.W, .03, q.D, 0, .015, 0, q.dark, .008); q.boxAt(q.W - .02, q.H - .04, q.D * .72, 0, .03 + (q.H - .04) / 2, -q.D * .08, q.paint('#e9eaea'), .02); q.boxAt(q.W, q.H * .56, .03, 0, q.H - q.H * .28, z - q.D * .2, q.paint('#f1f1ef'), .008); for (let i = 0; i < 26; i++) q.boxAt(q.W * .86, .003, .003, 0, q.H * (.5 + i * .018), z - q.D * .2 + .0155, q.paint('#c9cdd0'), .0005); q.boxAt(q.W, q.H * .4, .03, 0, .03 + q.H * .2, z - q.D * .2, q.base, .008); q.boxAt(.07, .012, .004, 0, q.H * .455, z - q.D * .2 + .016, q.glow('#bfe4ff', 1), .001); },
  acWl: q => { q.boxAt(q.W, q.H, q.D - .01, 0, q.H / 2, -.005, q.base, Math.min(.045, q.H * .16)); const l = q.boxAt(q.W * .9, .06, .008, 0, q.H * .14, q.D * .4, q.dark, .003); l.rotation.x = .7; const s = q.boxAt(q.W * .88, .02, .006, 0, q.H * .05, q.D * .26, q.paint('#3a4147'), .002); s.rotation.x = 1.2; for (let i = 0; i < 9; i++) q.boxAt(q.W * .9, .002, .008, 0, q.H - .0005, -q.D * .38 + i * q.D * .08, q.paint('#aeb7bd'), .0005); face6(q, .05, .012, q.W * .38, q.H * .36, q.glow('#bfe4ff', 1), -.004); },
  acWn: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, .02); q.boxAt(q.W * .72, q.H * .34, .006, 0, q.H * .76, q.D / 2, q.paint('#3a4147'), .003); for (let i = 0; i < 12; i++) q.boxAt(q.W * .7, .006, .01, 0, q.H * (.61 + i * .027), q.D / 2 + .002, q.light, .001); for (let i = 0; i < 9; i++) q.boxAt(q.W * .66, .003, .004, 0, q.H * (.12 + i * .035), q.D / 2 + .001, q.paint('#b9bec2'), .0005); face6(q, .05, .014, 0, q.H * .52, q.glow('#bfe4ff', 1)); },
  acPt: q => { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => { const c = q.cyl(.022, .024, a * q.W * .38, .022, b * q.D * .34, q.black); c.rotation.z = Math.PI / 2; }); q.boxAt(q.W, q.H - .04, q.D * .84, 0, .04 + (q.H - .04) / 2, q.D * .08, q.base, .05); const l = q.boxAt(q.W * .8, .012, q.D * .24, 0, q.H - .012, q.D * .3, q.paint('#3a4147'), .003); l.rotation.x = .3; for (let i = 0; i < 8; i++) face6(q, q.W * .7, .004, 0, q.H * (.18 + i * .045), q.paint('#b9bec2')); const h = q.cyl(.07, q.D * .14, 0, q.H * .72, -q.D * .42, q.paint('#dfe3e4')); h.rotation.x = Math.PI / 2; face6(q, .08, .02, 0, q.H * .78, q.glow('#bfe4ff', .9)); },
  acOt: q => { const z = q.D / 2, r = Math.min(q.H * .42, q.W * .3), x = -q.W * .17, y = q.H * .52; [-1, 1].forEach(a => q.boxAt(.06, .04, q.D * .96, a * q.W * .34, .02, 0, q.black)); q.boxAt(q.W, q.H - .04, q.D - .02, 0, .04 + (q.H - .04) / 2, -.01, q.base, .01); disc6(q, r, .008, x, y, z - .008, q.paint('#2b2f33')); for (let i = 1; i < 8; i++) ring6(q, r * i / 7, .0035, x, y, z + .002, q.paint('#cfd3d4')); for (let i = 0; i < 4; i++) { const b = q.boxAt(r * 1.98, .006, .006, x, y, z + .002, q.paint('#cfd3d4'), .001); b.rotation.z = i * Math.PI / 4; } for (let i = 0; i < 10; i++) q.boxAt(.004, q.H * .7, .004, q.W * (.2 + i * .028), q.H * .52, z - .008, q.dark, .001); },
  purS: q => { q.boxAt(q.W, q.H - .02, q.D, 0, .02 + (q.H - .02) / 2, 0, q.base, .035); q.boxAt(q.W * .84, .02, q.D * .84, 0, .01, 0, q.black); const n = Math.round(q.H * .62 / .022); for (let i = 0; i < n; i++) [[0, q.D / 2, 0], [0, -q.D / 2, 0], [q.W / 2, 0, 1], [-q.W / 2, 0, 1]].forEach(([x, z, r]) => q.boxAt(r ? .003 : q.W * .8, .005, r ? q.D * .8 : .003, x, .07 + i * .022, z, q.paint('#c9ccc9'), .0008)); q.cyl(q.W * .36, .006, 0, q.H + .001, 0, q.paint('#3a4147')); for (let i = 1; i < 5; i++) { const c = ring6(q, q.W * .08 * i, .0025, 0, q.H + .005, 0, q.light); c.rotation.x = Math.PI / 2; } face6(q, .05, .014, 0, q.H * .88, q.glow('#8fd3ff', 1)); },
  humid: q => { const r = q.W / 2, h = q.H; q.loft([[0, r * .96, r * .96], [.02, r, r], [h * .54, r, r], [h * .545, r * .96, r * .96]], 0, 0, 0, q.base, 48); q.loft([[h * .545, r * .95, r * .95], [h * .9, r * .95, r * .95]], 0, 0, 0, q.glass(), 48); q.cyl(r * .5, h * .36, 0, h * .72, 0, q.paint('#dfeaec')); q.loft([[h * .9, r, r], [h * .985, r, r], [h, r * .9, r * .9], [h, r * .5, r * .5], [h * .96, r * .42, r * .42], [h * .96, .001, .001]], 0, 0, 0, q.base, 48); q.boxAt(.07, .02, .004, 0, h * .46, r * .997, q.glow('#bfe4ff', .9), .001); },
  circ: q => { const r = q.W * .46, y = q.H - r - .005; q.loft([[0, q.W * .46, q.W * .46], [.018, q.W * .46, q.W * .46], [.034, .04, .04]], 0, 0, 0, q.base, 40); q.cyl(.017, y - r * .6, 0, (y - r * .6) / 2 + .01, 0, q.metal('#dfe2e3')); const b = q.loft([[0, r * .55, r * .55], [.06, r * .9, r * .9], [.13, r, r], [.15, r, r], [.15, r * .94, r * .94]], 0, 0, 0, q.base, 44); b.rotation.x = Math.PI / 2; b.position.set(0, y, -.09); disc6(q, r * .9, .01, 0, y, .035, q.paint('#3a4147')); for (let i = 1; i < 7; i++) ring6(q, r * .95 * i / 6, .0022, 0, y, .062, q.base); for (let i = 0; i < 12; i++) { const s = q.boxAt(r * .94, .0035, .0035, Math.cos(i * .5236) * r * .48, y + Math.sin(i * .5236) * r * .48, .062, q.base, .0008); s.rotation.z = i * .5236; } disc6(q, r * .2, .02, 0, y, .064, q.base); },
  radi: q => { const n = 7, w = q.W * .86; for (let i = 0; i < n; i++) { const x = -q.W / 2 + w * (i + .5) / n; q.boxAt(w / n * .5, q.H - .13, q.D * .62, x, .1 + (q.H - .13) / 2, 0, q.base, .018); q.boxAt(w / n * .92, q.H - .2, q.D * .5, x, .1 + (q.H - .13) / 2, 0, q.light, .004); } q.boxAt(q.W * .12, q.H - .1, q.D * .66, q.W * .43, .09 + (q.H - .1) / 2, 0, q.paint('#3f454b'), .012); [-1, 1].forEach(a => { q.boxAt(.03, .02, q.D, a * q.W * .34, .06, 0, q.black, .004); [-1, 1].forEach(b => { const c = q.cyl(.025, .02, a * q.W * .34, .025, b * q.D * .42, q.black); c.rotation.z = Math.PI / 2; }); }); disc6(q, .02, .014, q.W * .43, q.H * .7, q.D * .34, q.metal()); },
  robo: q => { const r = Math.min(q.W * .42, q.D * .4), d = q.D * .62; q.boxAt(q.W, .02, q.D, 0, .01, 0, q.dark, .008); q.boxAt(q.W, q.H * .7, d, 0, q.H * .65, -q.D / 2 + d / 2, q.base, .035); [-1, 1].forEach(a => q.boxAt(q.W * .1, q.H * .34, d, a * q.W * .45, q.H * .18, -q.D / 2 + d / 2, q.base, .01)); q.boxAt(q.W * .8, q.H * .32, .01, 0, q.H * .17, -q.D / 2 + .02, q.black); q.cyl(r, .075, 0, .06, q.D / 2 - r, q.light); q.cyl(r * .98, .004, 0, .099, q.D / 2 - r, q.paint('#dfe3e4')); q.cyl(.045, .022, 0, .11, q.D / 2 - r - .02, q.paint('#3a4147')); q.boxAt(q.W * .3, .012, .004, 0, q.H * .86, -q.D / 2 + d + .001, q.glow('#bfe4ff', .9), .001); },
  stick: q => { const b = Math.min(.755, q.H * .78), w = Math.min(.26, q.W * .86); q.boxAt(q.W * .96, .025, q.D * .96, 0, .0125, 0, q.dark, .01); q.boxAt(w, b - .02, q.D * .42, 0, .02 + (b - .02) / 2, -q.D * .24, q.base, .03); q.tube([[0, .06, q.D * .2], [0, q.H * .72, q.D * .1]], .014, q.metal('#c5c9cc')); q.boxAt(q.W * .8, .055, .1, 0, .052, q.D * .24, q.paint('#4a5057'), .014); const m = q.cyl(.045, .2, 0, q.H * .78, q.D * .06, q.paint('#59616a')); m.rotation.x = .12; q.loft([[0, .04, .04], [.13, .045, .045], [.13, .001, .001]], 0, q.H * .66, q.D * .17, q.glass(), 24); q.tube([[0, q.H * .84, q.D * .04], [0, q.H - .02, -q.D * .06], [0, q.H - .03, -q.D * .16], [0, q.H * .84, -q.D * .12]], .013, q.paint('#3a4147')); q.boxAt(w * .4, .012, .004, 0, b * .9, -q.D * .03 + .001, q.glow('#bfe4ff', .8), .001); },
  tvSt: q => { const foot = Math.min(.09, q.H * .075), h = q.H - foot, z = -q.D * .06; q.boxAt(q.W, h, .028, 0, foot + h / 2, z, q.black, .004); q.boxAt(q.W * .6, h * .5, .035, 0, foot + h * .34, z - .026, q.paint('#30353a'), .006); q.boxAt(q.W - .014, h - .016, .003, 0, foot + h / 2, z + .0148, scr6(), .001); q.boxAt(q.W * .3, .012, q.D * .94, 0, .006, 0, q.metal('#8d9297'), .003); q.boxAt(q.W * .2, foot + .06, .026, 0, (foot + .06) / 2, z - .02, q.metal('#8d9297'), .004); },
  stby: q => { const r = Math.min(q.W, q.D) / 2, sh = q.W * .585, z = q.D * .02; q.loft([[.02, r * .97, r * .97], [.035, r, r], [.05, r * .97, r * .97], [.055, .03, .03]], 0, 0, 0, q.base, 48); for (let i = 0; i < 5; i++) q.ball(.018, Math.cos(i * 1.2566) * r * .75, .018, Math.sin(i * 1.2566) * r * .75, q.black); q.cyl(.021, q.H - sh * .5 - .05, 0, .05 + (q.H - sh * .5 - .05) / 2, -.03, q.base); q.boxAt(.1, .1, .05, 0, q.H - sh / 2, -.02, q.base, .012); q.boxAt(q.W, sh, .028, 0, q.H - sh / 2, z + .012, q.base, .012); q.boxAt(q.W - .02, sh - .02, .003, 0, q.H - sh / 2, z + .0268, scr6(), .001); },
  sbar: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, Math.min(q.H, q.D) * .3); q.boxAt(q.W * .96, q.H * .62, .003, 0, q.H * .5, q.D / 2, q.paint('#3f454b'), .001); face6(q, .05, .008, q.W * .4, q.H * .5, q.glow('#bfe4ff', .8), .003); },
  woof: q => { q.boxAt(q.W, q.H - .012, q.D, 0, q.H / 2 + .006, 0, q.base, .01); face6(q, q.W * .9, q.H * .9, 0, q.H * .5, q.fab('#3a3f44')); },
  mfr: q => { q.boxAt(q.W, q.H, q.D * .3, 0, q.H / 2, 0, q.black, .006); const z = q.D * .15; [[q.W, .02, 0, q.H - .01], [q.W, .02, 0, .01], [.02, q.H, q.W / 2 - .01, q.H / 2], [.02, q.H, -q.W / 2 + .01, q.H / 2]].forEach(([w, h, x, y]) => q.boxAt(w, h, .018, x, y, z + .008, q.wood('#b98f64'), .003)); q.boxAt(q.W - .04, q.H - .04, .003, 0, q.H / 2, z + .003, q.paint('#e9e2d5'), .001); q.ball(.055, -.03, q.H * .56, z - .046, q.paint('#c98f6b')); q.boxAt(.12, .01, q.D, 0, .005, 0, q.black, .002); },
  spk6: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, .05); face6(q, q.W * .86, q.H * .8, 0, q.H * .48, q.fab('#3a3f44')); q.boxAt(q.W * .5, .014, .03, 0, q.H + .004, 0, q.dark, .005); },
  proj: q => { q.boxAt(q.W, q.H * .8, q.D, 0, q.H * .4, 0, q.base, .03); q.boxAt(q.W, q.H * .3, q.D * .56, 0, q.H * .85, q.D * .2, q.base, .02); face6(q, q.W * .9, q.H * .6, 0, q.H * .4, q.fab('#c9ccc9')); q.boxAt(q.W * .42, .006, q.D * .22, 0, q.H * .8, -q.D * .24, q.paint('#14171a'), .002); },
  projS: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, .02); q.boxAt(q.W * .6, .004, q.D * .28, 0, q.H + .001, -q.D * .24, q.paint('#14171a'), .001); q.tube([[-q.W * .4, q.H, q.D * .3], [-q.W * .4, q.H + .035, q.D * .3], [q.W * .4, q.H + .035, q.D * .3], [q.W * .4, q.H, q.D * .3]], .005, q.metal()); },
  ps5: q => { const up = q.H > q.W, T = up ? q.W : q.H; const s = (a, m, t, k) => up ? q.boxAt(t, q.H * k, q.D * k, a, q.H / 2, 0, m, .003) : q.boxAt(q.W * k, t, q.D * k, 0, q.H / 2 + a, 0, m, .003); s(0, q.paint('#17191c'), T * .5, .96); s(T * .4, q.base, T * .18, 1); s(-T * .4, q.base, T * .18, 1); },
  xbox: q => { q.boxAt(q.W, q.H, q.D, 0, q.H / 2, 0, q.base, .004); q.cyl(q.W * .4, .003, 0, q.H + .0005, 0, q.paint('#3f7f3f')); for (let i = -2; i < 3; i++) for (let j = -2; j < 3; j++) if (i * i + j * j < 6) q.cyl(.008, .003, i * .024, q.H + .002, j * .024, q.black); q.boxAt(.06, .003, .003, -.03, q.H * .3, q.D / 2, q.black, .0005); disc6(q, .008, .003, -q.W * .32, q.H * .92, q.D / 2, q.paint('#f4f5f6')); },
  nsw: q => { q.boxAt(q.W, q.H * .92, q.D, 0, q.H * .46, 0, q.base, .008); q.boxAt(q.W * .96, q.H * .5, .012, 0, q.H * .75, 0, scr6(), .002); [-1, 1].forEach(a => q.boxAt(.02, q.H * .5, .014, a * q.W * .47, q.H * .75, 0, q.paint(a > 0 ? '#e2574c' : '#3aa6c9'), .004)); },
  tiiun: q => { const w = q.W; q.boxAt(w, q.H, .02, 0, q.H / 2, -q.D / 2 + .01, q.base); [-1, 1].forEach(a => q.boxAt(.03, q.H, q.D - .02, a * (w / 2 - .015), q.H / 2, -.01, q.base, .004)); [[.05, .1], [q.H - .03, .06], [q.H * .52, .06]].forEach(([y, h]) => q.boxAt(w - .02, h, q.D - .03, 0, y, -.01, q.base, .004)); [q.H * .52 - .034, q.H - .064].forEach(y => q.boxAt(w - .1, .006, q.D - .14, 0, y, -.02, q.glow('#fff3dc', 1.6), .001)); [.1, q.H * .52 + .03].forEach(y => { for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) leaf6(q, w * (-.27 + i * .27), y, q.D * (-.18 + j * .32), .045); }); q.boxAt(w - .01, q.H - .01, .01, 0, q.H / 2, q.D / 2 - .006, q.glass(), .002); q.boxAt(.014, q.H * .5, .016, w * .45, q.H * .5, q.D / 2 + .006, q.metal(), .003); },
  tiiunm: q => { q.boxAt(q.W, .07, q.D, 0, .035, 0, q.base, .02); [-1, 1].forEach(a => q.boxAt(.014, q.H - .06, .02, a * (q.W / 2 - .012), .06 + (q.H - .06) / 2, 0, q.base, .004)); q.boxAt(q.W, .018, q.D * .5, 0, q.H - .009, 0, q.base, .006); q.boxAt(q.W * .92, .004, q.D * .3, 0, q.H - .02, 0, q.glow('#fff3dc', 1.6), .001); for (let i = 0; i < 5; i++) leaf6(q, q.W * (-.36 + i * .18), .07, 0, .034); },
  moni: q => { const sh = Math.min(q.W * (q.W > .78 ? .445 : .59), q.H * .82), y = q.H - sh / 2, z = -q.D * .02; q.boxAt(q.W, sh, .022, 0, y, z, q.base, .004); q.boxAt(q.W - .012, sh - .018, .003, 0, y + .003, z + .0125, scrOn6(), .001).castShadow = false; q.boxAt(q.W * .34, .012, q.D * .9, 0, .006, 0, q.paint('#aeb4b8'), .003); q.boxAt(.05, q.H - sh * .5, .018, 0, (q.H - sh * .5) / 2 + .006, z - .03, q.paint('#aeb4b8'), .003); q.boxAt(.1, .1, .02, 0, y, z - .02, q.dark, .004); },
  aio: q => { const sh = q.H * .78, y = q.H - sh / 2, z = -q.D * .02; q.boxAt(q.W, sh, .026, 0, y, z, q.base, .006); q.boxAt(q.W - .016, sh - .05, .003, 0, y + .012, z + .0145, scrOn6(), .001).castShadow = false; q.boxAt(q.W * .36, .012, q.D * .94, 0, .006, 0, q.base, .003); q.boxAt(.09, q.H - sh * .6, .016, 0, (q.H - sh * .6) / 2 + .006, z - .03, q.base, .003); },
  tower: q => { q.boxAt(q.W, q.H - .01, q.D, 0, q.H / 2 + .005, 0, q.base, .006); for (let i = 0; i < 9; i++) face6(q, q.W * .7, .004, 0, q.H * (.2 + i * .04), q.dark); face6(q, q.W * .8, .012, 0, q.H * .8, q.paint('#4a5057')); disc6(q, .009, .004, 0, q.H * .92, q.D / 2 + .001, q.glow('#8fd3ff', 1.2)); },
  print: q => { q.boxAt(q.W, q.H * .82, q.D * .9, 0, q.H * .41, -q.D * .05, q.base, .014); q.boxAt(q.W * .97, q.H * .16, q.D * .84, 0, q.H * .9, -q.D * .07, q.light, .01); q.boxAt(q.W * .7, q.H * .2, .02, 0, q.H * .26, q.D * .4, q.paint('#2b2f33'), .003); q.boxAt(q.W * .56, .003, q.D * .22, 0, q.H * .2, q.D * .4, q.paint('#fbfaf6'), .001); const s = q.boxAt(q.W * .26, .035, .006, -q.W * .3, q.H * .68, q.D * .402, q.glow('#bfe4ff', .6), .001); }
});
/* ---- 앞에 비워 둘 자리 (문 여는 공간) ---- */
Object.keys(ELEC6).forEach(k => { const s = SAME[k] || k, z = /^fr|^kimS/.test(s) || /^fridge/.test(k) ? 900 : /^(washer|dryer|wtower|topw|styler|minid)$/.test(s) ? 700 : { kimT: 700, kimchi: 700, shoec: 500, winec: 600, robo: 500, miniw: 700, tiiun: 500 }[s]; if (z && !CLEAR2[k]) CLEAR2[k] = { b: z }; });

CATALOG.find(c => c.kind === 'plant').cat2 = 'plant'; CATALOG.find(c => c.kind === 'lamp').cat2 = 'deco';
/*__MINE__*/
// 벽걸이 TV: 인치 → 크기 (LG·삼성 제품 본체 크기, 표에 없는 인치는 16:9 화면 + 테두리 8mm. 두께는 벽 브래킷 포함 60mm)
const TV_BODY = { 55: [1228, 708], 65: [1446, 829], 75: [1678, 964], 77: [1719, 989], 83: [1847, 1057], 85: [1890, 1088], 86: [1928, 1108], 98: [2182, 1258], 100: [2230, 1277] };
const TV_INCHES = Object.keys(TV_BODY).map(Number);
function tvSize(inch) {
  const dg = inch * 25.4, k = Math.sqrt(16 * 16 + 9 * 9);
  const b = TV_BODY[inch];
  return { w: b ? b[0] : Math.round(dg * 16 / k + 16), h: b ? b[1] : Math.round(dg * 9 / k + 16), diag: Math.round(dg) };
}
const TV_CENTER = 1100; // 바닥에서 화면 가운데까지 기본 높이 (소파에 앉은 눈높이 근처)
function applyInch(it, inch) {
  const s = tvSize(inch), oldCenter = (it.elev != null ? it.elev + it.h / 2 : TV_CENTER);
  const auto = !it.name || /^벽걸이 TV( \d+인치)?$/.test(it.name);
  it.inch = inch; it.w = s.w; it.h = s.h; it.elev = Math.max(0, Math.round(oldCenter - s.h / 2));
  if (auto) it.name = `벽걸이 TV ${inch}인치`;
}
{ const s = tvSize(55); const c = CATALOG.find(x => x.kind === 'walltv'); c.w = s.w; c.h = s.h; }
const KIND = Object.fromEntries(CATALOG.map(c => [c.kind, c]));
const SWATCH = ['#eee6d8', '#cbb59a', '#b08a64', '#8a6a4f', '#5b4636', '#a9b3a0', '#9fb3c8', '#d9dcdf', '#4a4f55', '#f4f5f6'];

/* 위에서 본 가구 그림 (0,0)~(w,d) 안에 그림. 선은 화면 기준 굵기(non-scaling) */
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16);
  let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = v => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return '#' + ((1 << 24) | (f(r) << 16) | (f(g) << 8) | f(b)).toString(16).slice(1);
}
function iconSVG(kind, w, d, color, stroke) {
  kind = SAME[kind] || kind;
  const s = stroke || '#3b3f45';
  const L = `stroke="${s}" vector-effect="non-scaling-stroke"`;
  const dk = shade(color, -0.18), lt = shade(color, 0.35);
  const R = (x, y, ww, hh, f, rx, extra) => `<rect x="${x}" y="${y}" width="${Math.max(0, ww)}" height="${Math.max(0, hh)}" rx="${rx || 0}" fill="${f}" ${L} stroke-width="${extra || 1}"/>`;
  const C = (cx, cy, r, f) => `<circle cx="${cx}" cy="${cy}" r="${Math.max(0, r)}" fill="${f}" ${L}/>`;
  const ln = (x1, y1, x2, y2, o) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" ${L} stroke-opacity="${o || .55}"/>`;
  const m = Math.min(w, d);
  let o = '';
  if (ICON2[kind]) return ICON2[kind]({ w, d, color, m, dk, lt, R, C, ln, L });
  switch (kind) {
    case 'sofa3': case 'sofa2': case 'sofa1': {
      const n = kind === 'sofa3' ? 3 : kind === 'sofa2' ? 2 : 1;
      const arm = Math.min(180, w * .12), back = Math.min(220, d * .25);
      o += R(0, 0, w, d, dk, 60, 1.4) + R(arm, back, w - 2 * arm, d - back - 20, color, 40);
      const sw = (w - 2 * arm) / n;
      for (let i = 1; i < n; i++) o += ln(arm + sw * i, back + 30, arm + sw * i, d - 50);
      break;
    }
    case 'sofaL': {
      const t = 850, back = 200;
      o += `<path d="M0 0H${w}V${d}H${w - t}V${t}H0Z" fill="${dk}" ${L} stroke-width="1.4"/>`;
      o += `<path d="M${back} ${back}H${w - back}V${d - 30}H${w - t + 30}V${t - 30}H${back}Z" fill="${color}" ${L}/>`;
      o += ln(w - t + 30, t - 30, w - back, t - 30) + ln(w * .42, back + 20, w * .42, t - 50);
      break;
    }
    case 'ctable': o += R(0, 0, w, d, color, 50, 1.3) + R(m * .12, m * .12, w - m * .24, d - m * .24, lt, 30); break;
    case 'tv': o += R(0, 0, w, d, color, 10, 1.3) + R(w * .2, d * .35, w * .6, d * .14, '#2b2f33', 6); break;
    case 'rug': o += R(0, 0, w, d, color, 20, 1) + `<rect x="${m * .06}" y="${m * .06}" width="${w - m * .12}" height="${d - m * .12}" fill="none" ${L} stroke-dasharray="4 3" stroke-opacity=".5"/>`; break;
    case 'bedK': case 'bedQ': case 'bedSS': case 'bedS': case 'crib': {
      const hb = Math.min(110, d * .06);
      o += R(0, 0, w, d, dk, 30, 1.3) + R(40, hb, w - 80, d - hb - 40, color, 40);
      if (kind === 'crib') { for (let x = 120; x < w - 60; x += 110) o += ln(x, hb, x, d - 40, .35); break; }
      const pw = w >= 1400 ? (w - 80 - 60) / 2 : Math.min(600, w - 200), ph = Math.min(380, d * .17);
      if (w >= 1400) { o += R(70, hb + 60, pw, ph, '#fff', 60) + R(70 + pw + 30 - 40, hb + 60, pw, ph, '#fff', 60); }
      else o += R((w - pw) / 2, hb + 60, pw, ph, '#fff', 60);
      o += `<path d="M40 ${d * .42}H${w - 40}V${d - 40}H40Z" fill="${lt}" ${L} stroke-opacity=".7"/>` + ln(40, d * .42 + 140, w - 40, d * .42 + 140, .35);
      break;
    }
    case 'night': o += R(0, 0, w, d, color, 20, 1.3) + C(w / 2, d / 2, m * .22, lt); break;
    case 'vanity': o += R(0, 0, w, d, color, 14, 1.3) + `<path d="M${w * .25} 0A${w * .25} ${d * .7} 0 0 0 ${w * .75} 0" fill="${lt}" ${L}/>` + C(w / 2, d + 260, 210, shade(color, -.1)); break;
    case 'ward3': case 'ward4': {
      const n = kind === 'ward3' ? 3 : 4;
      o += R(0, 0, w, d, color, 6, 1.3);
      for (let i = 1; i < n; i++) o += ln(w / n * i, 0, w / n * i, d, .6);
      o += ln(30, d - 60, w - 30, d - 60, .35);
      o += `<path d="M0 ${d}L${w} 0M0 0L${w} ${d}" ${L} stroke-opacity=".18" fill="none"/>`;
      break;
    }
    case 'dine4': case 'dine6': {
      const n = kind === 'dine4' ? 2 : 3, cw = 430, cd = 420;
      for (let i = 0; i < n; i++) {
        const cx = w / (n + 1) * (i + 1) - cw / 2;
        o += R(cx, -cd + 70, cw, cd, shade(color, .25), 70) + R(cx, d - 70, cw, cd, shade(color, .25), 70);
      }
      o += R(0, 0, w, d, color, 20, 1.4);
      break;
    }
    case 'dineR': {
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2, r = w / 2 + 120;
        o += `<rect x="${w / 2 + Math.cos(a) * r - 210}" y="${d / 2 + Math.sin(a) * r - 210}" width="420" height="420" rx="80" fill="${shade(color, .25)}" ${L}/>`;
      }
      o += C(w / 2, d / 2, w / 2, color);
      break;
    }
    case 'fridge': o += R(0, 0, w, d, color, 14, 1.3) + ln(w / 2, 0, w / 2, d * .88, .6) + R(0, d * .88, w, d * .12, dk, 4); break;
    case 'kimchi': o += R(0, 0, w, d, color, 14, 1.3) + ln(0, d * .5, w, d * .5, .5) + R(0, d * .86, w, d * .14, dk, 4); break;
    case 'island': o += R(0, 0, w, d, color, 10, 1.4) + R(w * .55, d * .22, w * .3, d * .56, '#c8ccd0', 20) + ln(w * .5, 0, w * .5, d, .35); break;
    case 'desk': o += R(0, 0, w, d, color, 10, 1.3) + R(w * .62, d * .1, w * .3, d * .8, shade(color, -.08), 6); break;
    case 'chair': o += C(w / 2, d / 2, m * .46, dk) + R(w * .18, d * .2, w * .64, d * .62, color, 90) + R(w * .2, d * .06, w * .6, d * .18, dk, 40); break;
    case 'shelf': { o += R(0, 0, w, d, color, 4, 1.3); for (let x = w / 4; x < w - 10; x += w / 4) o += ln(x, 0, x, d, .5); break; }
    case 'piano': {
      o += R(0, 0, w, d, color, 8, 1.3) + R(w * .06, d * .62, w * .88, d * .3, '#f7f7f5', 2);
      for (let x = w * .06; x < w * .94; x += w * .88 / 26) o += ln(x, d * .62, x, d * .92, .35);
      break;
    }
    case 'drawer': { o += R(0, 0, w, d, color, 8, 1.3); o += ln(w / 2, 0, w / 2, d, .4); break; }
    case 'cabinet': o += R(0, 0, w, d, color, 8, 1.3) + ln(w / 2, 0, w / 2, d, .5); break;
    case 'hanger': {
      o += R(0, 0, w, d, 'none', 4, 1.2) + ln(0, d / 2, w, d / 2, .9);
      for (let x = w * .12; x < w * .9; x += w * .1) o += ln(x, d * .15, x + 40, d * .85, .5);
      break;
    }
    case 'walltv': {
      o += R(0, d * .45, w, d * .55, color, 4, 1.4); // 화면 (앞쪽)
      o += R(w * .3, 0, w * .4, d * .45, '#6b7178', 2, .8); // 벽 브래킷
      o += `<line x1="0" y1="${d}" x2="${w}" y2="${d}" stroke="#5b8def" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
      break;
    }
    case 'syshanger': {
      // 시스템 행거: 기둥(검정 점) + 위 선반 + 옷봉 + 아래 서랍 한 칸
      const n = Math.max(1, Math.round(w / 800)), sw = w / n;
      o += R(0, 0, w, d, shade(color, .55), 3, 1.1);
      o += R(0, 0, w, d * .55, color, 3, .8); // 위 선반(그림에선 뒤쪽 절반)
      for (let i = 0; i < n; i++) {
        const x0 = i * sw;
        if (i === n - 1 && n > 1) { o += R(x0 + 40, d * .08, sw - 80, d * .84, shade(color, -.08), 6); o += ln(x0 + 40, d * .5, x0 + sw - 40, d * .5, .5); }
        else { o += ln(x0 + 30, d * .5, x0 + sw - 30, d * .5, .95); for (let x = x0 + 70; x < x0 + sw - 50; x += 90) o += ln(x, d * .2, x + 35, d * .8, .45); }
      }
      for (let i = 0; i <= n; i++) o += `<rect x="${Math.min(w - 50, Math.max(0, i * sw - 25))}" y="0" width="50" height="50" fill="#3b3f45"/>`;
      break;
    }
    case 'builtin': {
      // 선택형 붙박이장: 천장까지 붙는 장, 문짝 나눔 + 손잡이(앞=아래쪽)
      const n = Math.max(1, Math.round(w / 600)), dw = w / n;
      o += R(0, 0, w, d, color, 2, 1.4);
      o += `<rect x="0" y="0" width="${w}" height="${d * .14}" fill="${shade(color, -.12)}" ${L} stroke-width=".6"/>`;
      for (let i = 1; i < n; i++) o += ln(dw * i, d * .14, dw * i, d, .7);
      for (let i = 0; i < n; i++) { const hx = i % 2 ? dw * i + 70 : dw * (i + 1) - 70; o += `<line x1="${hx}" y1="${d - 160}" x2="${hx}" y2="${d - 40}" ${L} stroke-width="2.2" stroke-linecap="round"/>`; }
      o += `<line x1="0" y1="${d}" x2="${w}" y2="${d}" ${L} stroke-width="2.4"/>`;
      break;
    }
    case 'washer': case 'dryer': o += R(0, 0, w, d, color, 30, 1.3) + C(w / 2, d * .54, m * .3, kind === 'washer' ? '#cdd8e2' : '#dfe3e6') + R(w * .1, d * .06, w * .8, d * .12, dk, 10); break;
    case 'styler': o += R(0, 0, w, d, color, 18, 1.3) + ln(w * .2, d * .9, w * .8, d * .9, .6); break;
    case 'purifier': o += R(0, 0, w, d, color, 80, 1.3) + C(w / 2, d / 2, m * .3, '#e3e6e9'); break;
    case 'aircon': o += R(0, 0, w, d, color, 70, 1.3) + R(w * .2, d * .68, w * .6, d * .14, '#cfd5da', 20); break;
    case 'plant': {
      o += C(w / 2, d / 2, m * .3, '#a88664');
      for (let i = 0; i < 6; i++) {
        const a = i * Math.PI / 3, x = w / 2 + Math.cos(a) * m * .28, y = d / 2 + Math.sin(a) * m * .28;
        o += `<ellipse cx="${x}" cy="${y}" rx="${m * .2}" ry="${m * .11}" transform="rotate(${i * 60} ${x} ${y})" fill="${color}" ${L} stroke-opacity=".6"/>`;
      }
      break;
    }
    case 'doghouse': o += R(0, 0, w, d, color, 10, 1.3) + `<path d="M0 0L${w / 2} ${d / 2}L${w} 0M0 ${d}L${w / 2} ${d / 2}L${w} ${d}" ${L} fill="none" stroke-opacity=".5"/>`; break;
    default: o += R(0, 0, w, d, color, 8, 1.3);
  }
  return o;
}
function cardSVG(c) {
  if (c.kind === 'walltv') { const p = c.w * .08; return `<svg xmlns="${SVGNS}" viewBox="${-p} ${-p} ${c.w + 2 * p} ${c.h + 2 * p}"><rect width="${c.w}" height="${c.h}" rx="14" fill="#1f2328"/><rect x="18" y="18" width="${c.w - 36}" height="${c.h - 36}" fill="#3a4552"/><path d="M${c.w * .55} 18 L${c.w - 18} 18 L${c.w - 18} ${c.h * .45}Z" fill="#56657a" opacity=".6"/><text x="${c.w / 2}" y="${c.h / 2 + 60}" font-size="170" font-weight="700" fill="#cfd6de" text-anchor="middle">55"</text></svg>`; }
  const pad = Math.max(c.w, c.d) * 0.08 + (c.kind.startsWith('dine') ? 380 : { doorS: 500, doorW: 320, doorF: 320, recliner: 250, kidset: 250 }[c.kind] || 0);
  return `<svg xmlns="${SVGNS}" viewBox="${-pad} ${-pad} ${c.w + 2 * pad} ${c.d + 2 * pad}">${iconSVG(c.kind, c.w, c.d, c.color)}</svg>`;
}


const CLEAR = {
  sofa3: { b: 450 }, sofa2: { b: 450 }, sofa1: { b: 450 }, sofaL: { b: 450 },
  tv: { b: 1500 },
  bedK: { b: 600, l: 600, r: 600 }, bedQ: { b: 600, l: 600, r: 600 }, bedSS: { b: 600, l: 500 }, bedS: { b: 600, l: 500 }, crib: { b: 500 },
  vanity: { b: 600 }, ward3: { b: 600 }, ward4: { b: 600 }, drawer: { b: 600 }, cabinet: { b: 500 }, shelf: { b: 400 }, hanger: { b: 500 }, syshanger: { b: 600 }, builtin: { b: 600 },
  dine4: { b: 350, t: 350 }, dine6: { b: 350, t: 350 }, dineR: { b: 600, t: 600, l: 600, r: 600 },
  fridge: { b: 900 }, kimchi: { b: 700 }, island: { b: 900, t: 900 },
  desk: { b: 800 }, piano: { b: 700 }, washer: { b: 700 }, dryer: { b: 700 }, styler: { b: 700 }, doghouse: { b: 400 },
};
Object.assign(CLEAR, CLEAR2);
