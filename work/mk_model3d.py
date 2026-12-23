"""실사 3D 화면과 추가 제품을 앱 HTML에 넣는다. build.py 가 apply(html) 을 부른다."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).parent))
import fixtures3d
work = pathlib.Path(__file__).resolve().parent; root = work.parent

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
    prods = "\n".join((work / n).read_text(encoding="utf-8") for n in ["products2_식물.js", "products3_장식.js", "products4_가구.js", "products5_기타.js"] if (work / n).exists())
    prods += "\nCATALOG.find(c => c.kind === 'plant').cat2 = 'plant'; CATALOG.find(c => c.kind === 'lamp').cat2 = 'deco';\n"
    src = one(src, "// 벽걸이 TV: 인치 → 크기", prods + "// 벽걸이 TV: 인치 → 크기")
    # 납작한 것(러그·잔디), 위에 걸리는 것(조명·액자)
    src = one(src, "S.items.filter(o => o !== it && !o.hidden && o.kind !== 'rug')", "S.items.filter(o => o !== it && !o.hidden && !FLAT.has(o.kind) && !(KIND[o.kind] || {}).elev)")
    src = one(src, "vis = S.items.filter(i => !i.hidden && i.kind !== 'rug')", "vis = S.items.filter(i => !i.hidden && !FLAT.has(i.kind))")
    src = one(src, "(a, b) => (a.kind === 'rug' ? 0 : 1) - (b.kind === 'rug' ? 0 : 1)", "(a, b) => layer3(a) - layer3(b)")
    # 100%가 '꽉 찬 벽'이라 이름을 바로잡음
    src = one(src, '벽 투명도', '벽 진하기')
    src = one(src, "function overlapSet() {", "const layer3 = i => FLAT.has(i.kind) ? 0 : (KIND[i.kind] || {}).elev ? 2 : 1;\nfunction overlapSet() {")
    src = one(src, "S.items.filter(i => !i.hidden && i.kind !== 'rug').reduce", "S.items.filter(i => !i.hidden && !FLAT.has(i.kind) && !(i.elev > 0)).reduce")
    src = one(src, "S.items.some(o => o !== it && !o.hidden && o.kind !== 'rug' && overlap(z.box, o))", "S.items.some(o => o !== it && !o.hidden && !FLAT.has(o.kind) && !(o.kind !== 'walltv' && o.elev > 0) && overlap(z.box, o))")
    src = one(src, "rot: 0, color: c.color };\n  if (kind === 'walltv')", "rot: 0, color: c.color };\n  if (c.elev != null) it.elev = c.elev;\n  if (kind === 'walltv')")
    # 높이 넣는 칸 (걸거나 올려 두는 제품)
    src = one(src, "${it.kind === 'walltv' ? tvPropsHTML(it, u, cv) : ''}", "${it.kind === 'walltv' ? tvPropsHTML(it, u, cv) : it.elev != null ? `<div class=\"pg\"><div class=\"pt\">놓는 높이</div><div class=\"ig\"><div class=\"f full\"><label>바닥에서 아래쪽 끝까지 (${u})</label><input type=\"number\" id=\"pElev\" value=\"${cv(it.elev)}\"></div></div></div>` : ''}")
    src = one(src, "  if (it.kind === 'walltv') bindTvProps(toMm);", "  if (it.kind === 'walltv') bindTvProps(toMm);\n  if ($('pElev')) num('pElev', (it, v) => it.elev = Math.max(0, Math.min(CEIL - 50, Math.round(toMm(v)))));")

    # 3D 코드 바꾸기
    parts = ["m3_1_material.js", "m3_2_leaf.js", "m3_3_shape.js", "m3_4_render.js", "m3_5_house.js", "m3_6_garden.js", "m3_7_furn.js", "m3_8_models.js"]
    code = "window.FX3D = " + json.dumps(fx, ensure_ascii=False, separators=(",", ":")) + ";\n" + "\n".join((work / p).read_text(encoding="utf-8") for p in parts)
    a = src.index("function init3D()"); b = src.index("/* ========== 버튼 연결")
    src = src[:a] + code + "\n" + src[b:]

    # 버튼
    src = one(src, '<button id="bCamTop">위에서 보기</button>', '<button id="bCamIso">모형처럼</button>\n        <button id="bCamTop">위에서 보기</button>')
    src = one(src, '<button id="bCamEye">사람 눈높이</button>', '<button id="bCamEye">사람 눈높이</button>\n        <button id="bTree" class="on" title="집 둘레 나무 보이기·숨기기">나무</button>\n        <button id="bVar" class="on" title="선택에 따라 없앨 수 있는 벽">가변벽</button>')
    src = one(src, '<div class="vsw"><button class="vbtn on" id="b2d">', '<div class="v3note" id="v3note"></div>\n      <div class="vsw"><button class="vbtn on" id="b2d">')
    src = one(src, ".v3ctl button:hover{background:#f6f6f6}", ".v3ctl button:hover{background:#f6f6f6}\n.v3ctl button.on{background:#fff1ea;border-color:#e8a98a;color:#a3492a}\n.v3note{position:absolute;left:50%;bottom:74px;transform:translateX(-50%);background:rgba(40,38,35,.72);color:#fff;font-size:12px;padding:5px 12px;border-radius:14px;display:none;z-index:21;pointer-events:none}\n@media(max-width:900px){.v3ctl{left:10px;right:10px;flex-wrap:wrap;justify-content:center}}")
    src = one(src, "$('bCamTop').onclick = () => camPreset('top');", "$('bCamIso').onclick = () => camPreset('iso'); $('bCamTop').onclick = () => camPreset('top');\n  $('bTree').onclick = () => { showTrees = !showTrees; $('bTree').classList.toggle('on', showTrees); if (R3 && R3.treeG) { R3.treeG.visible = showTrees; R3.dirty = true; } };\n  $('bVar').onclick = () => { showVar = !showVar; $('bVar').classList.toggle('on', showVar); if (R3 && R3.varG) { R3.varG.visible = showVar; R3.dirty = true; } };")
    src = one(src, "$('v3ctl').style.display = m === '3d' ? 'flex' : 'none';", "$('v3ctl').style.display = m === '3d' ? 'flex' : 'none'; $('v3note').style.display = 'none'; if (R3) R3.dirty = true;")
    src = one(src, "R3.renderer.render(R3.scene, R3.cam); R3.renderer.domElement.toBlob", "R3.present(); R3.renderer.domElement.toBlob")
    return src
