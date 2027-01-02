"""아이패드판 코드(웹판/아이패드판) + 웹 전용 코드(웹판/웹.js·웹.css)를 한 파일로 묶는다.
사용: py -X utf8 build_web.py          → ../index.html, ../version.txt (공개용)
      py -X utf8 build_web.py --trial  → ../시험판.html 만 (공개용 파일은 그대로)
예전 웹판을 만들던 build.py 와 app.html 도 지우지 않는다: 아이패드판의 부품가져오기.py 가 읽는다."""
import hashlib, json, re, subprocess, sys
from pathlib import Path

W = Path(__file__).resolve().parent; ROOT = W.parent; P = W / '웹판' / '아이패드판'
R = lambda p: (P / p).read_text(encoding='utf-8')
trial = '--trial' in sys.argv


def sub(s, pairs, name):
    for a, b in pairs:
        assert s.count(a) == 1, (name, s.count(a), a[:80])
        s = s.replace(a, b)
    return s


js1 = sub(R('app/1_상태.js'), [("const LS = 'hoban2bl-ipad:'", "const LS = 'hoban2bl-v3:'")], '1_상태')
js2 = sub(R('app/2_그리기.js'), [('const KMIN = .018,', 'const KMIN = .009,')], '2_그리기')  # 작은 휴대폰에서도 집 전체가 들어오게
js6 = sub(R('app/6_화면.js'), [
    ("const ICO = {\n", "const ICO = {\n  dim: '<path d=\"M3.5 6.500v11M20.500 6.500v11M4 12h16M7.500 8.800 4.300 12l3.200 3.200M16.500 8.800l3.200 3.200-3.200 3.200\"/>', reset: '<path d=\"M5 5v5h5M5.600 9.700a7.600 7.600 0 1 1-1 4.600\"/>',\n"),
    ("const p = innerWidth < innerHeight * 1.02;", "const p = webPort();"),
    ("const saveOpt = () => store.set('opt', S.opt),", "const saveOpt = () => { store.set('opt', S.opt); webSync(); },"),
    (".closest('.pop,#bView,#bSave,#bNight')", ".closest('.pop,#bView,#bSave,#bNight,#rTurn')"),
    ('data-r="f">${ic(\'flip\')}반대로<', 'data-r="f">${ic(\'flip\')}좌우 반전<'),
    ("'타입마다 배치안을 세 개(A·B·C)까지 만들 수 있어요.'", "'타입마다 배치안을 세 개(A·B·C)까지 만들 수 있어요. 우리 집이 그림과 좌우가 반대면, 고른 뒤 ‘좌우 반전’을 누르세요.'"),
    ("g.scale(k, k); Plan2D.draw(g, planData(t.id), {", "g.scale(k, k); if (getTurn(t.id).f) { g.translate(t.imgW, 0); g.scale(-1, 1); } Plan2D.draw(g, planData(t.id), {"),  # 반전해 둔 타입은 고르는 그림도 반전
    ('<span class="dot" style', '<span class="cdot" style'),  # 단지 앱이 .dot 색을 덮어써서 이름을 바꿈
    ("배치는 이 아이패드에 자동으로 저장돼요. 사파리 기록을 지우면 함께 지워지니, 다 되면 파일로 한 번 보관해 두세요. 휴대폰·컴퓨터용 시뮬레이터에서 저장한 파일도 열 수 있어요.",
     "배치는 이 기기에 자동으로 저장돼요. 인터넷 사용 기록을 지우면 함께 지워지니, 다 되면 파일로 한 번 보관해 두세요. 아이패드용에서 저장한 파일과 예전 파일도 열 수 있어요."),
    ("파일로 보관했어요 (‘파일’ 앱의 다운로드)", "다운로드 폴더에 보관했어요"),
    ("sheet('그림이 준비됐어요', '그림을 길게 눌러 ‘사진에 저장’을 고르거나 아래 단추를 누르세요.',", "sheet('그림이 준비됐어요', PHONE3 ? '그림을 길게 눌러 저장하거나 아래 단추를 누르세요.' : '아래 단추를 누르면 내려받아요.',"),
    ("\nboot();", "\n/*__WEB__*/\nboot();"),
], '6_화면')
css = sub(R('app/화면.css'), [('.li .dot{', '.li .cdot{')], '화면.css')
lb = lambda s: f'<span class="lb">{s}</span></button>'
html = sub(R('app/화면.html'), [
    ('aria-label="되돌리기">%undo%</button>', 'title="되돌리기" aria-label="되돌리기">%undo%</button>'),
    ('aria-label="다시 하기">%redo%</button>', 'title="다시 하기" aria-label="다시 하기">%redo%</button>'),
    ('aria-label="왼쪽 목록 열고 닫기">', 'title="목록 열고 닫기" aria-label="목록 열고 닫기">'),
    ('aria-label="낮과 밤, 조명">%moon%</button>', 'title="낮과 밤, 조명" aria-label="낮과 밤, 조명">%moon%' + lb('밤')),
    ('aria-label="사용법">%help%</button>', 'title="사용법" aria-label="사용법">%help%' + lb('사용법')),
    ('aria-label="보기 설정">%tune%</button>', 'title="보기 설정" aria-label="보기 설정">%tune%' + lb('보기') + '<button class="ic" id="bReset" title="초기화" aria-label="초기화">%reset%' + lb('초기화')),
    ('aria-label="저장과 공유">%share%</button>', 'title="저장과 공유" aria-label="저장과 공유">%share%' + lb('저장')),
    ('<button id="rPath">%walk%통로</button>', '<button id="rPath">%walk%통로</button><hr><button id="rReal" aria-pressed="false">%dim%실치수</button><button id="rFlip" aria-pressed="false">%flip%좌우 반전</button><button id="rTurn">%turn%돌리기</button>'),
    ('<div class="pop" id="popSave"></div>', '<div class="pop" id="popSave"></div><div class="pop" id="popTurn"></div>'),
    ('%%WALK%%', R('부품/걷기단추.html')),
], '화면.html')
ico = dict(re.findall(r"(\w+): '(<[^']+>)'", js6[js6.index('const ICO'):js6.index('const ic =')]))
html = re.sub(r'%(\w+)%', lambda m: f'<svg class="i" viewBox="0 0 24 24" aria-hidden="true">{ico[m[1]]}</svg>', html)

