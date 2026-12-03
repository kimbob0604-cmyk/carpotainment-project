"""저장 뒤 정리: ① 그림 대체 텍스트에 남는 빌드 경로를 지우고 ② 막대·원형 차트에서 밝은 색 계열(블러시·탄·미스트)의 흰 데이터 라벨을 진회색으로 바꾼다.
KUVIC 팔레트는 밝은 색이 섞여 있어 pptxgenjs의 단일 라벨 색으로는 안 읽히는 칸이 생김.
사용: node template.js out.pptx && python3 postfix.py out.pptx"""
import re, sys, zipfile, shutil, os
def light(hexv):
    r, g, b = (int(hexv[i:i+2], 16) for i in (0, 2, 4)); return 0.299*r + 0.587*g + 0.114*b > 170
def fix_ser(m):
    ser = m.group(0); f = re.search(r'<c:spPr>\s*<a:solidFill><a:srgbClr val="([0-9A-Fa-f]{6})"', ser)
    if f and light(f.group(1)):
        ser = re.sub(r'(<c:dLbls>.*?<a:solidFill><a:srgbClr val=")FFFFFF', r'\g<1>1E1E1E', ser, flags=re.S)
    return ser
src = sys.argv[1]; tmp = src + ".tmp"
with zipfile.ZipFile(src) as zi, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zo:
    for it in zi.infolist():
        data = zi.read(it.filename)
        if re.match(r"ppt/charts/chart\d+\.xml$", it.filename):
            data = re.sub(r"<c:ser>.*?</c:ser>", fix_ser, data.decode("utf8"), flags=re.S).encode("utf8")
        if re.match(r"ppt/slides/slide\d+\.xml$", it.filename):
            data = re.sub(r'descr="[^"]*"', 'descr=""', data.decode("utf8")).encode("utf8")
        zo.writestr(it, data)
shutil.move(tmp, src)
