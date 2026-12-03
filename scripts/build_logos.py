"""logos_dl/*.svg(Simple Icons CC0 · Wikimedia Commons)를 단색 인라인 SVG로 정리해 parts/logos.js 생성"""
import re, json, pathlib
D = pathlib.Path(__file__).resolve().parent.parent / 'site'
src = D / 'logos_dl'
def norm(name, keep_first=False, vb=None):
    s = (src / f'{name}.svg').read_text()
    s = re.sub(r'<title>.*?</title>|<style>.*?</style>|<rect[^>]*/>', '', s, flags=re.S)
    viewbox = vb or re.search(r'viewBox="([^"]+)"', s).group(1)
    body = re.search(r'<svg[^>]*>(.*)</svg>', s, re.S).group(1)
    body = re.sub(r'\s(id|data-name|clip-rule|fill-rule)="[^"]*"', '', body)
    body = re.sub(r'fill="(black|#000000|#000|#fff|#ffffff)"', 'fill="currentColor"', body)
    if keep_first: body = re.search(r'<path[^>]*/>', body).group(0)
    body = re.sub(r'\s+', ' ', body).strip()
    return f'<svg viewBox="{viewbox}" fill="currentColor" fill-rule="evenodd" aria-hidden="true">{body}</svg>'
L = {
  'hyundai': norm('hyundai'), 'tesla': norm('tesla'), 'huawei': norm('huawei'), 'aito': norm('aito', vb='5 4 22 24'),
  'liauto': norm('liauto'), 'nio': norm('nio'), 'xiaomi': norm('xiaomi'), 'zeekr': norm('zeekr', keep_first=True, vb='0 0 29 29'),
}
(D / 'parts' / 'logos.js').write_text('/* 각 사 로고: 식별 목적의 상표 사용. 원본 Simple Icons(CC0)·Wikimedia Commons, 단색으로 정리 */\nconst LOGO = ' + json.dumps(L, ensure_ascii=False, indent=0) + ';\n')
print({k: len(v) for k, v in L.items()})
