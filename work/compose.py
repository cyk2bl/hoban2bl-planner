# 검수용 나란히 보기: 왼쪽 = 전열 도면(평면 부분), 오른쪽 = 분양 평면도 crop + 픽셀 자
# 사용: py compose.py 84A  ->  cmp_84A.png
import sys, json
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

W = Path(__file__).resolve().parent
ROOT = W.parent
SHEET = {"66A": "10", "66B": "11", "84A": "12", "84B": "13", "84C": "14", "84D": "15", "84E": "16", "84F": "17", "99A": "18", "99B": "18"}
t = sys.argv[1]
font = ImageFont.truetype("C:/Windows/Fonts/malgun.ttf", 13)
dwg = Image.open(Path("G:/내 드라이브/Claude/도면") / f"{SHEET[t]}_전1.PNG").convert("RGB")
dw, dh = dwg.size
dwg = dwg.crop((int(dw * 0.03), int(dh * 0.03), int(dw * 0.72), int(dh * 0.86)))
dwg.thumbnail((1100, 1100))
site = Image.open(ROOT / "plans" / f"crop_{t}.png").convert("RGB")
pad = 34
sv = Image.new("RGB", (site.width + pad, site.height + pad), "white")
sv.paste(site, (pad, pad))
d = ImageDraw.Draw(sv)
walls = json.loads((W / "walls.json").read_text(encoding="utf-8"))[t]
for x in range(0, site.width, 25):
    L = 10 if x % 100 == 0 else 5
    d.line([(pad + x, pad - L), (pad + x, pad)], fill="black")
    if x % 100 == 0:
        d.text((pad + x - 8, 2), str(x), fill="black", font=font)
        d.line([(pad + x, pad), (pad + x, sv.height)], fill=(0, 160, 255), width=1)
for y in range(0, site.height, 25):
    L = 10 if y % 100 == 0 else 5
    d.line([(pad - L, pad + y), (pad, pad + y)], fill="black")
    if y % 100 == 0:
        d.text((0, pad + y - 8), str(y), fill="black", font=font)
        d.line([(pad, pad + y), (sv.width, pad + y)], fill=(0, 160, 255), width=1)
# 감지된 벽 띠 중심을 작은 빨간 눈금으로
for b in walls["wallX"]:
    d.line([(pad + b["c"], sv.height - 12), (pad + b["c"], sv.height)], fill="red", width=2)
for b in walls["wallY"]:
    d.line([(sv.width - 12, pad + b["c"]), (sv.width, pad + b["c"])], fill="red", width=2)
H = max(dwg.height, sv.height)
out = Image.new("RGB", (dwg.width + sv.width + 10, H), "white")
out.paste(dwg, (0, 0))
out.paste(sv, (dwg.width + 10, 0))
out.save(W / f"cmp_{t}.png")
print(out.size, "bandsX", [round(b["c"]) for b in walls["wallX"]], "bandsY", [round(b["c"]) for b in walls["wallY"]])
