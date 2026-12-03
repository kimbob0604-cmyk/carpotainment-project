"""Single source of truth for every number in the deck.
Slides and the demo read data/data_register.json only; nobody types numbers into slides by hand.
status: verified = read in original / official repost; secondary = reliable repost or snippet, footnote it;
derived = our own arithmetic from verified rows (formula given)."""
import json, sys, os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FS = "Frost & Sullivan, Desay SV H주 상장신청서(HKEX, 2026.04.12) 산업개관 p.69"
FS_URL = "https://www1.hkexnews.hk/app/sehk/2026/108437/documents/sehk26041200164.pdf"
GG = {"S25": "https://autonews.gasgoo.com/articles/market-industry/2026545093761044480",
      "S9M": "https://autonews.gasgoo.com/articles/news/rankings-of-smart-cockpit-component-suppliers-in-china-jan-sept-2026-chinas-local-suppliers-continue-to-strengthen-market-position-gasgoo-automotive-research-institute-2123712150073430017"}
DL = "https://s3.amazonaws.com/media.mediapost.com/uploads/DELOITTE-2026-global-automotive-consumer-study.pdf"
JDP25 = "https://china.jdpower.com/sites/china/files/file/2025-07/2025%20China%20TXI%20EN_FV_0.pdf"
JDP26 = "https://china.jdpower.com/sites/china/files/file/2026-05-27/2026%20China%20TXI%20EN_FV.pdf"
CICA = "https://china.jdpower.com/sites/china/files/file/2025-11/2025%20CICA_EN.pdf"

years = ["2021","2022","2023","2024","2025","2026E","2027E","2028E","2029E","2030E"]
cn = [66.6,85.3,107.3,132.2,153.7,180.2,214.8,260.6,322.0,405.0]
gl = [185.8,214.5,264.7,322.2,370.5,432.6,512.8,616.9,753.5,935.0]

