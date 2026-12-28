# 데이터(평면 그림·축척·3D 벽·치수선)를 만들어 앱 HTML에 넣고 ../index.html 을 만든다.
# 사용: py -X utf8 build.py          → ../index.html, ../version.txt
#       py -X utf8 build.py --trial  → ../시험판.html 만 만든다 (공개용 파일은 그대로)
import hashlib, json, sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image

import mk_model3d
import plan_dims
import real99

W = Path(__file__).resolve().parent
ROOT = W.parent
TYPES = ["66A", "66B", "84A", "84B", "84C", "84D", "84E", "84F", "99A", "99B"]
SHEET = {"66A": "66㎡A형", "66B": "66㎡B형", "84A": "84㎡A1형", "84B": "84㎡A2형", "84C": "84㎡B1형",
         "84D": "84㎡B2형", "84E": "84㎡C1형", "84F": "84㎡C2형", "99A": "99㎡A형", "99B": "99㎡A형"}


def big_dark(a):
    m = (a[..., 0] < 70) & (a[..., 1] < 70) & (a[..., 2] < 70)
    h, w = m.shape
    lab = np.zeros((h, w), np.int32)
    keep = np.zeros((h, w), bool)
    cur = 0
    for y0, x0 in zip(*np.nonzero(m)):
        if lab[y0, x0]:
            continue
        cur += 1
        q = deque([(y0, x0)])
        lab[y0, x0] = cur
        pix = []
        while q:
            y, x = q.popleft()
            pix.append((y, x))
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                yy, xx = y + dy, x + dx
                if 0 <= yy < h and 0 <= xx < w and m[yy, xx] and not lab[yy, xx]:
                    lab[yy, xx] = cur
                    q.append((yy, xx))
        ys = [p[0] for p in pix]
        xs = [p[1] for p in pix]
        span = max(max(ys) - min(ys), max(xs) - min(xs))
        if len(pix) > 600 or span > 45:
            for y, x in pix:
                keep[y, x] = True
    return keep


def rects(mask):
    # 같은 가로 구간이 이어지는 행을 하나의 사각형으로 합친다
    h, w = mask.shape
    open_ = {}
    out = []
    for y in range(h + 1):
        runs = set()
        if y < h:
            row = mask[y]
            x = 0
            while x < w:
                if row[x]:
                    x2 = x
                    while x2 + 1 < w and row[x2 + 1]:
                        x2 += 1
                    if x2 - x >= 1:
                        runs.add((x, x2 + 1))
                    x = x2 + 1
                else:
                    x += 1
        for r in list(open_):
            if r not in runs:
                y0 = open_.pop(r)
                if y - y0 >= 2:
                    out.append((r[0], y0, r[1] - r[0], y - y0))
        for r in runs:
            if r not in open_:
                open_[r] = y
    return out


def plan2d(types):
    """선으로 그리는 평면도: 좌표(plan2d.json)·방 이름(rooms.json)·그리기 코드(plan2d.js)"""
    P = json.loads((W / "plan2d.json").read_text(encoding="utf-8"))
    for t in types:
        assert (P[t["id"]]["W"], P[t["id"]]["H"]) == (t["imgW"], t["imgH"]), t["id"]  # 벽 좌표와 같은 자리여야 함
    js = (W / "plan2d.js").read_text(encoding="utf-8")
    assert "</script" not in js.lower()
    return ("window.PLAN2D=" + json.dumps(P, ensure_ascii=False, separators=(",", ":")) + ";\nwindow.ROOMS2D="
            + json.dumps(json.loads((W / "rooms.json").read_text(encoding="utf-8")), ensure_ascii=False, separators=(",", ":")) + ";\n" + js)


