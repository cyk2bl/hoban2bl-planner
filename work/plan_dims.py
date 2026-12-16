# 66·84타입 방 안 치수선. 실측값이 없어서
#  - 전열 도면에 적힌 안목 치수는 그 값 그대로 (평면 그림도 그 값에 맞춰 편다)
#  - 안 적힌 자리는 평면 그림에서 환산해 "약" 을 붙인다 (1px = 17.8mm, 99타입 실측과 대부분 1~2cm 차이로 확인한 비율)
import numpy as np

import real99

S = real99.S

# 84타입은 구조가 같아서 벽 안쪽 면 위치(crop 그림 픽셀)만 적는다
K84 = ("L dr mr ll p1 p2 q1 q2 R  w0 w1  kl kr  b0 b1 bt bb  dt bath mb lt wy pt bt2  h0 h1  s0 s1  a0 a1  i0 i1 it ib  f0 f1 ft fb  e0 e1 ey dy").split()
T84 = {
    "84A": [30, 120, 232, 244, 497, 503, 654, 661, 829, 278, 462, 279, 458, 135, 261, 45, 146, 114, 310, 512, 368, 574, 381, 391, 552, 661, 712, 736, 518, 646,
            347, 458, 172, 211, 232, 279, 169, 299, 715, 736, 313, 337],
    "84B": [34, 124, 235, 249, 501, 508, 659, 666, 834, 283, 467, 284, 463, 139, 266, 45, 149, 132, 315, 516, 371, 577, 382, 394, 558, 666, 716, 741, 521, 651,
            352, 463, 174, 213, 237, 284, 172, 301, 719, 741, 315, 339],
    "84C": [29, 119, 231, 243, 494, 501, 652, 659, 828, 277, 462, 277, 495, 133, 260, 19, 125, 28, 290, 492, 347, 560, 366, 378, 550, 659, 711, 735, 495, 645,
            345, 495, 136, 176, 230, 277, 148, 278, 714, 735, 299, 322],
    "84D": [34, 123, 235, 249, 501, 508, 659, 666, 834, 283, 467, 282, 501, 138, 265, 19, 123, 29, 289, 491, 347, 559, 364, 377, 557, 666, 716, 741, 501, 651,
            351, 501, 136, 175, 236, 282, 147, 275, 719, 741, 296, 320],
    "84E": [28, 152, 236, 249, 500, 507, 658, 665, 833, 282, 467, 288, 506, 143, 270, 19, 136, 159, 300, 502, 358, 570, 377, 388, 556, 665, 716, 740, 506, 650,
            379, 506, 136, 176, 264, 310, 159, 288, 719, 740, 309, 333],
    "84F": [28, 152, 236, 250, 501, 508, 659, 666, 834, 283, 468, 289, 507, 150, 271, 23, 139, 162, 304, 507, 362, 575, 380, 393, 557, 666, 717, 741, 507, 651,
            380, 507, 140, 180, 265, 311, 162, 291, 720, 741, 312, 336],
}
MULTI = {"84A": (465, 611, 28, 199), "84B": (470, 615, 28, 200)}  # 다목적실


