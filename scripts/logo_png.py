"""덱용 로고 PNG: build_logos.py의 단색 SVG를 크롬 헤드리스로 렌더링(투명 배경, 진회색)"""
import subprocess, tempfile, pathlib, importlib.util, os
ROOT = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location('bl', ROOT / 'scripts' / 'build_logos.py'); bl = importlib.util.module_from_spec(spec); spec.loader.exec_module(bl)
OUT = ROOT / 'build' / 'helper' / 'assets' / 'logos'; OUT.mkdir(parents=True, exist_ok=True)
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
L = dict(bl.L); L['mercedes'] = bl.norm('mercedes')
for k, svg in L.items():
    html = f'<html><body style="margin:0;background:transparent"><div style="width:400px;height:400px;display:grid;place-items:center;color:#2b2b2b">{svg.replace("<svg ", "<svg style=\'width:360px;height:360px\' ")}</div></body></html>'
    with tempfile.NamedTemporaryFile('w', suffix='.html', delete=False) as f: f.write(html); src = f.name
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000', '--window-size=400,400', f'--screenshot={OUT / (k + ".png")}', 'file://' + src], capture_output=True, timeout=60)
    os.unlink(src); print(k, (OUT / (k + '.png')).stat().st_size)