def main():
    trial = "--trial" in sys.argv
    names = [a for a in sys.argv[1:] if not a.startswith("--")]
    app = W / (names[0] if names else "app.html")
    anchors = json.loads((W / "anchors.json").read_text(encoding="utf-8"))
    areas = {a["id"]: a for a in json.loads((W / "areas.json").read_text(encoding="utf-8"))}
    types = []
    report = []
    for t in TYPES:
        im = Image.open(ROOT / "plans" / f"crop_{t}.png").convert("RGB")
        a = np.asarray(im)
        keep = big_dark(a)
        ys, xs = np.nonzero(keep)
        pad = 10
        x1, y1 = max(0, xs.min() - pad), max(0, ys.min() - pad)
        x2, y2 = min(a.shape[1], xs.max() + pad + 1), min(a.shape[0], ys.max() + pad + 1)
        im = im.crop((x1, y1, x2, y2))
        keep = keep[y1:y2, x1:x2]
        an = anchors[t]
        res = {}
        for ax, off in (("x", x1), ("y", y1)):
            P = np.array(an[ax], float)
            A = np.c_[P[:, 0], np.ones(len(P))]
            (s, o), *_ = np.linalg.lstsq(A, P[:, 1], rcond=None)
            r = P[:, 1] - A @ np.array([s, o])
            res[ax] = (s, o - off, r)
        mx, my = 1 / res["x"][0], 1 / res["y"][0]
        report.append(f"{t}: 가로 {mx:.3f} / 세로 {my:.3f} mm/px  | 벽 위치 오차(px) 가로 {np.round(res['x'][2],1).tolist()} 세로 {np.round(res['y'][2],1).tolist()}")
        # 3D 벽: 2px 격자로 줄여서 사각형화 (mm)
        k2 = keep[: keep.shape[0] // 2 * 2, : keep.shape[1] // 2 * 2]
        k2 = k2.reshape(k2.shape[0] // 2, 2, k2.shape[1] // 2, 2).mean(axis=(1, 3)) >= 0.5
        walls = [[round(x * 2 * mx), round(y * 2 * my), round(w * 2 * mx), round(h * 2 * my)] for x, y, w, h in rects(k2)]
        # 치수선: 분양 평면도의 실제 벽 위치(px)에 붙이고, 글자는 도면 치수(mm 차이)
        dims = []
        for ax, mm_per, off in (("x", mx, x1), ("y", my, y1)):
            pts = an[ax]
            for (m1, p1), (m2, p2) in zip(pts, pts[1:]):
                a, b = round((p1 - off) * mm_per), round((p2 - off) * mm_per)
                v = f"{int(m2 - m1):,}"
                dims.append({"a": [a, -650], "b": [b, -650], "text": v} if ax == "x" else {"a": [-650, a], "b": [-650, b], "text": v})
        extra = {}
        if t.startswith("99"):  # 사용자 실측 치수 우선
            im, walls, dims, real, marks, err = real99.build(t, im, keep, x1, y1, rects)
            extra = {"real": real, "marks": marks, "geo": "real-202612", "geoPrev": [round(mx, 4), round(my, 4)],
                     "info": [["아트월 콘센트 높이", "바닥에서 610~735"], ["거실 샷시 아래", "바닥에서 220"], ["거실 샷시 위", "천장에서 70"], ["아일랜드", "2,100 × 750"], ["냉장고장 안쪽", "2,285"]]}
            mx = my = real99.S
            report.append(f"   {t} 실측 맞춤: 벽 {len(walls)}개, 실측과 차이(mm) {err}")
        else:  # 66·84: 전열 도면 치수 + 평면 그림 환산
            im, walls, dims, real, msg = plan_dims.build(t, im, keep, x1, y1, rects)
            extra = {"real": real, "est": 1, "geo": "plan-202612", "geoPrev": [round(mx, 4), round(my, 4)],
                     "info": [["치수선", "전열 도면 기준"], ["'약' 붙은 값", "평면 그림에서 환산"]]}
            mx = my = real99.S
            report.append(f"   {t} 치수선 {len(real)}개(도면값 {sum('ap' not in r for r in real)}), 벽 {len(walls)}개, {msg}")
        ar = areas.get(t, {})
        g = t[:2]
        types.append({
            "id": t, "group": g, "label": f"{g}㎡{t[2]}", "households": ar.get("households"),
            "area": {"전용": ar.get("전용"), "공급": ar.get("공급"), "계약": ar.get("계약")},
            "imgW": im.width, "imgH": im.height, "mmPerPxX": round(mx, 4), "mmPerPxY": round(my, 4),
            "walls": walls, "dims": dims, **extra,
            "note": f"평면: 분양 홈페이지 세대정보 {g}㎡{t[2]} 평면도를 그대로 따라 선으로 다시 그림 · 치수 기준: " + (
                "입주예정자 제공 99타입 실측 치수" + (" · 99A 구조로 잰 값을 같은 구조인 99B에도 적용" if t == "99B" else "") if t.startswith("99") else
                f"2021.03 사업계획승인 전열설비 평면도(확장형) {SHEET[t]} · 입주 후 실측이 아니라 실제와 몇 cm 다를 수 있음"),
        })
    data = {"complex": "천안 용곡 일봉산 호반써밋 센트럴파크 2BL", "ceiling": 2300, "types": types}
    html = app.read_text(encoding="utf-8")
    three = (ROOT / "lib" / "three.bundle.js").read_text(encoding="utf-8")
    assert html.count("/*__PRODUCTS__*/") == 1
    html = html.replace("/*__PRODUCTS__*/", (W / "products.js").read_text(encoding="utf-8"))
    assert "/*__THREE__*/" in html and "/*__PLAN_DATA__*/" in html
    html = html.replace("/*__THREE__*/", three.replace("</script", "<\\/script"), 1)
    html = html.replace("/*__PLAN_DATA__*/", "window.PLAN_DATA=" + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n" + plan2d(types), 1)
    BASE_ONLY = "--base" in sys.argv  # 3D·추가 제품을 넣기 전 상태 (비교용)
    if not BASE_ONLY:
        html = mk_model3d.apply(html)
    assert html.count("__VER__") == 1
    ver = hashlib.sha256(html.encode()).hexdigest()[:10]  # 열어 둔 옛 화면에 새 버전을 알리는 표시
    html = html.replace("__VER__", ver)
    if trial or BASE_ONLY:
        out = ROOT / "시험판.html"
        out.write_text(html.replace("<title>", "<title>[시험] ", 1) if trial else html, encoding="utf-8", newline="\n")
        print(out.name, ver)
        return
    (ROOT / "index.html").write_text(html, encoding="utf-8", newline="\n")
    (ROOT / "version.txt").write_text(ver, encoding="ascii")
    (W / "build_report.txt").write_text("\n".join(report), encoding="utf-8")
    print("\n".join(report))
    print("index.html", round(len(html.encode()) / 1e6, 2), "MB")


main()


