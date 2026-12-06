"""모든 장표에 부드러운 화면 전환(페이드, 보통 속도)을 넣는다. video_timing.py 다음에 실행.
OOXML 순서(cSld → clrMapOvr → transition → timing → extLst)를 지켜 넣는다.
사용: python3 helper/transitions.py ../카포테인먼트_최종발표.pptx"""
import re, sys, zipfile, shutil, tempfile, os

path = sys.argv[1]
TR = '<p:transition spd="med"><p:fade/></p:transition>'
zin = zipfile.ZipFile(path); fd, tmp = tempfile.mkstemp(suffix='.pptx'); os.close(fd)
zout = zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED); n = 0
for it in zin.infolist():
    data = zin.read(it.filename)
    if re.match(r'ppt/slides/slide\d+\.xml$', it.filename):
        x = data.decode('utf-8')
        if '<p:transition' not in x:
            for anchor in ('<p:timing>', '<p:extLst>', '</p:sld>'):
                i = x.find(anchor, x.find('</p:cSld>'))
                if i > 0: x = x[:i] + TR + x[i:]; n += 1; break
            data = x.encode('utf-8')
    zout.writestr(it, data, compress_type=zipfile.ZIP_STORED if it.filename.endswith(('.mp4', '.m4v', '.mov')) else zipfile.ZIP_DEFLATED)
zout.close(); zin.close(); shutil.move(tmp, path)
print('transitions:', n)
