/* ========== 웹판: 아이패드판을 PC·휴대폰에서도 쓰기 좋게 덧붙인 것 ==========
   ① 휴대폰 화면  ② PC 마우스  ③ 실치수·좌우 반전·돌리기·초기화 단추  ④ 예전 웹판 배치 이어받기  ⑤ 사용법  ⑥ 새 버전 알림
   아이패드판 코드는 고치지 않고, 여기서 함수를 감싸거나 바꾼다. boot() 바로 앞에 들어간다. */

/* ---- ① 휴대폰: 위 막대 두 줄, 도구는 아래 한 줄, 가구를 고르면 그 줄이 가구 단추로 바뀐다 ---- */
let PH = false; // 휴대폰 크기인지
function webPort() { // 세로 화면인지. 글자 치는 동안 자판 때문에 화면이 낮아져도 바꾸지 않는다
  const w = innerWidth, h = innerHeight, typing = /^(input|textarea)$/i.test((document.activeElement || {}).tagName || ''); if (typing && w === webPort.w) return body.classList.contains('port'); webPort.w = w;
  PH = Math.min(w, h) <= 520 || w <= 600; body.classList.toggle('ph', PH); body.classList.toggle('low', PH && w >= h * 1.02); RUL = PH ? 0 : 24; return w < h * 1.02;
}
const _fit = fit; fit = function () {
  if (!PH) return _fit(); if (!SW) return; const p = planSize(), pd = S.opt.dims, L = pd ? 47 : 10, T = L, R = 9, B = $('rail').offsetHeight + 9, k = Math.min((SW - L - R) / p.w, (SH - T - B) / p.h);
  S.view = { k: clamp(k, KMIN, KMAX), x: L + (SW - L - R - p.w * k) / 2, y: T + (SH - T - B - p.h * k) / 2 }; S.autoFit = true; S.fitK = k; moving = 0; need(true); placeMini();
};
const _ruler = drawRuler; drawRuler = function (g) { if (!PH) _ruler(g); };
const _dims = drawDims; drawDims = function (g, ts, u, live) { _dims(g, ts, live && PH ? .84 : u, live); };
let small = false; const _pill = pill, _sel = drawSel; // 고른 가구의 크기·거리 글자는 휴대폰에서 작게 (평면을 덜 가리게)
pill = function (g, x, y, txt, o) { return _pill(g, small ? clamp(x, 34, SW - 34) : x, y, txt, small ? { ...o, size: (o.size || 11) * .84, u: .7 } : o); }; drawSel = function (g) { small = PH; try { _sel(g); } finally { small = false; } };
flyBox = function (b, pad) { const w = b.x2 - b.x1 + pad * 2, h = b.y2 - b.y1 + pad * 2, r = PH ? 8 : 84, d = PH ? $('rail').offsetHeight + 8 : 30, k = clamp(Math.min((SW - RUL - r) / w, (SH - RUL - d) / h), KMIN, .45); flyTo({ k, x: (SW + RUL - r + 24) / 2 - (b.x1 + b.x2) / 2 * k, y: (SH + RUL - d) / 2 - (b.y1 + b.y2) / 2 * k }); };
const _popView = popView; popView = function () { _popView(); if ($('bHelp').offsetWidth) return; const b = document.createElement('button'); b.className = 'btn'; b.style.width = '100%'; b.innerHTML = ic('help') + '사용법 보기'; b.onclick = () => { closePops(); helpSheet(); }; $('popView').append(b); }; // 좁아서 물음표 단추가 숨었을 때
const _ctx = ctxBar; ctxBar = function () { _ctx(); const e = $('ctx'), m = S.tool === 'memo', b = m && PH && e.querySelector('[data-x=clr]'); e.classList.toggle('memo', m); if (b) { b.className = 'ic'; b.innerHTML = ic('bin'); b.setAttribute('aria-label', '메모 모두 지우기'); } }; // 메모 단추를 한 줄로
/* 가구 단추: 휴대폰에서는 평면 위에 떠다니지 않고 맨 아랫줄 자리에 있다 */
const _hide = hideMini; hideMini = function () { if (PH && S.sel.length && !S.tool && !WK3.on && mini.childElementCount) return; _hide(); };
const _mini = placeMini; placeMini = function () {
  _mini(); if (!PH) { mini.style.width = ''; return; } if (!mini.classList.contains('on')) return;
  const R = $(S.vm === '3d' ? 'v3d' : 'stage').getBoundingClientRect(); mini.style.width = R.width + 'px'; mini.style.transform = `translate(${Math.round(R.left)}px,${Math.round(R.bottom - mini.offsetHeight)}px)`;
};
const _view = setView; setView = function (v) { // 3D를 볼 때는 목록을 접어 자리를 넓힌다
  const was = S.vm; _view(v); if (S.vm === '2d') { if (webShut) togglePanel(true); webShut = false; return; }
  if (PH && body.classList.contains('port') && was === '2d' && !body.classList.contains('nopanel')) { webShut = true; togglePanel(false); }
};
let webShut = false;