def spec(t):
    """H: (x0, x1, 줄 y, 값, 확정?)  V: (y0, y1, 줄 x, 값, 확정?)  값 0 = 그림에서 환산"""
    if t in T84:
        k = dict(zip(K84, T84[t])); assert len(K84) == len(T84[t]), (len(K84), len(T84[t]))
        g = k.__getitem__
        wide = t in ("84E", "84F")
        H = [(g("L"), g("dr"), g("dt") + 22, 0 if wide else 1620 if t in MULTI else 1600, not wide),
             (g("kl"), g("kr"), g("it") - 12, 3200 if t in MULTI else 3900, True),
             (g("b0"), g("b1"), g("bt") + 60, 0, False),
             (g("L"), g("mr"), g("mb") - 30, 0, False),
             (g("ll"), g("p1"), g("wy") - 32, 0, False),
             (g("p1"), g("p2"), g("bt2") + 6, 100, False),
             (g("p2"), g("q1"), g("wy") - 22, 2720, False),
             (g("q2"), g("R"), g("wy") - 22, 3020, False),
             (g("ll"), g("w0"), g("wy") - 13, 0, False), (g("w0"), g("w1"), g("wy") - 7, 0, False), (g("w1"), g("p1"), g("wy") - 13, 0, False),
             (g("h0"), g("h1"), g("pt") - 8, 0, False),
             (g("a0"), g("a1"), g("ey") + 10, 0, False),
             (g("i0"), g("i1"), g("ib") + 9, 0, False),
             (g("s0"), g("s1"), g("bt2") + 8, 0, False),
             (g("e0"), g("e1"), g("ey") + 7, 0, False)]
        V = [(g("dt"), g("bath"), g("L") + 14, 0, False),
             (g("bath"), g("mb"), g("mr") - 60, 3600, True),
             (g("lt"), g("wy"), g("ll") + 10, 0, False),
             (g("pt"), g("wy"), g("p1") - 10, 0, False),
             (g("bt2"), g("wy"), (g("q1") + g("q2")) // 2, 0, False),
             (g("bt2"), g("wy"), g("R") - 10, 0, False),
             (g("bt"), g("bb"), g("b1") - 9, 0, False),
             (g("it"), g("ib"), g("i0") - 8, 0, False),
             (g("ft"), g("fb"), g("f1") - 8, 0, False),
             (g("ey"), g("dy"), g("e1") - 5, 0, False)]
        if t in MULTI:
            a, b, c, d = MULTI[t]
            H.append((a, b, c + 24, 2600, True)); V.append((c, d, b - 12, 0, False))
        ox = [(g("L"), g("mr")), (g("ll"), g("p1")), (g("p2"), g("q1")), (g("q2"), g("R"))]
        oy = [(g("dt"), g("bath")), (g("bath"), g("mb"))]
    elif t == "66A":
        H = [(687, 779, 124, 1630, True), (408, 576, 78, 3000, True), (286, 390, 88, 0, False), (577, 779, 400, 0, False), (346, 565, 459, 0, False),
             (338, 346, 317, 100, False), (188, 338, 469, 2720, False), (30, 181, 469, 2730, False), (181, 188, 317, 100, False),
             (346, 380, 478, 0, False), (380, 531, 484, 0, False), (531, 565, 478, 0, False),
             (181, 289, 319, 0, False), (213, 367, 240, 0, False), (369, 473, 170, 0, False), (124, 145, 238, 0, False)]
        V = [(101, 244, 765, 0, False), (244, 429, 630, 0, False), (302, 491, 555, 0, False), (298, 491, 356, 0, False), (311, 491, 184, 0, False),
             (311, 491, 42, 0, False), (18, 122, 380, 0, False), (123, 160, 481, 0, False), (145, 226, 360, 0, False), (168, 232, 537, 0, False), (231, 255, 128, 0, False)]
        ox = [(30, 181), (188, 338), (346, 565), (577, 779)]; oy = [(101, 244), (244, 429)]
    else:  # 66B : 세로로 긴 구조
        H = [(113, 284, 60, 0, False), (113, 284, 215, 0, False), (28, 359, 436, 0, False), (141, 359, 682, 0, False), (371, 573, 630, 0, False), (470, 573, 380, 0, False),
             (291, 359, 160, 0, False), (17, 118, 560, 0, False), (141, 174, 706, 0, False), (174, 325, 711, 0, False), (325, 359, 706, 0, False),
             (141, 219, 522, 0, False), (160, 286, 395, 0, False)]
        V = [(34, 184, 270, 2700, True), (194, 343, 270, 2700, True), (184, 194, 124, 120, True), (529, 719, 350, 0, False), (457, 719, 151, 0, False),
             (355, 472, 560, 0, False), (472, 657, 440, 0, False), (185, 294, 297, 0, False), (262, 473, 350, 0, False), (470, 513, 228, 0, False), (471, 601, 105, 0, False)]
        ox = [(141, 359), (371, 573)]; oy = [(34, 184), (194, 343), (355, 719)]
    return H, V, ox, oy


def snap_edge(keep, p, line, ax):
    """눈으로 읽은 위치를 같은 줄의 실제 벽 모서리(3px 이내)에 붙인다"""
    row = keep[line] if ax == 0 else keep[:, line]
    best = [q for q in range(max(1, p - 3), min(len(row), p + 4)) if row[q] != row[q - 1]]
    return min(best, key=lambda q: abs(q - p)) if best else p


def build(t, im, keep, x1, y1, rects):
    H, V, ox, oy = spec(t)
    moved = []
    def fix(L, ax):
        out = []
        for a, b, at, mm, sure in L:
            off, o2 = (x1, y1) if ax == 0 else (y1, x1)
            p = [snap_edge(keep, v - off, at - o2, ax) for v in (a, b)]
            moved.extend(abs(q + off - v) for q, v in zip(p, (a, b)))
            out.append((p[0], p[1], at - o2, mm, sure))
        return out
    h, v = fix(H, 0), fix(V, 1)
    px = real99.solve(im.width, [(a, b, m) for a, b, _, m, _ in h if m])
    py = real99.solve(im.height, [(a, b, m) for a, b, _, m, _ in v if m])
    img = real99.warp(im, px, py)
    kx = sorted({q for r in h for q in r[:2]}); ky = sorted({q for r in v for q in r[:2]})
    sn = lambda q, k: min(k, key=lambda z: abs(z - q)) if min(abs(z - q) for z in k) <= 1 else q
    walls = set()
    for x, y, w, hh in rects(keep):
        l, r, u, d = sn(x, kx), sn(x + w, kx), sn(y, ky), sn(y + hh, ky)
        if r > l and d > u:
            walls.add((round(px[l]), round(py[u]), round(px[r]) - round(px[l]), round(py[d]) - round(py[u])))
    real, worst, rates = [], 0, []
    for L, p, q, ax in ((h, px, py, 0), (v, py, px, 1)):
        for a, b, at, mm, sure in L:
            got = float(p[b] - p[a]); val = mm or int(round(got / 10) * 10)
            worst = max(worst, abs(got - val)); rates.append(got / (b - a))
            A, B, C = round(p[a]), round(p[b]), round(q[at])
            real.append({"a": [A, C], "b": [B, C], "mm": val} if ax == 0 else {"a": [C, A], "b": [C, B], "mm": val})
            if not sure:
                real[-1]["ap"] = 1
    dims = []
    for L, p, P, ax in ((ox, px, h, 0), (oy, py, v, 1)):
        off = x1 if ax == 0 else y1
        for a, b in L:  # 바깥 치수줄: 방 안 치수와 같은 자리·같은 값
            c = min(P, key=lambda r: abs(r[0] + off - a) + abs(r[1] + off - b))
            A, B = p[c[0]], p[c[1]]; s = f"{c[3] or int(round((B - A) / 10) * 10):,}"
            if abs(c[0] + off - a) + abs(c[1] + off - b) > 6:
                A, B = p[a - off], p[b - off]; s = f"{int(round((B - A) / 10) * 10):,}"
            dims.append({"a": [round(A), -650], "b": [round(B), -650], "text": s} if ax == 0 else {"a": [-650, round(A)], "b": [-650, round(B)], "text": s})
    return img, sorted(walls), dims, real, f"모서리 이동 최대 {max(moved)}px, 선과 글자 차이 최대 {worst:.1f}mm, 축척 {min(rates):.1f}~{max(rates):.1f}"