# 예전 웹판에서 놓은 가구를 옮길 때 쓰는 값
old = (ROOT / 'work' / '웹판' / '예전축척.json').read_text(encoding='utf-8').strip()
web = (W / '웹판' / '웹.js').read_text(encoding='utf-8')
js6 = js6.replace('/*__WEB__*/', f'const OLD_GEO = {old};\n' + web, 1)
data = f"const TYPES={R('부품/타입.json')},PLAN={R('plan2d.json').strip()},ROOMS={json.dumps(json.loads(R('방이름.json')), ensure_ascii=False)},CEIL_MM=2300;window.FX3D={R('부품/설비.json')};"
app = '\n'.join([data, R('plan2d.js'), js1, R('부품/가구목록.js'), R('부품/집3D.js')] + [R('app/' + n) for n in ['7_장.js', '8_조명.js', '9_소파.js', '10_가전더하기.js']] + [js2] + [R('app/' + n) for n in ['3_손동작.js', '4_실사그림.js', '5_입체.js']] + [js6])
three = (ROOT / 'lib' / 'three.bundle.js').read_text(encoding='utf-8')
for n, s in (('three', three), ('app', app)): assert '</script' not in s.lower(), n
out = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><title>{'[시험] ' if trial else ''}2블럭 가구배치 시뮬레이터</title>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover"><meta name="description" content="용곡 호반써밋 2블럭 평면도 위에 가구를 실제 크기로 놓아 보는 시뮬레이터"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="2블럭 가구배치"><meta name="theme-color" content="#fffdf9"><meta name="color-scheme" content="light"><meta name="format-detection" content="telephone=no"><link rel="apple-touch-icon" href="icon.png"><link rel="icon" href="icon.png">
<style>{css}
{(W / '웹판' / '웹.css').read_text(encoding='utf-8')}</style></head><body>
{html}<script>{three}</script>
<script>{app}</script></body></html>'''
assert out.count('__VER__') == 1
ver = hashlib.sha256(out.replace('[시험] ', '', 1).encode()).hexdigest()[:10]; out = out.replace('__VER__', ver)
chk = W / '_확인용.js'; chk.write_text(app, encoding='utf-8')
r = subprocess.run(['node', '--check', str(chk)], capture_output=True, text=True, encoding='utf-8'); chk.unlink()
if r.returncode: sys.exit(r.stderr[:1500])
if trial:
    (ROOT / '시험판.html').write_text(out, encoding='utf-8', newline='\n')
else:
    (ROOT / 'index.html').write_text(out, encoding='utf-8', newline='\n'); (ROOT / 'version.txt').write_text(ver, encoding='ascii')
print('시험판.html' if trial else 'index.html', ver, round(len(out.encode()) / 1024), 'KB, 문법 이상 없음')
