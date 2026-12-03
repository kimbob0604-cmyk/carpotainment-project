"""data/script.json → 발표대본.docx (발표 10분 + 사이트 시연 5분). 메타데이터는 비운다."""
import json, pathlib
from docx import Document
from docx.shared import Pt, RGBColor, Cm
from docx.oxml.ns import qn
ROOT = pathlib.Path(__file__).resolve().parent.parent
S = json.loads((ROOT / 'data' / 'script.json').read_text())
TITLES = {1:'표지',2:'통근 74분',3:'질문 전환',4:'차의 의미 변화',5:'우리 조의 정의',6:'목차',7:'Part 1 표지',8:'시장 규모',9:'시장 요약',10:'탑재율',11:'왜 중국이 먼저',12:'지불 의향',13:'콕핏 불만',14:'Part 2 표지',15:'세 층 지도',16:'하드웨어',17:'소프트웨어·AI',18:'Players 요약',19:'한국',20:'규제',21:'Part 3 표지',22:'사례 8건 비교표',23:'사례별 핵심 사실',24:'시사점 4가지',25:'매장 답사 비교',26:'답사 요약',27:'불만 교차',28:'설계 조건 전환',29:'Part 4 표지',30:'테마 × 모드',31:'라이브 시연',32:'불만 → 해결',33:'마무리'}
NAME = {'Part 1': '김범준', 'Part 2': '황세아', 'Part 3': '이은해', 'Part 4': '김은수'}  # 표지와 같은 분담
RED = RGBColor(0x90, 0, 0); GRAY = RGBColor(0x76, 0x76, 0x76)
d = Document()
st = d.styles['Normal']; st.font.name = 'Pretendard'; st.font.size = Pt(10.5); st.element.rPr.rFonts.set(qn('w:eastAsia'), 'Pretendard')
for sec in d.sections: sec.left_margin = sec.right_margin = Cm(2); sec.top_margin = sec.bottom_margin = Cm(1.8)
def para(text='', size=10.5, bold=False, color=None, after=4):
    p = d.add_paragraph(); r = p.add_run(text); r.font.size = Pt(size); r.bold = bold
    if color: r.font.color.rgb = color
    p.paragraph_format.space_after = Pt(after); return p
mm = lambda s: f'{s // 60}분 {s % 60:02d}초' if s >= 60 else f'{s}초'
total = sum(x['sec'] for x in S['slides'])
para('CAR:POTAINMENT 발표 대본', 18, True, RED, 2)
para(f'중국뉴미디어문화II · 카포테인먼트 조 · 발표 약 {mm(total)} + 사이트 시연 5분', 10, False, GRAY, 10)
para('진행 순서', 12, True, None, 2)
t = d.add_table(rows=1, cols=4); t.style = 'Light Grid Accent 1'
for c, h in zip(t.rows[0].cells, ['구간', '쪽', '발표자', '시간']): c.text = h
parts, cur = [], None
for x in S['slides']:
    if not cur or cur[2] != x['who']: cur = [x['n'], x['n'], x['who'], 0]; parts.append(cur)
    cur[1] = x['n']; cur[3] += x['sec']
for a, b, w, sec in parts:
    r = t.add_row().cells; r[0].text = w; r[1].text = f'{a}~{b}쪽'; r[2].text = NAME.get(w, w); r[3].text = mm(sec)
r = t.add_row().cells; r[0].text = '사이트 시연'; r[1].text = f"{S['demo']['at']}쪽에서"; r[2].text = '김은수(조작) · 필요 시 이은해(사례 설명)'; r[3].text = '5분'
para('', after=6)
cur = None
for x in S['slides']:
    if x['who'] != cur: cur = x['who']; para(f'{cur} · {NAME.get(cur, "")}', 13, True, RED, 2)
    para(f"{x['n']}쪽 · {TITLES.get(x['n'], '')}  ({x['sec']}초)", 10, True, GRAY, 0)
    para(x['text'], 11, after=6)
    if x['n'] == S['demo']['at']:
        D = S['demo']; para('사이트 시연 5분', 13, True, RED, 2); para(f"주소: {D['url']}  (31쪽 QR과 같음)", 10, False, GRAY, 2)
        tb = d.add_table(rows=1, cols=3); tb.style = 'Light Grid Accent 1'
        for c, h in zip(tb.rows[0].cells, ['시각', '화면 조작', '말할 내용']): c.text = h
        for s_ in D['steps']:
            c = tb.add_row().cells; c[0].text = s_['t']; c[1].text = s_['do']; c[2].text = s_['say']
        para(f"백업: {D['backup']}", 9.5, False, GRAY, 8)
cp = d.core_properties
for a in ('author', 'last_modified_by', 'comments', 'title', 'subject', 'keywords', 'category'): setattr(cp, a, '')
out = ROOT / '발표대본.docx'; d.save(out); print(out.name, f'발표 {mm(total)}')
