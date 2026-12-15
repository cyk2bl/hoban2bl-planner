# 사이트 평면도에서 본 평면(가장 큰 검은 벽 덩어리)만 잘라내고, 벽 중심선 위치(px)를 찾는다.
# 사용: py crop.py  ->  ../plans/crop_<타입>.png, wall_<타입>.json
import json, sys
from collections import deque
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
TYPES = ["66A", "66B", "84A", "84B", "84C", "84D", "84E", "84F", "99A", "99B"]


def dark_mask(a):
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    return (r < 70) & (g < 70) & (b < 70)


def largest_component(m):
    h, w = m.shape
    seen = np.zeros_like(m, bool)
    best = None
    ys, xs = np.nonzero(m)
    for y0, x0 in zip(ys, xs):
        if seen[y0, x0]:
            continue
        q = deque([(y0, x0)])
        seen[y0, x0] = True
        n = 0
        x1 = x2 = x0
        y1 = y2 = y0
        while q:
            y, x = q.popleft()
            n += 1
            x1, x2, y1, y2 = min(x1, x), max(x2, x), min(y1, y), max(y2, y)
            for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                yy, xx = y + dy, x + dx
                if 0 <= yy < h and 0 <= xx < w and m[yy, xx] and not seen[yy, xx]:
                    seen[yy, xx] = True
                    q.append((yy, xx))
        if best is None or n > best[0]:
            best = (n, x1, y1, x2, y2)
    return best


def longest_runs(m, axis):
    # axis=0: 각 열(column)에서 세로로 이어진 가장 긴 검은 구간 길이
    mm = m if axis == 0 else m.T
    h, w = mm.shape
    out = np.zeros(w, int)
    cur = np.zeros(w, int)
    for y in range(h):
        cur = np.where(mm[y], cur + 1, 0)
        out = np.maximum(out, cur)
    return out


def bands(runs, thr):
    res = []
    on = runs >= thr
    i = 0
    n = len(runs)
    while i < n:
        if on[i]:
            j = i
            while j + 1 < n and on[j + 1]:
                j += 1
            res.append({"from": int(i), "to": int(j), "c": (i + j) / 2, "w": int(j - i + 1), "len": int(runs[i:j + 1].max())})
            i = j + 1
        else:
            i += 1
    return res


def main():
    meta = {}
    for t in TYPES:
        im = Image.open(ROOT / "plans" / f"{t}.png").convert("RGB")
        a = np.asarray(im)
        m = dark_mask(a)
        nw = (a.min(axis=2) < 232)
        n, x1, y1, x2, y2 = largest_component(nw[::2, ::2])
        x1, y1, x2, y2 = 2 * x1, 2 * y1, 2 * x2 + 1, 2 * y2 + 1
        pad = 6
        X1, Y1 = max(0, x1 - pad), max(0, y1 - pad)
        X2, Y2 = min(a.shape[1] - 1, x2 + pad), min(a.shape[0] - 1, y2 + pad)
        crop = im.crop((X1, Y1, X2 + 1, Y2 + 1))
        crop.save(ROOT / "plans" / f"crop_{t}.png")
        cm = m[Y1:Y2 + 1, X1:X2 + 1]
        vx = bands(longest_runs(cm, 0), 28)  # 세로 벽 -> x 위치
        hy = bands(longest_runs(cm, 1), 28)  # 가로 벽 -> y 위치
        meta[t] = {"crop": [int(X1), int(Y1), int(X2), int(Y2)], "size": [crop.width, crop.height],
                   "wallX": vx, "wallY": hy}
        print(t, "crop", meta[t]["crop"], "size", meta[t]["size"],
              "vx", [round(b["c"]) for b in vx], "hy", [round(b["c"]) for b in hy])
    (ROOT / "work" / "walls.json").write_text(json.dumps(meta, ensure_ascii=False, indent=1), encoding="utf-8")


main()

