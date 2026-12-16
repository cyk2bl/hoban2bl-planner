# 99타입 실측(사용자 제공, 2026-12) → 평면 그림·벽·치수선을 실측값에 맞춘다.
# 실측도는 99A를 좌우로 뒤집은 그림이라 99A 픽셀 위치로 옮겨 적었다. 99B는 같은 구조(그림만 6px 왼쪽).
import numpy as np
from PIL import Image, ImageDraw

S = 17.8  # 다시 그린 그림의 1픽셀 = 17.8mm (가로·세로 같음)
# [시작 px, 끝 px, 실측 mm]  : 벽 안쪽 면 ~ 벽 안쪽 면
X = [(34, 149, 2070), (155, 304, 2660), (34, 124, 1610), (34, 247, 3800), (260, 529, 4780), (260, 294, 605), (294, 495, 3600),
     (495, 529, 575), (529, 535, 90), (535, 701, 3020), (709, 878, 3030), (585, 710, 2180), (540, 694, 2755), (373, 484, 2100)]
Y = [(27, 194, 2965), (194, 357, 2890), (357, 559, 3600), (414, 631, 3850), (424, 631, 3700), (437, 631, 3460), (97, 200, 1820)]
XB = {34: 28, 149: 143, 155: 150, 304: 298, 124: 118, 247: 241, 260: 254, 294: 288, 495: 489, 529: 523, 535: 529, 701: 695, 709: 703,
      878: 872, 585: 579, 710: 705, 540: 534, 694: 689, 373: 368, 484: 478}
ISLAND, FRIDGE = 295, 2285  # 아일랜드 깊이, 냉장고장 안쪽 (사용 가능 크기)
EXTRA_X = [132, 251, 263, 310, 319, 557, 577, 610, 626, 664, 678, 784, 792, 759, 743, 844, 670, 568]
EXTRA_Y = [6, 17, 86, 107, 208, 223, 230, 245, 252, 284, 299, 344, 350, 580, 652]


def solve(n, cons):
    """픽셀마다 mm 폭을 구한다: 실측은 강하게, 나머지는 평균 축척에 가깝게"""
    rows, rhs = [np.eye(n)], [np.full(n, S)]
    for a, b, mm in cons:
        r = np.zeros((1, n)); r[0, a:b] = 300.0
        rows.append(r); rhs.append(np.array([mm * 300.0]))
    s, *_ = np.linalg.lstsq(np.vstack(rows), np.concatenate(rhs), rcond=None)
    assert s.min() > 8, s.min()
    return np.r_[0, np.cumsum(s)]