/* ---- ② PC: Shift 누르고 눌러 여러 개, Alt 누르는 동안은 안 붙음 ---- */
let altOn = false; ['pointermove', 'pointerdown', 'keyup'].forEach(n => addEventListener(n, e => { altOn = !!e.altKey; }, true));
const _snapBox = snapBox; snapBox = function (r, skip) { return altOn ? { dx: 0, dy: 0, g: { x: null, y: null } } : _snapBox(r, skip); };
const _bindCard = bindCard; bindCard = function (el, src) { _bindCard(el, src); el.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && !e.button) try { el.setPointerCapture(e.pointerId); } catch (x) {} }); }; // 빠르게 끌어도 놓치지 않게
const _tapOne = tapOne; tapOne = function (e, d) {
  if (e.shiftKey && !S.tool) { const p = local(e), it = d.tapItem || pickAt(p.x, p.y, d.touch); if (it) return select(S.sel.includes(it.id) ? S.sel.filter(i => i !== it.id) : [...S.sel, it.id]); }
  _tapOne(e, d);
};

/* ---- ③ 실치수·좌우 반전·돌리기·초기화 ---- */
function webSync() { const b = $('rReal'); if (b) { b.classList.toggle('on', !!S.opt.real); b.setAttribute('aria-pressed', !!S.opt.real); } const f = $('rFlip'), m = !!(S.type && turnOf().f); if (f) { f.classList.toggle('on', m); f.setAttribute('aria-pressed', m); } }
function toggleReal() { S.opt.real = !S.opt.real; saveOpt(); fixSync(); need(true); toast(S.opt.real ? (S.type.id.startsWith('99') ? '직접 잰 치수를 켰어요' : '방 안 치수를 켰어요. ‘약’은 평면에서 잰 값이에요') : '방 안 치수를 껐어요', 1800); }
/* 좌우 반전: 같은 타입이라도 좌우가 반대인 집이 있다. 평면·가구·잰 줄·메모·3D가 함께 바뀌고, 타입마다 따로 기억한다 */
const _setTurn = setTurn; setTurn = function (to) { _setTurn(to); webSync(); };
const _openPlan = openPlan; openPlan = function (...a) { _openPlan(...a); webSync(); };
function flipPlan() {
  const o = turnOf(); closePops(); setTurn({ f: o.f ? 0 : 1, r: (4 - o.r) % 4 });
  toast(turnOf().f ? (S.items.length ? '좌우를 반전했어요. 놓은 가구도 함께 바뀌었어요' : '좌우를 반전했어요. 한 번 더 누르면 원래대로 돌아가요') : '좌우를 원래대로 돌렸어요', 2400);
}
function popTurn() {
  const p = $('popTurn'), on = p.classList.contains('on'); closePops(); if (on) return; const o = turnOf(), T = [['-1', '왼쪽으로', `<span style="transform:scaleX(-1);display:flex">${ic('turn')}</span>`], ['1', '오른쪽으로', ic('turn')], ['f', '좌우 반전', ic('flip')], ['0', '원래대로', ic('undo')]];
  p.innerHTML = `<h4>평면 돌리기</h4><div class="tn">${T.map(([k, n, i]) => `<button class="btn" data-r="${k}"${k === '0' && !o.f && !o.r ? ' disabled' : ''}>${i}${n}</button>`).join('')}</div>`; p.classList.add('on');
  p.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const o = turnOf(), r = b.dataset.r; setTurn(r === '0' ? NO_TURN : r === 'f' ? { f: o.f ? 0 : 1, r: (4 - o.r) % 4 } : { f: o.f, r: (o.r + +r + 4) % 4 }); popTurn(); popTurn(); });
  const a = $('rTurn').getBoundingClientRect(), r = $('rail').getBoundingClientRect(), w = p.offsetWidth, h = p.offsetHeight, side = r.height > r.width; p.style.right = 'auto';
  p.style.left = clamp(side ? r.left - w - 10 : a.left + a.width / 2 - w / 2, 8, innerWidth - w - 8) + 'px'; p.style.top = clamp(side ? a.top + a.height / 2 - h / 2 : r.top - h - 8, 8, innerHeight - h - 8) + 'px';
}
const lsKeys = f => { const L = []; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(LS) && f(k.slice(LS.length))) L.push(k); } return L; };
function resetSheet() {
  save(); const W = [['items', '놓은 가구', '붙박이장·조명도 함께', 1], ['draw', '잰 줄과 메모', '', 1], ['finish', '바닥·벽 색과 있음·없음', '원래 마루, 기본 설비로', 0], ['look', '보기 설정과 평면 방향', '실치수·단위·돌린 평면까지 처음대로', 0]];
  sheet('초기화하기', `${S.type.label}에서 무엇을 처음으로 되돌릴지 고르세요.`, `<div class="rs"><h4>지울 것</h4>${W.map(([k, t, s, on]) => `<button class="tg${on ? ' on' : ''}" role="switch" aria-checked="${!!on}" data-w="${k}"><span>${t}${s ? `<small>${s}</small>` : ''}</span></button>`).join('')}<h4>어디까지</h4><div class="seg full" id="rsS"><button data-s="one" class="on">지금 ${S.slot}안만</button><button data-s="type">이 타입 세 안</button><button data-s="all">모든 타입</button></div><p class="tip">지운 뒤에 뜨는 ‘되돌리기’를 누르면 다시 살릴 수 있어요.</p><div class="row" style="margin-top:16px"><button class="btn" id="rsN">그만두기</button><button class="btn pri" id="rsY">초기화</button></div></div>`, 'style="width:min(460px,100%)"');
  const v = $('veil'); v.querySelectorAll('.tg').forEach(b => b.onclick = () => { b.setAttribute('aria-checked', b.classList.toggle('on')); $('rsY').disabled = !v.querySelector('.tg.on'); }); $('rsS').querySelectorAll('button').forEach(b => b.onclick = () => $('rsS').querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)));
  $('rsN').onclick = closeSheet; $('rsY').onclick = () => { const w = {}; v.querySelectorAll('.tg.on').forEach(b => w[b.dataset.w] = true); const s = $('rsS').querySelector('.on').dataset.s; closeSheet(); doReset(w, s); };
}
function doReset(w, scope) {
  const id = S.type.id, slot = S.slot, hit = k => k === 'opt' ? w.look : k.startsWith('turn:') ? w.look && (scope === 'all' || k === 'turn:' + id) : k.startsWith('plan:') && (scope === 'all' || scope === 'type' && k.startsWith('plan:' + id + ':') || k === planKey(id, slot)); save();
  const keep = lsKeys(k => k === 'opt' || k.startsWith('turn:') || k.startsWith('plan:')).map(k => [k, localStorage.getItem(k)]), vr = showVar, ng = night(), opt = { ...S.opt };
  lsKeys(hit).forEach(k => {
    if (!k.startsWith(LS + 'plan:')) return localStorage.removeItem(k); let p; try { p = JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { p = {}; }
    if (w.items) p.items = []; if (w.draw) { p.memo = []; p.measures = []; } if (w.finish) { delete p.finish; delete p.fix; } localStorage.setItem(k, JSON.stringify(p));
  });
  const show = () => { S.type = null; openPlan(id, slot); webSync(); if (ng !== night()) { body.classList.toggle('night', night()); ['bNight', 'bDark'].forEach(b => $(b).classList.toggle('on', night())); if (R3) { shut3(); if (S.vm !== '2d') { open3(); build3D(); finish3(); mark3(); } } } };
  if (w.look) { S.opt = Object.assign({}, OPT0); if (!vr) setVar(true); } show();
  toast({ one: `${slot}안을 초기화했어요`, type: '이 타입의 세 안을 초기화했어요', all: '모든 타입을 초기화했어요' }[scope], 6000, ['되돌리기', () => { lsKeys(k => k === 'opt' || k.startsWith('turn:') || k.startsWith('plan:')).forEach(k => localStorage.removeItem(k)); keep.forEach(([k, v]) => localStorage.setItem(k, v)); S.opt = opt; if (showVar !== vr) setVar(vr); const g = night(); S.type = null; openPlan(id, slot); webSync(); toast('되돌렸어요', 1200); }]);
}

/* ---- ④ 예전 웹판(hoban2bl-v2:)에서 놓은 가구를 A안으로 이어받는다. 예전 저장은 지우지 않는다 ---- */
const OLD = 'hoban2bl-v2:', oldGet = k => { try { return localStorage.getItem(OLD + k); } catch (e) { return null; } }, oldJson = k => { try { return JSON.parse(oldGet(k)); } catch (e) { return null; } };
function oldItems(id, a, geo, sc) { // 그림 크기가 바뀐 만큼 위치를 옮긴다
  const [g, px, py] = OLD_GEO[id], o = sc && sc.x > 0 && sc.y > 0 ? sc : geo === g ? { x: PXM, y: PXM } : { x: px, y: py }, fx = PXM / o.x, fy = PXM / o.y;
  return cleanItems(a).map(i => fx === 1 && fy === 1 ? i : { ...i, x: Math.round(i.x * fx), y: Math.round(i.y * fy) });
}
function takeOld() {
  if (store.get('from2', 0)) return 0; let n = 0;
  D.types.forEach(({ id }) => {
    const a = oldJson(id), t = oldJson('turn:' + id); if (!Array.isArray(a) || !a.length) return; const L = oldItems(id, a, oldGet('geo:' + id), oldJson('scale:' + id)); if (!L.length || readPlan(id, 'A').items.length) return;
    store.set(planKey(id, 'A'), { ...readPlan(id, 'A'), items: L }); if (t && !store.get('turn:' + id, null)) store.set('turn:' + id, { f: t.f ? 1 : 0, r: ((t.r | 0) % 4 + 4) % 4 }); n += L.length;
  }); store.set('from2', 1); return n;
}
/* 우리 단지 앱은 예전 이름(hoban2bl-v2:last)에 우리 집 타입을 적고 이 화면을 연다 → 바뀌어 있으면 그 타입으로 연다 */
const _save = save; save = function () { _save(); if (S.type) try { localStorage.setItem(OLD + 'last', S.type.id); } catch (e) {} };
function webLast() { const v = oldGet('last'), l = store.get('last', null); if (v && D.types.some(t => t.id === v) && (!l || l.type !== v)) store.set('last', { type: v, slot: 'A' }); }
const _load = loadFile; loadFile = async function (f) { // 예전 파일도 위치를 맞춰서 넣는다
  try { const d = JSON.parse(await f.text()); if (d.app === 'hoban2bl-planner' && d.layouts) { const ly = {}, geo = {}; Object.entries(d.layouts).forEach(([k, a]) => { if (OLD_GEO[k]) { ly[k] = oldItems(k, a, (d.geo || {})[k], (d.scales || {})[k]); geo[k] = OLD_GEO[k][0]; } }); f = new File([JSON.stringify({ ...d, layouts: ly, geo })], f.name); } } catch (e) {}
  return _load(f);
};

/* ---- ⑤ 사용법: 쓰는 기기에 맞춰 보여 준다 ---- */
helpSheet = function () {
  const touch = matchMedia('(pointer:coarse)').matches, H = touch ? [['one', '가구 끌기', '한 손가락으로 끌면 벽에 착 붙고 남은 거리가 보여요'], ['turn', '두 손가락으로 비틀기', '고른 가구 위에서 비틀면 돌아가요. 위쪽 동그라미를 끌어도 돼요'], ['pinch', '벌리고 오므리기', '크게·작게 봐요. 두 번 톡 누르면 확대, 한 번 더 하면 전체'], ['tap2', '두 손가락 톡', '방금 한 일을 되돌려요. 세 손가락 톡은 다시 하기'], ['hold', '길게 누르기', '여러 개를 골라 한꺼번에 옮기고 줄을 맞춰요'], ['pen', '메모', '메모를 켜고 평면 위에 바로 써요']]
    : [['one', '가구 끌기', '목록에서 끌어다 놓고, 놓은 가구도 끌어서 옮겨요. 벽에 착 붙고 남은 거리가 보여요'], ['turn', '가구 돌리기', '고른 가구 위쪽 동그라미를 끌거나 R을 눌러요'], ['pinch', '크게·작게·옮기기', '휠을 굴리면 크게·작게, 빈 곳을 끌면 화면이 움직여요. 두 번 누르면 확대, 한 번 더 하면 전체'], ['undo', '되돌리기', 'Ctrl+Z. 다시 하기는 Ctrl+Y'], ['hold', '여러 개 고르기', 'Shift를 누른 채 하나씩 누르거나, ‘여러 개’를 켜고 끌어서 묶어요'], ['tune', '자판으로', '화살표는 1cm(Shift와 함께 10cm)씩, Delete는 지우기, Ctrl+D는 복제. Alt를 누르고 끌면 벽에 붙지 않아요']];
  const C = [['aim', '3D에서 가운데 맞추기', '보고 싶은 자리를 두 번 누르면 그 자리가 가운데로 와요'], ['cube', '나란히 보기', '평면을 움직이면 3D가 바로 따라와요. 3D에서도 가구를 고르고 끌 수 있어요'], ['dim', '실치수', '방 안 치수를 켜고 꺼요. 99㎡는 직접 잰 값이에요'], ['flip', '좌우 반전', '같은 타입이라도 좌우가 반대인 집이 있어요. 누르면 평면·가구·3D가 함께 바뀌고, 한 번 더 누르면 돌아와요. 옆으로 돌리기는 ‘보기’에 있어요'], ['closet', '기본 붙박이장·보일러', '평면에서 그 자리를 누르면 있음과 없음이 바뀌어요. 키친핏 장은 ‘꾸미기’에서 넣어요'], ['moon', '밤으로 보기', '방 이름 위 전구나 3D 방 바닥을 누르면 그 방 불이 켜지고 꺼져요'], ['bulb', '조명 켜고 끄기', '놓은 조명을 고르면 ‘불 끄기’가 나와요. 상세에서 빛 색과 밝기도 바꿔요'], ['sofa', '소파', '상세에서 천·가죽을 고르고, 리클라이너는 눕혀 볼 수 있어요'], ['door', '붙박이장·시스템장', '장을 고르고 상세를 누르면 칸마다 안쪽을 고르고, 벽 사이를 꽉 채울 수 있어요'], ['stack', '위에 올려놓기', '전자레인지·모니터는 조리대나 책상 위에 놓으면 높이가 맞춰져요'], ['walk', '통로 점검', '현관에서 각 방까지 60cm·80cm 폭으로 걸어갈 수 있는지 색으로 보여 줘요'], ['reset', '초기화', '가구만, 또는 전부 처음으로 되돌려요']];
  sheet('이렇게 쓰세요', '', `<div class="help">${H.concat(C).map(([i, b, s]) => `<div>${ic(i)}<p><b>${b}</b><span>${s}</span></p></div>`).join('')}</div>`);
};

/* ---- ⑥ 열어 둔 화면이 옛 버전이면 알려 준다 (놓은 가구는 저장돼 있어 그대로 남음) ---- */
const VER = '__VER__'; let verT = 0;
async function checkVer() {
  if (document.title.startsWith('[시험]') || !/^https?:$/.test(location.protocol) || Date.now() - verT < 30000) return; verT = Date.now();
  try { const r = await fetch('version.txt?t=' + verT, { cache: 'no-store' }); if (!r.ok) return; const v = (await r.text()).trim(); if (!/^[0-9a-f]{10}$/.test(v) || v === VER || $('newver')) return; const d = document.createElement('div'); d.id = 'newver'; d.setAttribute('role', 'status'); d.innerHTML = '<span>새 버전이 나왔어요</span><button>새로 열기</button>'; d.querySelector('button').onclick = () => { save(); location.replace(location.pathname + '?v=' + v); }; body.appendChild(d); } catch (e) {} // 인터넷이 없으면 그냥 씀
}

$('rReal').onclick = toggleReal; $('rFlip').onclick = flipPlan; $('rTurn').onclick = popTurn; $('bReset').onclick = () => { closePops(); resetSheet(); }; webSync();
const tookOld = takeOld(); webLast(); if (tookOld) setTimeout(() => toast('예전에 놓은 가구를 A안에 옮겨 두었어요', 3200), 700);
checkVer(); setInterval(checkVer, 180000); document.addEventListener('visibilitychange', () => { if (!document.hidden) checkVer(); });
