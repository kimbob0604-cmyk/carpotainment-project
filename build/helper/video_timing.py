"""영상이 든 장표에 PowerPoint 재생 타이밍을 넣는다(postfix.py 다음에 실행).
pptxgenjs는 영상 파일만 넣고 <p:timing>을 만들지 않아, 슬라이드쇼에서 영상을 클릭하면 재생 대신 다음 장으로 넘어간다.
여기서 넣는 타이밍: 장표가 열리면 자동 재생 + 영상 클릭 시 일시정지/다시 재생(PowerPoint가 '자동 실행'으로 저장하는 구조와 같음).
사용: python3 helper/video_timing.py ../카포테인먼트_최종발표.pptx [영상 길이(ms), 기본 112875]"""
import re, sys, zipfile, shutil, tempfile, os

path = sys.argv[1]
dur = int(sys.argv[2]) if len(sys.argv) > 2 else 112875


def timing(spid):
    t = lambda: f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl>'
    return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/><p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="5" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="afterEffect"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            f'<p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="6" dur="{dur}" fill="hold"/>{t()}</p:cBhvr></p:cmd>'
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
            '</p:childTnLst></p:cTn><p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst></p:seq>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="7" restart="whenNotActive" fill="hold" evtFilter="cancelBubble" nodeType="interactiveSeq">'
            f'<p:stCondLst><p:cond evt="onClick" delay="0">{t()}</p:cond></p:stCondLst><p:endSync evt="end" delay="0"><p:rtn val="all"/></p:endSync><p:childTnLst>'
            '<p:par><p:cTn id="8" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="9" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="10" presetID="2" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="clickEffect"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            f'<p:cmd type="call" cmd="togglePause"><p:cBhvr><p:cTn id="11" dur="1" fill="hold"/>{t()}</p:cBhvr></p:cmd>'
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
            f'</p:childTnLst></p:cTn><p:nextCondLst><p:cond evt="onClick" delay="0">{t()}</p:cond></p:nextCondLst></p:seq>'
            f'<p:video><p:cMediaNode vol="80000"><p:cTn id="12" fill="hold" display="0"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst></p:cTn>{t()}</p:cMediaNode></p:video>'
            '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>')


zin = zipfile.ZipFile(path); fd, tmp = tempfile.mkstemp(suffix='.pptx'); os.close(fd)
zout = zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED); done = []
for it in zin.infolist():
    data = zin.read(it.filename)
    if re.match(r'ppt/slides/slide\d+\.xml$', it.filename):
        x = data.decode('utf-8')
        if '<a:videoFile' in x and '<p:timing>' not in x:
            pic = next(m for m in re.finditer(r'<p:pic>.*?</p:pic>', x, re.S) if '<a:videoFile' in m.group(0))
            spid = re.search(r'<p:cNvPr id="(\d+)"', pic.group(0)).group(1)
            # pptxgenjs가 영상 id(미리보기 rId 번호와 같아야 함)를 다른 도형과 겹치게 만드는 경우가 있어,
            # 겹친 '다른' 도형의 id를 빈 번호로 바꾼다(겹치면 재생 설정이 가리키는 대상이 모호해 PowerPoint가 복구 경고를 띄움)
            used = [int(i) for i in re.findall(r'<p:cNvPr id="(\d+)"', x)]; nxt = max(used) + 1
            vs, ve = pic.start(), pic.end()
            def fix(m):
                global nxt
                if m.group(1) == spid and not (vs <= m.start() < ve):
                    nxt += 1; return f'<p:cNvPr id="{nxt - 1}"'
                return m.group(0)
            x = re.sub(r'<p:cNvPr id="(\d+)"', fix, x)
            anchor = '<p:extLst>' if re.search(r'</p:clrMapOvr>\s*<p:extLst>', x) else '</p:sld>'
            i = x.rfind(anchor) if anchor == '</p:sld>' else x.index('<p:extLst>', x.index('</p:clrMapOvr>'))
            x = x[:i] + timing(spid) + x[i:]
            data = x.encode('utf-8'); done.append((it.filename, spid))
    zout.writestr(it, data, compress_type=zipfile.ZIP_STORED if it.filename.endswith(('.mp4', '.m4v', '.mov')) else zipfile.ZIP_DEFLATED)
zout.close(); zin.close(); shutil.move(tmp, path)
print('video timing:', done)
