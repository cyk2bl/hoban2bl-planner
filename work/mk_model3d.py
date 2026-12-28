"""실사 3D 화면과 추가 제품을 앱 HTML에 넣는다. build.py 가 apply(html) 을 부른다."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import fixtures3d
work = pathlib.Path(__file__).resolve().parent; root = work.parent

WALKPAD = """<div class="walkhint" id="walkhint">끌면 둘러보기 · 바닥을 톡 누르면 그쪽으로 걸어가요</div>
      <div class="walkpad" id="walkpad" role="group" aria-label="걷기"><button data-w="tl" title="왼쪽으로 돌기 (←)" aria-label="왼쪽으로 돌기"><svg viewBox="0 0 24 24"><path d="M9 7 4 12l5 5M4 12h9a6 6 0 0 1 6 6"/></svg></button><button data-w="f" title="앞으로 걷기 (↑)" aria-label="앞으로 걷기"><svg viewBox="0 0 24 24"><path d="M12 20V5M5.5 11.5 12 5l6.5 6.5"/></svg></button><button data-w="tr" title="오른쪽으로 돌기 (→)" aria-label="오른쪽으로 돌기"><svg viewBox="0 0 24 24"><path d="m15 7 5 5-5 5M20 12h-9a6 6 0 0 0-6 6"/></svg></button><button data-w="l" title="왼쪽으로 옆걸음 (A)" aria-label="왼쪽으로 옆걸음"><svg viewBox="0 0 24 24"><path d="M20 12H5M11.5 5.5 5 12l6.5 6.5"/></svg></button><button data-w="b" title="뒤로 걷기 (↓)" aria-label="뒤로 걷기"><svg viewBox="0 0 24 24"><path d="M12 4v15M5.5 12.5 12 19l6.5-6.5"/></svg></button><button data-w="r" title="오른쪽으로 옆걸음 (D)" aria-label="오른쪽으로 옆걸음"><svg viewBox="0 0 24 24"><path d="M4 12h15M12.5 5.5 19 12l-6.5 6.5"/></svg></button></div>
      """
WALKCSS = """
.walkpad{position:absolute;right:18px;bottom:72px;z-index:21;display:none;grid-template-columns:repeat(3,48px);gap:6px;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
.walkpad.show{display:grid}
.walkpad button{height:48px;border:1px solid var(--line);border-radius:14px;background:rgba(255,255,255,.9);box-shadow:var(--sh);display:flex;align-items:center;justify-content:center;cursor:pointer;touch-action:none;color:#4a4540;padding:0}
.walkpad button svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
.walkpad button.hold{background:var(--primary);border-color:var(--primary);color:#fff}
.walkpad button:focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.walkhint{position:absolute;left:50%;top:38%;transform:translateX(-50%);z-index:21;background:rgba(40,38,35,.78);color:#fff;font-size:13px;padding:9px 16px;border-radius:18px;pointer-events:none;opacity:0;transition:opacity .3s;white-space:nowrap}
.walkhint.show{opacity:1}
@media(max-width:900px){.walkpad{right:10px;bottom:66px;grid-template-columns:repeat(3,52px)}.walkpad button{height:52px}.walkpad.show~.v3note{left:10px;transform:none}}
"""

def one(s, a, b):
    assert s.count(a) == 1, (a[:80], s.count(a))
    return s.replace(a, b)
def every(s, a, b, n):
    assert s.count(a) == n, (a[:80], s.count(a), n)
    return s.replace(a, b)

def apply(src):
    # 집 안 창·문·주방·욕실 자리
    i = src.index("{", src.index("PLAN_DATA="))
    data, _ = json.JSONDecoder().raw_decode(src[i:])
    fx = {}
    for t in data["types"]:
        f = fixtures3d.build(t["id"], t["walls"], t["imgW"], t["imgH"])
        fx[t["id"]] = f
    print({k: (len(v["w"]), len(v["foot"])) for k, v in fx.items()})

    # 추가 제품
    prods = "\n".join((work / n).read_text(encoding="utf-8") for n in ["products2_식물.js", "products3_장식.js", "products4_가구.js", "products5_기타.js", "products6_가전.js"] if (work / n).exists())
    prods += "\nCATALOG.find(c => c.kind === 'plant').cat2 = 'plant'; CATALOG.find(c => c.kind === 'lamp').cat2 = 'deco';\n"
    src = one(src, "// 벽걸이 TV: 인치 → 크기", prods + "// 벽걸이 TV: 인치 → 크기")
    # 납작한 것(러그·잔디), 위에 걸리는 것(조명·액자)
    src = one(src, "S.items.filter(o => o !== it && !o.hidden && o.kind !== 'rug')", "S.items.filter(o => o !== it && !o.hidden && !FLAT.has(o.kind) && !(KIND[o.kind] || {}).elev && !skip6(o, it))")
    src = one(src, "vis = S.items.filter(i => !i.hidden && i.kind !== 'rug')", "vis = S.items.filter(i => !i.hidden && !FLAT.has(i.kind))")
    src = one(src, "(a, b) => (a.kind === 'rug' ? 0 : 1) - (b.kind === 'rug' ? 0 : 1)", "(a, b) => layer3(a) - layer3(b)")
    # 100%가 '꽉 찬 벽'이라 이름을 바로잡음
    src = one(src, '벽 투명도', '벽 진하기')
    src = one(src, "function overlapSet() {", "const layer3 = i => FLAT.has(i.kind) ? 0 : (KIND[i.kind] || {}).elev || i.elev > 0 ? 2 : 1;\nfunction overlapSet() {")
    src = one(src, "S.items.filter(i => !i.hidden && i.kind !== 'rug').reduce", "S.items.filter(i => !i.hidden && !FLAT.has(i.kind) && !(i.elev > 0)).reduce")
    src = one(src, "S.items.some(o => o !== it && !o.hidden && o.kind !== 'rug' && overlap(z.box, o))", "S.items.some(o => o !== it && !o.hidden && !FLAT.has(o.kind) && !(o.kind !== 'walltv' && o.elev > 0) && overlap(z.box, o))")
    src = one(src, "rot: 0, color: c.color };\n  if (kind === 'walltv')", "rot: 0, color: c.color };\n  if (c.elev != null) it.elev = c.elev;\n  if (kind === 'walltv')")
    # 높이 넣는 칸 (걸거나 올려 두는 제품)
    src = one(src, "${it.kind === 'walltv' ? tvPropsHTML(it, u, cv) : ''}", "${realHTML(it, u)}${it.kind === 'walltv' ? tvPropsHTML(it, u, cv) : it.elev != null ? `<div class=\"pg\"><div class=\"pt\">놓는 높이</div><div class=\"ig\"><div class=\"f full\"><label>바닥에서 아래쪽 끝까지 (${u})</label><input type=\"number\" id=\"pElev\" value=\"${cv(it.elev)}\"></div></div>${KIND[it.kind].sit ? (it.fixEl ? '<button class=\"btn\" id=\"pAutoEl\" style=\"margin-top:8px\">높이 저절로 맞추기</button>' : `<p class=\"small\" style=\"margin-top:6px\">${KIND[it.kind].sit === 1 ? '책상·TV장·조리대 위에 놓으면 높이가 저절로 맞춰져요.' : '세탁기 위에 놓으면 저절로 쌓여요.'}</p>`) : ''}</div>` : ''}")
    src = one(src, "  if (it.kind === 'walltv') bindTvProps(toMm);", "  if (it.kind === 'walltv') bindTvProps(toMm);\n  if ($('pElev')) num('pElev', (it, v) => { it.elev = Math.max(0, Math.min(CEIL - 50, Math.round(toMm(v)))); if (KIND[it.kind].sit) it.fixEl = 1; });\n  if ($('pAutoEl')) $('pAutoEl').onclick = () => updateSel(it => { delete it.fixEl; });\n  bindReal(box);")

    # 3D 코드 바꾸기
    parts = ["m3_1_material.js", "m3_2_leaf.js", "m3_3_shape.js", "m3_4_render.js", "m3_5_house.js", "m3_6_garden.js", "m3_7_furn.js", "m3_8_models.js", "m3_9_walk.js"]
    code = "window.FX3D = " + json.dumps(fx, ensure_ascii=False, separators=(",", ":")) + ";\n" + "\n".join((work / p).read_text(encoding="utf-8") for p in parts)
    a = src.index("function init3D()"); b = src.index("/* ========== 버튼 연결")
    src = src[:a] + code + "\n" + src[b:]

    # 버튼
    src = one(src, '<button id="bCamTop">위에서 보기</button>', '<button id="bCamIso">모형처럼</button>\n        <button id="bCamTop">위에서 보기</button>')
    src = one(src, '<button id="bCamEye">사람 눈높이</button>', '<button id="bCamEye">사람 눈높이</button>\n        <button id="bTree" class="on" title="집 둘레 나무 보이기·숨기기">나무</button>\n        <button id="bVar" class="on" title="선택에 따라 없앨 수 있는 벽">가변벽</button>')
    src = one(src, '<div class="vsw"><button class="vbtn on" id="b2d">', WALKPAD + '<div class="v3note" id="v3note"></div>\n      <div class="vsw"><button class="vbtn on" id="b2d">')
    src = one(src, ".v3ctl button:hover{background:#f6f6f6}", ".v3ctl button:hover{background:#f6f6f6}" + WALKCSS + "\n.v3ctl button.on{background:#fff1ea;border-color:#e8a98a;color:#a3492a}\n.v3note{position:absolute;left:50%;bottom:74px;transform:translateX(-50%);background:rgba(40,38,35,.72);color:#fff;font-size:12px;padding:5px 12px;border-radius:14px;display:none;z-index:21;pointer-events:none}\n@media(max-width:900px){.v3ctl{left:10px;right:10px;flex-wrap:wrap;justify-content:center}}")
    src = one(src, "$('bCamTop').onclick = () => camPreset('top');", "$('bCamIso').onclick = () => camPreset('iso'); $('bCamTop').onclick = () => camPreset('top');\n  $('bTree').onclick = () => { showTrees = !showTrees; $('bTree').classList.toggle('on', showTrees); if (R3 && R3.treeG) { R3.treeG.visible = showTrees; R3.dirty = true; } };\n  $('bVar').onclick = () => { showVar = !showVar; $('bVar').classList.toggle('on', showVar); if (R3 && R3.varG) { R3.varG.visible = showVar; WK3.solids = null; R3.dirty = true; } };\n  keys3();")
    src = one(src, "$('v3ctl').style.display = m === '3d' ? 'flex' : 'none';", "$('v3ctl').style.display = m === '3d' ? 'flex' : 'none'; $('v3note').style.display = 'none'; walkUI(); if (R3) R3.dirty = true;")
    src = one(src, "R3.renderer.render(R3.scene, R3.cam); R3.renderer.domElement.toBlob", "R3.present(); R3.renderer.domElement.toBlob")
    return src