charts = [
 {"id":"CH01","slide":2,"title":"한국 통근자 하루 평균 통근 시간","type":"kpi","unit":"분/일(출근+퇴근 합계)",
  "data":{"합계":73.9,"평균 통근 거리(km)":17.3},
  "derived":{"연간 환산(근무일 250일 가정, 자체 계산)":round(73.9*250/60)},
  "basis":"2024.06, 통신 3사 휴대전화 이동정보(약 1,220만 명), 모든 교통수단 포함(자동차만이 아님). 출근 36.5·퇴근 37.4분 분리값은 원문에 없어 쓰지 않음",
  "source":"국가데이터처(구 통계청)·통계개발원 「2024 통근근로자 이동 특성 분석」 보도자료(2024.12.20)","url":"https://mods.go.kr/board.es?act=view&bid=246&list_no=434303&mainXml=Y&mid=a10301010000","status":"verified"},
 {"id":"CH02","slide":4,"title":"중국 차주 10명 중 7명: 차는 '제2의 거실'","type":"kpi","unit":"%",
  "data":{"차를 제2의 거실로 인식":70,"구매 시 인포테인먼트 매우 중요":70},
  "basis":"2026.04, 중국 5개 도시 차주 1,200명, Dolby 공동 조사","source":"Counterpoint Research × Dolby",
  "url":"https://counterpointresearch.com/default.htm/insights/Survey-7-in-10-Car-Owners-in-China-Consider-Their-Vehicles-as-Second-Living-Room-for-Entertainment-Relaxation-Connectivity","status":"verified"},
 {"id":"CH03","slide":5,"title":"중국 소비자가 원하는 콕핏 감각","type":"pie","unit":"%",
  "data":{"상호작용":59.0,"시각":20.3,"촉각":12.4},
  "derived":{"기타(청각·후각 등) = 100−합계":round(100-59.0-20.3-12.4,1)},
  "basis":"2025.06 발표, 표본 미공개. 청각 6.1·후각 2.1은 원문에 없어 제외","source":"汽车之家·车百智库 「2025 中国汽车消费洞察」",
  "url":"https://www.autohome.com.cn/news/202506/1306966.html","status":"verified"},
 {"id":"CH04","slide":8,"title":"스마트 콕핏 솔루션 시장: 중국 vs 글로벌","type":"bar+line","unit":"십억 위안",
  "categories":years,"series":{"중국":cn,"글로벌":gl},
  "derived":{"중국 비중(%) = 중국/글로벌":[round(a/b*100,1) for a,b in zip(cn,gl)],
             "CAGR 중국 2025→30E":round(((405.0/153.7)**(1/5)-1)*100,1),
             "CAGR 글로벌 2025→30E":round(((935.0/370.5)**(1/5)-1)*100,1),
             "중국 2030E/2025 배수":round(405.0/153.7,2)},
  "basis":"매출 기준, 솔루션 = 콕핏 도메인 컨트롤러+디스플레이+인터랙션+기타 HW/SW, 2026E 이후 전망. 신청서 초안(변경 가능)","source":FS,"url":FS_URL,"status":"verified"},
 {"id":"CH05","slide":8,"title":"지능형 차량 침투율(콕핏+ADAS 탑재차)","type":"bar","unit":"%",
  "categories":["2025","2030E"],"series":{"중국":[62.1,92.7],"글로벌":[48.5,86.3]},
  "basis":"콕핏 단독이 아니라 '콕핏+ADAS 이상' 탑재 차량 비율. '콕핏 침투율'로 쓰지 말 것","source":FS+" p.74",
  "url":FS_URL,"status":"verified"},
 {"id":"CH06","slide":10,"title":"중국 신차 스마트 콕핏 탑재율 2025","type":"kpi","unit":"%",
  "data":{"스마트 콕핏 기본 탑재(대화면+음성)":76.62,"AI 콕핏(NPU 30TOPS 초과)":12},
  "basis":"중국 승용차 출고 기본 탑재(수출입 제외)","source":"高工智能汽车研究院(GGAI), QQ News 2026.02.05",
  "url":"https://news.qq.com/rain/a/20260205A03WIO00","status":"secondary"},
 {"id":"CH07","slide":11,"title":"중국 신에너지차 소매 침투율","type":"bar","unit":"%",
  "categories":["2023","2024","2025"],"series":{"NEV 비중":[35.7,47.6,53.9]},
  "basis":"CPCA 소매 기준(2025: NEV 1,280.9만 / 전체 2,374.4만). 2026.10 단월 67.5%는 월간이라 같은 축에 넣지 않음",
  "source":"CPCA(乘联会), Sina 재게재(2023: 2024.01.09 / 2025: 2026.01.11)","url":"https://finance.sina.cn/stock/jdts/2026-01-11/detail-inhfwypt4021253.d.html","url_2023":"https://auto.sina.cn/zz/hy/2024-01-09/detail-inaaxnpx7467780.d.html","status":"secondary"},
 {"id":"CH08","slide":12,"title":"커넥티드 기능에 돈을 더 낼 의향","type":"clustered_bar","unit":"% (어느 정도+매우)",
  "categories":["인포테인먼트","앱 연결","디지털 키","긴급 지원","차량 상태·정비비 예측"],
  "series":{"중국":[65,66,65,73,69],"한국":[62,50,62,72,60],"미국":[50,46,46,58,48],"독일":[42,31,28,51,38],"일본":[36,22,33,52,32]},
  "basis":"2025.10~11 조사, 표본 중국 859·한국 909·미국 944·독일 1,280·일본 683","source":"Deloitte 2026 Global Automotive Consumer Study p.18",
  "url":DL,"status":"verified"},
 {"id":"CH09","slide":13,"title":"중국 소비자의 콕핏 불만","type":"kpi_tiles","unit":"%",
  "data":{"콕핏 문제 중 '이해·조작이 어려움'":36,"자주 쓰는 기능 전용 버튼 부족을 큰 문제로 봄":25.3,
          "신뢰성·안전 우려로 AI 차량제어 사용 줄임":56.5,"전체 불만 중 불안정·부정확":48},
  "basis":"타일마다 조사·분모 다름: 36% = 2025 TXI(문제 건수 대비), 25.3·56.5% = 2025 지능형 캐빈 조사(사용자 대비), 48% = 2026 TXI(전체 불만 대비). 한 차트로 묶지 말 것",
  "source":"J.D. Power China 2025 TXI / 2025 CICA / 2026 TXI","url":[JDP25,CICA,JDP26],"status":"verified"},
 {"id":"CH10","slide":16,"title":"콕핏 도메인 컨트롤러 SoC 점유율","type":"stacked_bar_100","unit":"% (탑재량)",
  "categories":["2025","2026.1~9"],
  "series":{"Qualcomm":[72.7,70.0],"Huawei":[7.1,7.6],"MediaTek":[1.3,6.3],"AMD":[6.4,5.2],"SiEngine":[5.6,5.4],"SemiDrive":[2.1,1.9]},
  "derived":{"기타 = 100−합계":[round(100-72.7-7.1-1.3-6.4-5.6-2.1,1),round(100-70.0-7.6-6.3-5.2-5.4-1.9,1)],
             "중국 로컬(Huawei+SiEngine+SemiDrive, 자체 합산)":[round(7.1+5.6+2.1,1),round(7.6+5.4+1.9,1)]},
  "basis":"중국 승용차 탑재량. 연간(2025)과 누적(2026.1~9)만 비교, 1~6·1~7월 누적은 겹치므로 시계열로 그리지 않음. 2024 값은 원문 없음→제외",
  "source":"Gasgoo Auto Research Institute","url":[GG["S25"],GG["S9M"]],"status":"verified"},
 {"id":"CH11","slide":16,"title":"콕핏 도메인 컨트롤러 공급사 점유율 2025","type":"bar","unit":"% (탑재량)",
  "categories":["Desay SV","Bosch","ECARX","Pegatron/Quanta","Huawei","Autolink","Honeycomb","Foryou","Megatronix","Harman"],
  "series":{"2025":[16.1,8.4,7.5,6.5,6.4,5.8,5.7,5.3,4.9,4.6]},
  "basis":"중국 승용차 탑재량","source":"Gasgoo Auto Research Institute","url":GG["S25"],"status":"verified"},
 {"id":"CH12","slide":17,"title":"차량 음성 솔루션 점유율","type":"bar","unit":"% (탑재량)",
  "categories":["iFLYTEK","AISpeech","Cerence","DreamSmart","Baidu"],
  "series":{"2025":[41.9,22.0,12.8,6.0,6.6],"2026.1~9":[42.8,25.4,10.0,8.4,3.8]},
  "basis":"중국 승용차 탑재량. Cerence(미국)만 외국계","source":"Gasgoo Auto Research Institute","url":[GG["S25"],GG["S9M"]],"status":"verified"},
 {"id":"CH13","slide":19,"title":"글로벌 차량용 디스플레이 출하 중 중국 패널사 비중","type":"line","unit":"%",
  "categories":["2019","2025","1H26E","2H26E"],"series":{"중국 패널사":[28.1,56.6,59.0,65.2]},
  "basis":"출하량 기준, 2026은 전망","source":"Omdia(2026.09)",
  "url":"https://omdia.tech.informa.com/pr/2026/sep/china-based-panel-makers-to-capture-65percent-of-automotive-display-shipments-in-2h26","status":"verified"},
 {"id":"CH14","slide":19,"title":"한국 전장 기업 2025 매출","type":"table","unit":"조 원",
  "rows":[["LG전자 VS사업본부",11.1357,"차량용 솔루션 사업부"],["삼성전자 하만",15.7833,"하만 부문 전체(소비자 오디오 포함)"],["현대모비스",61.1181,"연결 전체"]],
  "basis":"사업 범위가 달라 순위·비교 차트로 쓰지 않음(표만)","source":"LG전자 실적발표, SmartToday(하만), 한국경제(모비스)",
  "url":["https://www.lg.com/tw/about-lg/press-and-media/lg-2025-q4-financial-report/","https://www.smarttoday.co.kr/ko-kr/articles/106805","https://www.hankyung.com/article/202601287470i"],"status":"verified/secondary"},
 {"id":"CH15","slide":"A3","title":"중국 콕핏 관련 기업 2025 매출","type":"table","unit":"원문 통화",
  "rows":[["Desay SV","325.57억 위안(콕핏 205.85억)","전사"],["Huawei 지능형 자동차 솔루션","450.18억 위안(+72.1%)","사업부"],["ECARX","8.479억 달러(+10%)","전사"]],
  "source":"각 사 연차보고서·IR","url":["https://disc.static.szse.cn/disc/disk03/finalpage/2026-03-06/71f46a45-d981-420e-b12d-3ece08a37047.PDF","https://www.huawei.com/cn/news/2026/3/annual-report-2025","https://ir.ecarxgroup.com/news-releases/news-release-details/ecarx-announces-fourth-quarter-2025-unaudited-financial-results"],"status":"verified"},
 {"id":"CH16","slide":24,"title":"데이터 공유 우려: 한국이 중국보다 높다","type":"clustered_bar","unit":"% (우려)",
  "categories":["기기 연동 데이터","실내 카메라","위치 정보"],"series":{"중국":[44,41,39],"한국":[58,49,51]},
  "basis":"Deloitte 2026 GACS Q53, 표본 위와 같음","source":"Deloitte 2026 Global Automotive Consumer Study p.19","url":DL,"status":"verified"},
]

