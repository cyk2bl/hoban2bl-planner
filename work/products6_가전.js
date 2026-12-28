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
const tvOn6 = it => S.items.some(o => o !== it && !o.hidden && (o.kind === 'walltv' || SAME[o.kind] === 'tvSt') && inBox6({ ...it, w: it.w + 600, d: it.d + 600 }, o.x, o.y)); // 진짜 TV를 놓으면 TV장에 그려진 TV는 뺌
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
