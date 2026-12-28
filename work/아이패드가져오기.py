"""아이패드판(../../가구배치_아이패드/work)의 화면·기능 코드를 웹판/아이패드판/ 으로 복사한다. 아이패드판 폴더는 읽기만 한다.
사용: py -X utf8 아이패드가져오기.py          → 복사
      py -X utf8 아이패드가져오기.py --check  → 달라진 파일만 알려 준다"""
import shutil, sys
from pathlib import Path
W = Path(__file__).resolve().parent; SRC = W.parent.parent / '가구배치_아이패드' / 'work'; OUT = W / '웹판' / '아이패드판'
FILES = ['plan2d.js', 'plan2d.json', '방이름.json'] + [f'app/{p.name}' for p in sorted((SRC / 'app').iterdir())] + [f'부품/{p.name}' for p in sorted((SRC / '부품').iterdir())]
diff = [f for f in FILES if not (OUT / f).exists() or (OUT / f).read_bytes() != (SRC / f).read_bytes()]
if '--check' in sys.argv:
    print('달라진 파일:', ', '.join(diff) if diff else '없음')
else:
    for f in FILES:
        (OUT / f).parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(SRC / f, OUT / f)
    icon = SRC.parent / 'icon.png'
    if icon.exists(): shutil.copyfile(icon, W.parent / 'icon.png')
    print(len(FILES), '개 복사, 바뀐 것', len(diff), '개')