events = [
 {"date":"2025.01.14","event":"미국 BIS 커넥티드카 규정 확정: 중국 SW MY2027, HW MY2030부터 금지","url":"https://www.bis.gov/connected-vehicles","status":"verified"},
 {"date":"2025.02.25","event":"중국 공업정보화부·시장감독총국 OTA 통지(工信部联通装〔2025〕45号)","url":"https://www.ncsti.gov.cn/zcfg/zcwj/202503/t20250303_197224.html","status":"verified"},
 {"date":"2025.12.15","event":"중국 첫 L3 조건부 자율주행 진입 허가(창안 Deepal SL03, 베이징자동차 Arcfox Alpha S, 지정 도로)","url":"https://technode.com/2025/12/15/china-grants-market-access-to-its-first-batch-of-l3-autonomous-driving-vehicles/","status":"verified"},
 {"date":"2026.02","event":"GB 4094 개정 초안: 주요 기능 물리 조작 의무, 2027.07.01 시행 제안","url":"https://m.gmw.cn/2026-02/15/content_1304345405.htm","status":"secondary"},
 {"date":"초안","event":"GB 7258 개정 초안: 시속 10km 초과 시 운전석 쪽 화면 영상·게임 금지","url":"https://tech.ifeng.com/c/8oG836Jbnio","status":"secondary"},
 {"date":"2026.08.27","event":"화웨이 훙멍(HarmonySpace) 콕핏 누적 200만 대","url":"https://c.m.163.com/news/a/L6AI376V0530WJIN.html","status":"secondary"},
 {"date":"2025.03.28","event":"현대차그룹 Pleos 발표, Pleos Connect 2030년 2,000만 대 적용 목표","url":"https://www.hyundai.com/worldwide/en/newsroom/detail/hyundai-motor-group-launches-%E2%80%98pleos%E2%80%99-software-brand%2C-unveiling-new-sdv-technologies-and-collaborations-0000000921","status":"verified"},
]