def build(t, im, keep, x1, y1, rects):
    """im/keep 은 (x1,y1) 부터 잘린 그림"""
    f = (lambda v: XB.get(v, v - 6)) if t == "99B" else (lambda v: v)
    cx = [(f(a) - x1, f(b) - x1, m) for a, b, m in X]
    cy = [(a - y1, b - y1, m) for a, b, m in Y]
    px, py = solve(im.width, cx), solve(im.height, cy)
    err = [(m, round(float(p[b] - p[a] - m), 1)) for c, p in ((cx, px), (cy, py)) for a, b, m in c]
    # 그림 다시 펴기
    a = np.asarray(im).astype(float)
    W, H = round(px[-1] / S), round(py[-1] / S)
    sx = np.interp((np.arange(W) + .5) * S, px, np.arange(len(px))) - .5
    sy = np.interp((np.arange(H) + .5) * S, py, np.arange(len(py))) - .5
    def take(a, q, ax):
        q = np.clip(q, 0, a.shape[ax] - 1); i = np.floor(q).astype(int); j = np.minimum(i + 1, a.shape[ax] - 1)
        w = (q - i).reshape((-1, 1, 1) if ax == 0 else (1, -1, 1))
        return np.take(a, i, ax) * (1 - w) + np.take(a, j, ax) * w
    img = Image.fromarray(np.clip(take(take(a, sy, 0), sx, 1), 0, 255).round().astype(np.uint8))
    # 벽: 원래 픽셀 모서리를 실측 위치로 (1px 떨림은 기준선에 붙임)
    kx = sorted({v for a, b, _ in cx for v in (a, b)} - {f(373) - x1, f(484) - x1} | {f(v) - x1 for v in EXTRA_X})
    ky = sorted({v for a, b, _ in cy for v in (a, b)} | {v - y1 for v in EXTRA_Y})
    sn = lambda v, k: min(k, key=lambda q: abs(q - v)) if min(abs(q - v) for q in k) <= 1 else v
    walls = set()
    for x, y, w, h in rects(keep):
        l, r, u, d = sn(x, kx), sn(x + w, kx), sn(y, ky), sn(y + h, ky)
        if r > l and d > u:
            walls.add((round(px[l]), round(py[u]), round(px[r]) - round(px[l]), round(py[d]) - round(py[u])))
    gx, gy = lambda v: float(px[f(v) - x1]), lambda v: float(py[v - y1])
    # 아일랜드: 실측(사용 가능 크기) 2,100 × 295. 분양 그림(깊이 약 750)은 바닥 무늬로 지우고 가운데에 다시 그림
    m = lambda v: round(v / S)
    ix0, ix1, iy0, iy1 = gx(373), gx(484), gy(206), gy(248)
    ic = (iy0 + iy1) / 2; i0, i1 = ic - ISLAND / 2, ic + ISLAND / 2
    tex = img.crop((m(ix0) + 4, m(i0) + 4, m(ix1) - 4, m(i1) - 4))
    ex0, ex1, ey0, ey1 = m(ix0) - 5, m(ix1) + 5, m(iy0) - 5, m(iy1) + 6
    img.paste(img.crop((ex0, ey1 + 2, ex1, ey1 + 2 + ey1 - ey0)), (ex0, ey0))
    img.paste(tex.resize((m(ix1) - m(ix0), m(i1) - m(i0))), (m(ix0), m(i0)))
    # 냉장고장: 안쪽(사용 가능) 2,285 가 되게 양옆 장 두께를 그리고 벽으로도 넣음
    fx0, fx1, fy0, fy1 = gx(263), gx(310), round(gy(207)), round(gy(344))
    q0 = fy0 + round((fy1 - fy0 - FRIDGE) / 2); q1 = q0 + FRIDGE
    dr = ImageDraw.Draw(img)
    for a, b in ((fy0, q0), (q1, fy1)):
        walls.add((round(fx0), a, round(fx1 - fx0), b - a))
        dr.rectangle((m(fx0), m(a), m(fx1) - 1, m(b) - 1), fill=(176, 178, 174), outline=(96, 98, 95))
    dims = [{"a": [round(gx(a)), -650], "b": [round(gx(b)), -650], "text": f"{m:,}"} for a, b, m in X if m in (3800, 4780, 3020, 3030)]
    dims += [{"a": [-650, round(gy(a))], "b": [-650, round(gy(b))], "text": f"{m:,}"} for a, b, m in Y if m in (2965, 2890, 3600)]
    real = []
    def h(x0, x2, y, mm, memo=""): real.append({"a": [round(x0), round(gy(y))], "b": [round(x2), round(gy(y))], "mm": mm, "memo": memo})
    def v(y0, y2, x, mm, memo=""): real.append({"a": [round(gx(x)), round(y0)], "b": [round(gx(x)), round(y2)], "mm": mm, "memo": memo})
    for a, b, y, m in ((34, 149, 50, 2070), (155, 304, 50, 2660), (34, 124, 328, 1610), (260, 294, 606, 605), (294, 495, 618, 3600), (495, 529, 606, 575),
                       (585, 710, 413, 2180), (540, 694, 366, 2755), (373, 484, 258, 2100),
                       (34, 247, 535, 3800), (260, 529, 588, 4780), (535, 701, 607, 3020), (709, 878, 607, 3030)):
        h(gx(a), gx(b), y, m)
    h(gx(529), gx(535), 416, 90)
    h(gx(664) - 1625, gx(664), 112, 1625, "보일러 앞까지")
    h(gx(539) - 600, gx(539), 155, 600, "식세기장"); real[-1]["label"] = "식세기장"
    h(gx(784) - 380, gx(784), 336, 380)
    h(gx(784) - 410, gx(784), 418, 410)
    for a, b, x, m in ((414, 631, 270, 3850), (424, 631, 519, 3700), (437, 631, 705, 3460), (97, 200, 655, 1820),
                       (27, 194, 139, 2965), (194, 357, 113, 2890), (357, 559, 180, 3600)):
        v(gy(a), gy(b), x, m)
    v(gy(631) - 2600, gy(631), 546, 2600)
    v(gy(631) - 440 - 2350, gy(631) - 440, 868, 2350)
    v(gy(356), gy(356) + 410, 779, 410)
    v(q0, q1, 290, FRIDGE, "냉장고장 안쪽")
    v(i0, i1, 489, ISLAND, "아일랜드 깊이")
    marks = [{"x": round(gx(557)), "y": round(gy(97)), "w": 280, "h": 900, "t": "보일러"},
             {"x": round(gx(878) - 1540), "y": round(gy(437)), "w": 1540, "h": 670, "t": "붙박이장"},
             {"x": round(ix0), "y": round(iy0), "w": round(ix1 - ix0), "h": round(iy1 - iy0), "ghost": 1}]
    return img, sorted(walls), dims, real, marks, err