singles = [
 {"id":"S01","item":"한국 승용차 내수 판매 2025","value":"1,680,110대","url":"https://www.motir.go.kr/kor/article/ATCL3f49a5a8c/171439/view","status":"verified"},
 {"id":"S02","item":"한국 브랜드(현대+기아) 중국 승용차 소매 점유율 2026.9","value":"0.6%","url":"https://wap.stockstar.com/detail/IG2026110300046385","status":"secondary","note":"현대 약 4천 대(-47%), 기아 약 5천 대(-31%)"},
 {"id":"S03","item":"중국 브랜드 승용차 점유율 2026.1~8 (CAAM)","value":"73.4%","url":"https://www.sohu.com/a/1074288726_430289","status":"secondary","note":"팀 노트의 2020~2025 시계열은 CAAM·CPCA가 섞여 차트 금지"},
 {"id":"S04","item":"Qualcomm 차량 매출 FQ3'26","value":"15.88억 달러(+61%)","url":"https://sec.gov/Archives/edgar/data/804328/000080432826000085/qcom062826erex991.htm","status":"verified"},
 {"id":"S05","item":"J.D. Power 2026 중국 TXI 대중 NEV 1위 ZEEKR","value":"794점","url":JDP26,"status":"verified"},
 {"id":"S06","item":"한국 신규 등록 중 전기차 2025(전 차종)","value":"13.1%","url":"https://www.fnnews.com/news/202601201405544489","status":"secondary"},
 {"id":"S07","item":"Desay SV 2026 상반기 콕핏 매출 / 해외 매출 증가율","value":"+3.1% / +55.7%","url":"https://pdf.dfcfw.com/pdf/H3_AP202608141827998079_1.pdf","status":"secondary"},
 {"id":"S08","item":"IMD Future Readiness Indicator 2026 자동차 산업 순위","value":"기아 4위 · 현대차 5위 (1위 Tesla, 2위 BYD)","url":"https://www.imd.org/future-readiness-indicator/home/automotive-2026","status":"verified","note":"대형 상장 완성차 미래준비도, 카포테인먼트 전용 순위 아님. 2025 '현대 39.2점·12위'는 미확인이라 쓰지 않음"},
 {"id":"S09","item":"LG전자 차량용 텔레매틱스 글로벌 점유율 2025","value":"23%(1위)","url":"https://www.lg.com/global/newsroom/news/vehicle-solutions/lg-electronics-unveils-next-generation-smart-telematics-solution-at-mwc-barcelona-2026/","status":"secondary","note":"TechInsights 추정, LG전자 보도자료 인용"},
]

excluded = [
 ["중국 스마트 콕핏 686억→3,586억 위안 시계열(팀 구글 문서)","출처 불명(시장조사 카탈로그 재인용), 원문 못 찾음"],
 ["IMARC 글로벌 인포테인먼트 211억→412억 달러(중간 기획안 2쪽)","구판, 현재 판은 2025 226억→2034 415억. 정의도 F&S와 달라 같은 장에 못 씀"],
 ["MarketsandMarkets 중국 디지털 콕핏 418억 달러, CAGR 9.4%(중간 기획안 2쪽)","자체 글로벌 합계보다 큼, 양끝값으로 계산한 CAGR 13.4%로 불일치"],
 ["중국 신차 스마트 콕핏 70%+ (2025.4, 중간 기획안)","기관 불명 → GGAI 76.62%(2025)로 교체"],
 ["CIC 1,290억→2,995억 위안","정의 다름(승용차만). 부록 A1 대조표에만"],
 ["IDC 콕핏 침투율 86.8%(2022)","정의 다름, GGAI와 섞지 않음"],
 ["Qualcomm SoC 점유율 2024년 70.0%, MediaTek 0.4·AMD 9.7·로컬 10.4(2024)","2024 연간 원문 없음, 2026.1~9 값과 혼동 의심"],
 ["로컬 SoC 합산 15.4%(1H26)·15.6%(1~7월)","재현 불가"],
 ["Cerence 음성 16.9%","어느 기간에도 없음"],
 ["DMS 24.6%·OMS 6.2%","원문 못 찾음"],
 ["AR-HUD 탑재율 6.5%(+76.1%)","검색 요약만 있고 원문 미확인(76.1%는 증가율)"],
 ["汽车之家 청각 6.1%·후각 2.1%","원문 기사에 없음"],
 ["현대·기아 중국 점유율 0.83%(2025)","출처 없음, 판매대수로 계산하면 약 1.95%로 불일치"],
 ["중국 브랜드 점유율 2020~2025 시계열","2024·2025가 CPCA 소매 기준으로 섞임"],
 ["IMD 2025 현대 39.2점·12위","원문 미확인. 2026판 원문(기아 4위·현대 5위)만 S08로 사용"],
 ["McKinsey 커넥티비티 위해 브랜드 교체 의향 독일 39%·미국 38%","미확인(중국 55%만 확인)"],
 ["한국 카포테인먼트 시장 18억~22억 달러(팀 구글 문서)","근거 없는 추정, 신뢰할 공개 수치 없음"],
 ["중국 스마트 콕핏 탑재율 82%(2026), 59%(2022)(팀 구글 문서)","출처 등급 낮음"],
 ["테슬라 FSD 구독 148만 명 등(팀 구글 문서)","Reddit 등 2차 요약 출처"],
 ["LG AVN 12.2%, 삼성D 차량 OLED 70%+","원문 미확인(텔레매틱스 23%만 S09로 재인용 사용)"],
 ["통근 출근 36.5분·퇴근 37.4분","통계청 원문에 없음(합계 73.9분만 있음), 언론 재인용값"],
]

reg = {"meta":{"built":"2026-11-28","rule":"슬라이드·데모의 모든 숫자는 이 파일에서만 가져온다. status=secondary는 출처 각주에 '재인용' 표기, derived는 '자체 계산' 표기."},
       "charts":charts,"events":events,"singles":singles,"excluded":[{"item":a,"reason":b} for a,b in excluded]}
os.makedirs(f"{ROOT}/data",exist_ok=True)
json.dump(reg,open(f"{ROOT}/data/data_register.json","w"),ensure_ascii=False,indent=1)

# Excel: one sheet per chart (editable data for native PPT charts) + index + excluded
wb=Workbook(); ws=wb.active; ws.title="INDEX"
H=Font(bold=True,color="FFFFFF"); FILL=PatternFill("solid",fgColor="900000")
def head(ws,row):
    ws.append(row)
    for c in ws[ws.max_row]: c.font=H; c.fill=FILL
head(ws,["차트ID","쪽","제목","형태","단위","기준·정의","출처","상태","URL"])
for c in charts:
    url=c["url"] if isinstance(c["url"],str) else " | ".join(c["url"])
    ws.append([c["id"],str(c["slide"]),c["title"],c["type"],c["unit"],c.get("basis",""),c["source"],c["status"],url])
    s=wb.create_sheet(c["id"])
    s.append([c["title"]]); s["A1"].font=Font(bold=True)
    s.append([f"단위: {c['unit']}  |  출처: {c['source']}  |  상태: {c['status']}"])
    s.append([c.get("basis","")]); s.append([])
    if "series" in c:
        head(s,["항목"]+list(c["categories"]))
        for k,v in c["series"].items(): s.append([k]+v)
    elif "data" in c:
        head(s,["항목","값"])
        for k,v in c["data"].items(): s.append([k,v])
    elif "rows" in c:
        head(s,["기업","값","범위"])
        for r in c["rows"]: s.append(r)
    if "derived" in c:
        s.append([]); s.append(["자체 계산"])
        for k,v in c["derived"].items(): s.append([k]+(v if isinstance(v,list) else [v]))
    s.column_dimensions["A"].width=34
ev=wb.create_sheet("EVENTS"); head(ev,["날짜","사건","상태","URL"])
for e in events: ev.append([e["date"],e["event"],e["status"],e["url"]])
sg=wb.create_sheet("SINGLES"); head(sg,["ID","항목","값","상태","비고","URL"])
for x in singles: sg.append([x["id"],x["item"],x["value"],x["status"],x.get("note",""),x["url"]])
ex=wb.create_sheet("EXCLUDED"); head(ex,["쓰지 않는 수치","이유"])
for a,b in excluded: ex.append([a,b])
for w in (ws,ev,sg,ex):
    w.column_dimensions["A"].width=14; w.column_dimensions["B"].width=40; w.column_dimensions["C"].width=40
ex.column_dimensions["A"].width=60; ex.column_dimensions["B"].width=70
wb.properties.creator=""; wb.properties.lastModifiedBy=""; wb.properties.title=""; wb.properties.description=""
wb.save(f"{ROOT}/data/data_register.xlsx")

# sanity checks: shares ≤ 100, series lengths match categories
bad=[]
for c in charts:
    if "series" in c:
        for k,v in c["series"].items():
            if len(v)!=len(c["categories"]): bad.append((c["id"],k,"len"))
        if c["type"]=="stacked_bar_100":
            for i in range(len(c["categories"])):
                if sum(v[i] for v in c["series"].values())>100: bad.append((c["id"],i,">100"))
print("charts",len(charts),"events",len(events),"excluded",len(excluded),"problems",bad)
print("CH04 derived",charts[3]["derived"]); print("CH10 derived",charts[9]["derived"])
