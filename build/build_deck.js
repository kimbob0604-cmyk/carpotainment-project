// 카포테인먼트 최종 발표 덱: KUVIC색 피칭덱 양식(helper/deck.js) 기반, 본문 33장 + 장표 리스트 + 부록 6장
// 모든 숫자는 ../data/data_register.json, 시연 모드는 ../data/demo_modes.json 에서만 읽는다.
// 사용: node build_deck.js ../카포테인먼트_최종발표.pptx && python3 helper/postfix.py ../카포테인먼트_최종발표.pptx
const P = require("pptxgenjs");
const R = require("../data/data_register.json");
const M = require("../data/demo_modes.json");
const CS = require("../data/cases.json");      // 사이트 사례 파일과 같은 근거(scripts/export_cases.js)
const SCRIPT = require("../data/script.json");  // 팀 대본(발표대본.docx)에서 옮긴 쪽별 노트
const DEMO_URL = "https://kimbob0604-cmyk.github.io/carpotainment-benchmark/service/";
const SITE_URL = "https://kimbob0604-cmyk.github.io/carpotainment-benchmark/"; // 현업 사례 벤치마크 사이트(GitHub Pages)
const HOME_URL = "https://kimbob0604-cmyk.github.io/carpotainment-project/"; // 시연 첫 화면(시연 2개 + PPT·대본 내려받기)
const out = process.argv[2] || "../카포테인먼트_최종발표.pptx";
// 발표장용(공개하지 않음): DECK_LOCAL=1 이면 현대차 캐릭터 테마 실제 화면(보도 사진) 숨김 장표를 맨 뒤에 추가
const LOCAL = process.env.DECK_LOCAL === "1", LOCAL_SLIDE = 42, PRESS = (f) => require("path").join(__dirname, "../site/assets_local", f);

const pres = new P(); pres.layout = "LAYOUT_WIDE"; pres.author = ""; pres.company = ""; pres.title = ""; pres.subject = "";
const SEC = { Intro: 2, Market: 7, Players: 14, Cases: 21, "Our Service": 29, Appendix: 36 };
const HOME = 35, A1 = 36;
const H = require("./helper/deck.js")(pres, {
  logoText: "CAR:POTAINMENT", logoSize: 13,
  sections: ["Intro", "Market", "Players", "Cases", "Our Service", "Appendix"],
  navX: [234, 291, 357, 425, 482, 566],
  sectionSlides: SEC, homeSlide: HOME,
});
const { C, F, p, A } = H;

// ── 하단 출처: "출처: 기관, 매체, Research Team" 형식으로 간결하게 ──
// Research Team = 노션·조원 조사·11/22 답사·회의·자체 계산. 세부 근거(쪽수·날짜·재인용 여부)는 data_register.json과 발표자 노트에 둔다.
const RT = "Research Team";
const SRC = {
  2: `국가데이터처, ${RT}`, 3: `국가데이터처, ${RT}`, 4: "Counterpoint Research, Dolby", 5: `汽车之家, ${RT}`,
  8: `Frost & Sullivan, ${RT}`, 9: `Frost & Sullivan, ${RT}`, 10: `GGAI, ${RT}`, 11: "CPCA", 12: "Deloitte", 13: "Deloitte, J.D. Power",
  15: `Gasgoo, ${RT}`, 16: `Gasgoo, ${RT}`, 17: `Gasgoo, 163.com, 현대차그룹, ${RT}`, 18: `Gasgoo, 163.com, 현대차그룹, ${RT}`,
  19: "Omdia, LG전자, 한국경제신문, SmartToday, Stockstar", 20: "미국 BIS, 중국 공업정보화부, TechNode, 광명망, 펑황망",
  22: `각 사 매뉴얼·보도자료, ${RT}`, 23: `각 사 매뉴얼·보도자료, 언론 보도, ${RT}`, 24: RT, 25: RT, 26: RT,
  27: `J.D. Power, Deloitte, ${RT}`, 28: `J.D. Power, Deloitte, ${RT}`, 30: RT, 31: RT, 32: RT,
  36: `Frost & Sullivan, CIC, IMARC, MarketsandMarkets, ${RT}`, 37: `Gasgoo, Omdia, CPCA, CAAM, ${RT}`, 38: "LG전자, 한국경제신문, SmartToday, 각 사 IR",
  39: `미국 BIS, 중국 공업정보화부, ${RT}`, 40: `현대차그룹, LG전자, IMD, Stockstar, Gasgoo, ${RT}`, 41: RT, 42: "현대자동차그룹 뉴스룸",
};
{ const content0 = H.content;
  H.content = (s, o) => { if (o.source) { if (!(o.n in SRC)) throw new Error(`${o.n}쪽 출처 미지정: ${o.source}`); s.addNotes(`원출처: ${o.source}`); o = { ...o, source: SRC[o.n] }; } return content0(s, o); }; }

// ── 데이터 접근 ─────────────────────────────
const ch = (id) => { const c = R.charts.find((x) => x.id === id); if (!c) throw new Error("no chart " + id); return c; };
const sg = (id) => { const c = R.singles.find((x) => x.id === id); if (!c) throw new Error("no single " + id); return c; };
const ev = (key) => { const e = R.events.find((x) => x.event.includes(key)); if (!e) throw new Error("no event " + key); return e; };
const f1 = (v) => Number(v).toFixed(1);
const re2 = (c) => c.status === "secondary" ? " (재인용)" : "";
const krw = (v) => { const jo = Math.floor(v), eok = Math.round((v - jo) * 10000); return `${jo}조 ${eok.toLocaleString("en-US")}억 원`; };

const CH01 = ch("CH01"), CH02 = ch("CH02"), CH03 = ch("CH03"), CH04 = ch("CH04"), CH05 = ch("CH05"), CH06 = ch("CH06"),
  CH07 = ch("CH07"), CH08 = ch("CH08"), CH09 = ch("CH09"), CH10 = ch("CH10"), CH11 = ch("CH11"), CH12 = ch("CH12"),
  CH13 = ch("CH13"), CH14 = ch("CH14"), CH15 = ch("CH15"), CH16 = ch("CH16");
const share = CH04.derived["중국 비중(%) = 중국/글로벌"];
const cagrCN = CH04.derived["CAGR 중국 2025→30E"], mult = CH04.derived["중국 2030E/2025 배수"];
const voice2026 = CH12.series["2026.1~9"], voiceCats = CH12.categories;
const voiceLocal = +(voiceCats.reduce((a, c, i) => a + (c === "Cerence" ? 0 : voice2026[i]), 0)).toFixed(1); // 자체 합산
const ccu = CH11.categories, FOREIGN = ["Bosch", "Pegatron/Quanta", "Harman"];
const localCount = ccu.filter((c) => !FOREIGN.includes(c)).length;

// ── 공통 조각 ─────────────────────────────
let N = 0;
const ALL = [];
const slide = () => { const s = pres.addSlide(); s._n = ++N; s._memo = []; const raw = s.addNotes.bind(s); s._raw = raw; s.addNotes = (t) => { s._memo.push(t); return s; }; ALL.push(s); return s; };
const logo = (s, k, x, y, w = 22) => s.addImage({ path: A(`logos/${k}.png`), x: p(x), y: p(y), w: p(w), h: p(w) });
const ST = { v: "원문", s: "보도", o: "관찰" }, STC = { v: "2F6B45", s: "8A6A1F", o: "2F5A8A" };
function summary(s, x, y, w, text, { h = 30, size = 12.5 } = {}) {
  s.addText(text, { x: p(x), y: p(y), w: p(w), h: p(h), fill: { color: C.band }, line: { color: C.rule, width: 1.25, dashType: "dash" },
    align: "center", valign: "middle", fontFace: F.b, fontSize: size, bold: true, color: "000000", margin: 0 });
}
function kpi(s, x, y, w, h, big, label, { color = C.main, size = 54, sub = "", bg = "FFFFFF", line = true } = {}) {
  s.addShape(pres.shapes.RECTANGLE, { x: p(x), y: p(y), w: p(w), h: p(h), fill: { color: bg }, line: line ? { color: "D9D9D9", width: 0.75 } : { type: "none" } });
  s.addText(big, { x: p(x), y: p(y + 8), w: p(w), h: p(h * 0.55), align: "center", valign: "middle", fontFace: F.xb, fontSize: size, bold: true, color, margin: 0 });
  s.addText(label, { x: p(x + 10), y: p(y + h * 0.58), w: p(w - 20), h: p(h * 0.24), align: "center", valign: "middle", fontFace: F.b, fontSize: 13, bold: true, color: C.ink, margin: 0 });
  if (sub) s.addText(sub, { x: p(x + 10), y: p(y + h * 0.8), w: p(w - 20), h: p(h * 0.17), align: "center", valign: "top", fontFace: F.r, fontSize: 9.5, color: C.unit, margin: 0 });
}
function box(s, x, y, w, h, title, body, { fill = C.tint, tcolor = C.main, size = 11 } = {}) {
  s.addShape(pres.shapes.RECTANGLE, { x: p(x), y: p(y), w: p(w), h: p(h), fill: { color: fill }, line: { type: "none" } });
  s.addText(title, { x: p(x + 12), y: p(y + 6), w: p(w - 24), h: p(22), fontFace: F.b, fontSize: 13, bold: true, color: tcolor, margin: 0, valign: "middle" });
  if (body) s.addText(body, { x: p(x + 12), y: p(y + 28), w: p(w - 24), h: p(h - 32), fontFace: F.r, fontSize: size, color: C.ink, margin: 0, valign: "top", lineSpacingMultiple: 1.1 });
}
function note(s, text, x = 32.4, y = 472, w = 897, color = C.unit) {
  s.addText(text, { x: p(x), y: p(y), w: p(w), h: p(16), fontFace: F.r, fontSize: 9.5, color, margin: 0, valign: "middle" });
}
function lightNote(s, text) { // 오버레이 위 작은 각주
  s.addText(text, { x: p(60), y: p(470), w: p(840), h: p(18), align: "center", fontFace: F.r, fontSize: 11, color: "D9D9D9", margin: 0 });
}
const chartBase = { ...H.chartBase };
const colL = { x: 32.4, r: 468 }, colR = { x: 491.8, r: 930 }, colF = { x: 32.4, r: 930 };

// ═════════ 1. 표지 ═════════
{
  const s = slide(); s.background = { color: C.coverBg };
  s.addImage({ path: A("cover_top.png"), x: 0, y: 0, w: p(820), h: p(66) });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: p(506), w: 13.333, h: p(34), fill: { color: C.main, transparency: 50 }, line: { type: "none" } });
  s.addText("CAR:POTAINMENT", { x: p(60), y: p(150), w: p(700), h: p(120), fontFace: F.xb, fontSize: 60, bold: true, italic: true, color: "FFFFFF", margin: 0, valign: "middle" });
  s.addText("자동차는 '머무는 공간'이 될 수 있는가", { x: p(32), y: p(318), w: p(700), h: p(57), fontFace: F.xb, fontSize: 38, bold: true, color: "FFFFFF", margin: 0, valign: "middle" });
  s.addText("중국 카포테인먼트 시장 분석과 공간 모드 서비스 제안", { x: p(32), y: p(384), w: p(640), h: p(33), fontFace: F.b, fontSize: 22, bold: true, color: C.hi, margin: 0, valign: "middle" });
  s.addText("중국뉴미디어문화II", { x: p(700), y: p(330), w: p(236), h: p(20), align: "right", fontFace: F.b, fontSize: 14, bold: true, color: "FFFFFF", margin: 0 });
  [["김범준", "Part 1"], ["황세아", "Part 2"], ["이은해", "Part 3"], ["김은수", "Part 4"]].forEach(([nm, part], i) => {
    s.addText(nm, { x: p(800), y: p(360 + i * 24), w: p(60), h: p(18), fontFace: F.b, fontSize: 13, bold: true, color: "FFFFFF", margin: 0 });
    s.addText(part, { x: p(866), y: p(361 + i * 24), w: p(70), h: p(16), fontFace: F.r, fontSize: 10.5, color: "D9D9D9", margin: 0, align: "right" });
  });
  s.addNotes("표지. 한 줄 질문: 자동차는 이동수단을 넘어 '머무는 공간'이 될 수 있는가.");
}

// ═════════ 2·3. 통근 74분 ═════════
const total = CH01.data["합계"], dist = CH01.data["평균 통근 거리(km)"], yearH = CH01.derived["연간 환산(근무일 250일 가정, 자체 계산)"];
function s02(s) {
  H.content(s, { section: "Intro", title: `통근자는 하루 ${Math.round(total)}분을 길 위에서 보낸다`, icon: "icon_net.png", n: s._n,
    source: `${CH01.source}, 연간 환산은 자체 계산` });
  H.sub(s, colL, "하루 평균 통근 시간 (출근+퇴근)", "(단위 : 분)");
  H.sub(s, colR, "1년으로 환산하면", "(자체 계산)");
  kpi(s, 52, 176, 396, 250, `${f1(total)}분`, "하루 왕복 통근 시간", { size: 72, sub: `평균 통근 거리 ${f1(dist)}km` });
  kpi(s, 511, 176, 400, 250, `약 ${yearH}시간`, "1년 동안 길 위에서 보내는 시간", { size: 64, color: C.rose, sub: `${f1(total)}분 × 근무일 250일(가정) ÷ 60` });
  summary(s, 52, 440, 859, "2024년 6월 휴대전화 이동정보(약 1,220만 명) 기준 · 모든 교통수단 포함(자동차만의 수치가 아님)", { size: 11.5 });
}
{ const s = slide(); s02(s); s.addNotes("통계청(현 국가데이터처) 원문은 출퇴근 합계 73.9분만 공개. 출근·퇴근 분리값은 원문에 없어 쓰지 않음."); }
{ const s = slide(); s02(s); H.overlay(s);
  H.message(s, [["하루 74분,\n이 시간을 "], ["차 안에서", "hi"], [" 어떻게 쓰게 할까"]], { x: 130, y: 190, w: 700, h: 130, size: 36 });
  s.addNotes("질문으로 전환: 자동차 안의 시간을 어떻게 쓸 것인가."); }

// ═════════ 4. 의미 변화 ═════════
{
  const s = slide();
  H.content(s, { section: "Intro", title: "차의 의미가 바뀐다: 이동수단 → 연결된 차 → 머무는 공간", icon: "icon_net.png", n: s._n,
    source: `${CH02.source} (${CH02.basis})` });
  H.sub(s, colL, "자동차의 의미 변화");
  H.sub(s, colR, "중국 차주 인식", "(단위 : %)");
  [["이동수단", "엔진·주행 성능이 곧 가치. 차 안은 운전하는 자리", C.blush, C.ink],
   ["연결된 차", "내비게이션·음악·앱·OTA. 화면이 차의 얼굴이 됨", C.rose, "FFFFFF"],
   ["머무는 공간", "휴식·오락·업무. 시트·조명·음향까지 공간 전체를 설계", C.main, "FFFFFF"]].forEach(([t, b, bg, fg], i) => {
    const y = 172 + i * 100;
    s.addShape(pres.shapes.RECTANGLE, { x: p(40), y: p(y), w: p(420), h: p(80), fill: { color: bg }, line: { type: "none" } });
    s.addText(t, { x: p(54), y: p(y), w: p(130), h: p(80), fontFace: F.xb, fontSize: 18, bold: true, color: fg, valign: "middle", margin: 0 });
    s.addText(b, { x: p(184), y: p(y), w: p(266), h: p(80), fontFace: F.r, fontSize: 12, color: fg, valign: "middle", margin: 0 });
    if (i < 2) s.addText("▼", { x: p(230), y: p(y + 80), w: p(40), h: p(20), align: "center", fontFace: F.b, fontSize: 12, color: C.main, margin: 0 });
  });
  const keys = Object.keys(CH02.data);
  kpi(s, 506, 172, 200, 190, `${CH02.data[keys[0]]}%`, "차를 '제2의 거실'로 인식", { size: 54 });
  kpi(s, 718, 172, 200, 190, `${CH02.data[keys[1]]}%`, "구매 시 인포테인먼트\n매우 중요", { size: 54, color: C.rose });
  summary(s, 506, 380, 412, "중국 차주 10명 중 7명: 차는 '두 번째 거실'", { size: 13 });
  note(s, "도시 표본(5개 도시), 음향 기업 Dolby 공동 조사라는 점은 감안", 506, 418, 412);
  s.addNotes("교수님 피드백: 자동차라는 공간이 어떤 의미를 갖는지 청중이 생각하게 하기.");
}

// ═════════ 5. 우리 조의 정의 ═════════
{
  const s = slide();
  const etc = CH03.derived["기타(청각·후각 등) = 100−합계"];
  H.content(s, { section: "Intro", title: "우리 조의 정의: 정보·오락·휴식을 만드는 디지털 서비스 + 실내 하드웨어", icon: null, n: s._n,
    source: `${CH03.source}, 기타는 자체 계산(100−합계)` });
  H.sub(s, colL, "카포테인먼트 = 종합적 공간 설계");
  H.sub(s, colR, "중국 소비자가 원하는 콕핏 감각", "(단위 : %)");
  [["소프트웨어", "OS · 앱 · 음성 AI · 콘텐츠", C.main], ["하드웨어", "화면 · 스피커 · 칩 · 제어기", C.rose], ["공간", "시트 · 조명 · 유리 · 공조", C.tan]].forEach(([t, b, bg], i) => {
    const x = 40 + i * 142;
    s.addShape(pres.shapes.RECTANGLE, { x: p(x), y: p(176), w: p(134), h: p(150), fill: { color: bg }, line: { type: "none" } });
    s.addText(t, { x: p(x), y: p(190), w: p(134), h: p(30), align: "center", fontFace: F.xb, fontSize: 17, bold: true, color: "FFFFFF", margin: 0 });
    s.addText(b.split(" · ").join("\n"), { x: p(x + 8), y: p(226), w: p(118), h: p(92), align: "center", valign: "middle", fontFace: F.r, fontSize: 12, color: "FFFFFF", margin: 0 });
  });
  s.addShape(pres.shapes.LINE, { x: p(107), y: p(326), w: 0, h: p(26), line: { color: C.unit, width: 1 } }); s.addShape(pres.shapes.LINE, { x: p(249), y: p(326), w: 0, h: p(26), line: { color: C.unit, width: 1 } }); s.addShape(pres.shapes.LINE, { x: p(391), y: p(326), w: 0, h: p(26), line: { color: C.unit, width: 1 } });
  s.addText("탑승자의 정보 · 오락 · 휴식 경험", { shape: pres.shapes.RECTANGLE, x: p(40), y: p(352), w: p(418), h: p(44), fill: { color: C.ink }, line: { type: "none" },
    align: "center", fontFace: F.b, fontSize: 15, bold: true, color: "FFFFFF", margin: 0 });
  note(s, "11/22 회의 결정: 소프트웨어뿐 아니라 차량 내부 공간 전체를 포함", 40, 404, 418);
  const labs = [...Object.keys(CH03.data), "기타"], vals = [...Object.values(CH03.data), etc];
  s.addChart(pres.charts.DOUGHNUT, [{ name: "감각", labels: labs, values: vals }], { x: p(500), y: p(168), w: p(260), h: p(260), holeSize: 55,
    chartColors: [C.main, C.rose, C.blush, C.mist], showLegend: false, showValue: true, showPercent: false, dataLabelFormatCode: "0.0",
    dataLabelColor: "FFFFFF", dataLabelFontSize: 11, dataLabelFontFace: F.b });
  labs.forEach((l, i) => s.addText([{ text: "■ ", options: { color: [C.main, C.rose, C.blush, C.mist][i] } }, { text: `${l} ${f1(vals[i])}`, options: { color: C.ink } }],
    { x: p(772), y: p(220 + i * 30), w: p(150), h: p(24), fontFace: F.r, fontSize: 12, margin: 0 }));
  summary(s, 506, 438, 412, "가장 원하는 것은 '화면'보다 '상호작용'", { size: 13 });
  s.addNotes("정의를 먼저 고정. 오른쪽: 중국 소비자는 상호작용(59.0%)을 가장 원함. 청각·후각 세부값은 원문에 없어 '기타'로 묶음.");
}

// ═════════ 6. 목차 ═════════
{
  const s = slide(); s.background = { color: "FFFFFF" }; H.header(s, "Intro"); H.titleBar(s, "오늘 볼 4가지", { icon: null }); H.home(s); H.footer(s, s._n);
  [["1", "시장", "얼마나, 왜 커지나", SEC.Market], ["2", "누가 주도하나", "하드웨어 · 소프트웨어 · AI", SEC.Players],
   ["3", "사례와 답사", "양산 사례 8건 · 매장 4곳", SEC.Cases], ["4", "우리 서비스", "공간 모드 라이브 시연", SEC["Our Service"]]].forEach(([n, t, b, tg], i) => {
    const x = 40 + i * 223;
    s.addShape(pres.shapes.RECTANGLE, { x: p(x), y: p(160), w: p(208), h: p(290), fill: { color: i === 0 ? C.main : C.tint }, line: { type: "none" },
      shadow: { type: "outer", color: "000000", opacity: 0.2, blur: 3, offset: 2, angle: 90 } });
    s.addText(n, { x: p(x + 18), y: p(176), w: p(80), h: p(80), fontFace: F.xb, fontSize: 60, bold: true, color: i === 0 ? "FFFFFF" : C.main, margin: 0 });
    s.addText(t, { x: p(x + 18), y: p(300), w: p(180), h: p(36), fontFace: F.xb, fontSize: 22, bold: true, color: i === 0 ? "FFFFFF" : C.ink, margin: 0 });
    s.addText(b, { x: p(x + 18), y: p(340), w: p(180), h: p(50), fontFace: F.r, fontSize: 13, color: i === 0 ? "FFE3E3" : C.ink, margin: 0, valign: "top" });
    H.hot(s, x, 160, 208, 290, tg);
  });
  s.addNotes("흐름: 시장 → 플레이어(교수님 피드백: 세 층) → 답사 → 시연.");
}

// ═════════ 7. Part 1 ═════════
{ const s = slide(); H.divider(s, "Market", "Part 1. 시장\n차 대수보다 차 한 대의 가치가 커진다", { icon: "icon_factory.png" }); H.footer(s, s._n); }

// ═════════ 8·9. 시장 규모 ═════════
function s08(s) {
  H.content(s, { section: "Market", title: `중국 스마트 콕핏 시장, 2030년까지 ${mult.toFixed(1)}배`, icon: "icon_factory.png", n: s._n,
    source: "Frost & Sullivan(Desay SV H주 상장신청서, HKEX 2026.04), 2026E 이후 전망 · 비중·CAGR·배수는 자체 계산", chipLabel: "A1 정의", chipTarget: A1 });
  const L = { x: 32.4, r: 590 }, Rr = { x: 610, r: 930 };
  H.sub(s, L, "스마트 콕핏 솔루션 시장 규모", "(단위 : 십억 위안)");
  H.sub(s, Rr, "지능형 차량 침투율", "(단위 : %)");
  const cats = CH04.categories;
  s.addChart([
    { type: pres.charts.BAR, data: [{ name: "중국", labels: cats, values: CH04.series["중국"] }],
      options: { chartColors: [C.main], barGapWidthPct: 45, showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000", dataLabelFontSize: 8, dataLabelFormatCode: "0.0" } },
    { type: pres.charts.LINE, data: [{ name: "글로벌", labels: cats, values: CH04.series["글로벌"] }],
      options: { chartColors: [C.gray], lineSize: 2, lineDataSymbol: "circle", lineDataSymbolSize: 6, showValue: false } },
  ], { ...chartBase, x: p(32), y: p(166), w: p(556), h: p(262), showLegend: true, legendPos: "t", valAxisHidden: true, valAxisLineShow: false,
    catAxisLabelFontSize: 10, valAxisMaxVal: 1000 });
  s.addText(`중국 CAGR ${f1(cagrCN)}% (2025→30E)`, { x: p(52), y: p(192), w: p(200), h: p(22), fontFace: F.b, fontSize: 11.5, bold: true, color: C.main, margin: 0 });
  summary(s, 52, 436, 520, `중국 비중 ${f1(share[0])}%(2021) → ${f1(share[4])}%(2025) → ${f1(share[9])}%(2030E), 자체 계산`, { size: 11.5 });
  s.addChart(pres.charts.BAR, [
    { name: "중국", labels: CH05.categories, values: CH05.series["중국"] },
    { name: "글로벌", labels: CH05.categories, values: CH05.series["글로벌"] }],
    { ...chartBase, x: p(610), y: p(166), w: p(320), h: p(262), barDir: "col", barGapWidthPct: 60, chartColors: [C.main, C.blush],
      showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000", dataLabelFormatCode: "0.0", valAxisHidden: true, valAxisLineShow: false, valAxisMaxVal: 100, showLegend: true });
  note(s, "콕핏+ADAS 이상 탑재 차량 비율 (콕핏 단독 아님)", 616, 436, 314);
}
{ const s = slide(); s08(s); s.addNotes("F&S 한 기관·한 정의로 중국과 글로벌을 같이 보여 줌. 2026E 이후는 전망. 중간 기획안의 IMARC·MarketsandMarkets 수치는 부록 A1 사유로 제외."); }
{ const s = slide(); s08(s); H.overlay(s);
  H.message(s, [["중국이 세계 콕핏 시장의 "], [`${f1(share[4])}%`, "hi"], [",\n2030년까지 "], [`연 ${f1(cagrCN)}%`, "hi"], ["씩 커진다"]], { x: 30, y: 180, w: 900, h: 140, size: 36 });
  lightNote(s, "2025년 비중·2025→2030E 연평균 성장률·배수, Frost & Sullivan 수치로 자체 계산"); }

// ═════════ 10. 탑재율 ═════════
{
  const s = slide();
  const k = Object.keys(CH06.data), base = CH06.data[k[0]], ai = CH06.data[k[1]];
  H.content(s, { section: "Market", title: `화면+음성은 이미 기본(${f1(base)}%), AI 콕핏은 이제 ${ai}%`, icon: "icon_factory.png", n: s._n,
    source: `${CH06.source} · 2025년 중국 승용차 출고 기본 탑재${re2(CH06)} · 미탑재는 100−값(자체 계산)` });
  H.sub(s, colL, "스마트 콕핏 기본 탑재율 (대화면+음성)", "(단위 : %)");
  H.sub(s, colR, "AI 콕핏 탑재율 (NPU 30TOPS 초과)", "(단위 : %)");
  [[colL, base, C.main], [colR, ai, C.rose]].forEach(([c, v, color]) => {
    const cx = (c.x + c.r) / 2;
    s.addChart(pres.charts.DOUGHNUT, [{ name: "탑재", labels: ["탑재", "미탑재"], values: [v, +(100 - v).toFixed(2)] }],
      { x: p(cx - 130), y: p(170), w: p(260), h: p(260), holeSize: 76, chartColors: [color, "EEEEEE"], showLegend: false, showValue: false, showPercent: false, showLabel: false });
    s.addText(`${Number.isInteger(v) ? v : f1(v)}%`, { x: p(cx - 100), y: p(270), w: p(200), h: p(60), align: "center", valign: "middle", fontFace: F.xb, fontSize: 32, bold: true, color, margin: 0 });
  });
  summary(s, 52, 440, 859, `화면·음성은 기본 사양이 됐고, 다음 경쟁 축은 AI 콕핏 탑재율(현재 ${ai}%)`, { size: 13 });
  s.addNotes("중간 기획안의 '70%+'는 기관 불명이라 GGAI 76.62%로 교체.");
}

// ═════════ 11. 왜 중국이 먼저 ═════════
{
  const s = slide();
  const v = CH07.series["NEV 비중"];
  H.content(s, { section: "Market", title: "왜 중국이 먼저였나: 전기차가 판을 깔았다", icon: "icon_factory.png", n: s._n,
    source: `${CH07.source}, CPCA 소매 기준${re2(CH07)}` });
  H.sub(s, colL, "중국 신에너지차(NEV) 소매 침투율", "(단위 : %)");
  H.sub(s, colR, "전기차가 콕핏을 키우는 이유");
  s.addChart(pres.charts.BAR, [{ name: "NEV 비중", labels: CH07.categories, values: v }],
    { ...chartBase, x: p(40), y: p(170), w: p(420), h: p(262), barDir: "col", barGapWidthPct: 70, chartColors: v.map((_, i) => i === v.length - 1 ? C.main : C.blush),
      showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000", dataLabelFormatCode: "0.0", dataLabelFontSize: 12, valAxisHidden: true, valAxisLineShow: false, valAxisMaxVal: 70, showLegend: false });
  summary(s, 52, 440, 396, `2025년 소매 판매의 절반 이상(${f1(v[v.length - 1])}%)이 신에너지차`, { size: 12 });
  [["① 전자 플랫폼", "큰 배터리와 중앙 집중형 전장 구조 → 큰 화면·OTA를 설계하기 쉬움"],
   ["② 머무는 시간", "충전 대기처럼 차 안에서 기다리는 시간이 생김"],
   ["③ 빅테크의 진입", "화웨이·샤오미 등이 스마트폰처럼 콕핏 경험으로 경쟁"]].forEach(([t, b], i) =>
    box(s, 500, 172 + i * 92, 420, 82, t, b, { fill: i === 0 ? C.tint : C.band }));
  s.addNotes("왜 중국이 먼저인가: 전기차 보급. 이유 세 가지는 조원 조사(황세아) 정리, 정성 설명.");
}

// ═════════ 12·13. 지불 의향 + 불만 ═════════
function s12(s) {
  H.content(s, { section: "Market", title: "돈을 더 낼 의향: 중국 다음이 한국", icon: "icon_factory.png", n: s._n,
    source: `${CH08.source} (${CH08.basis})` });
  H.sub(s, colF, "커넥티드 기능에 추가 지불 의향 ('어느 정도'+'매우')", "(단위 : %)");
  const names = Object.keys(CH08.series);
  s.addChart(pres.charts.BAR, names.map((n) => ({ name: n, labels: CH08.categories, values: CH08.series[n] })),
    { ...chartBase, x: p(32), y: p(166), w: p(898), h: p(268), barDir: "col", barGapWidthPct: 55, chartColors: [C.main, C.rose, C.blush, C.tan, C.mist],
      showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000", dataLabelFormatCode: "0", dataLabelFontSize: 9, valAxisHidden: true, valAxisLineShow: false, valAxisMaxVal: 85, showLegend: true });
  const i0 = CH08.categories.indexOf("인포테인먼트");
  summary(s, 52, 440, 859, `인포테인먼트 지불 의향: 중국 ${CH08.series["중국"][i0]}% · 한국 ${CH08.series["한국"][i0]}%로 비슷 (설문 의향은 실제 구매·구독률과 다름)`, { size: 12 });
}
{ const s = slide(); s12(s); s.addNotes("한국도 중국과 비슷한 수준으로 디지털 기능에 돈을 낼 의향. 단, 설문 의향 ≠ 실제 결제."); }
{
  const s = slide(); s12(s); H.overlay(s, { alpha: 0.8 });
  const k = Object.keys(CH09.data);
  H.message(s, [["그런데 콕핏 문제의 "], [`${CH09.data[k[0]]}%`, "hi"], ["는 '어려워서'"]], { x: 60, y: 70, w: 840, h: 70, size: 34 });
  const tiles = [[k[0], "2025 TXI · 콕핏 문제 건수 대비"], [k[1], "2025 지능형 캐빈 · 사용자 대비"], [k[2], "2025 지능형 캐빈 · 사용자 대비"], [k[3], "2026 TXI · 전체 불만 대비"]];
  tiles.forEach(([key, basis], i) => {
    const x = 52 + i * 218;
    H.card(s, x, 180, 204, 220);
    s.addText(`${CH09.data[key]}%`, { x: p(x), y: p(188), w: p(204), h: p(70), align: "center", fontFace: F.xb, fontSize: 44, bold: true, color: i === 0 ? C.main : C.ink, margin: 0 });
    s.addText(key, { x: p(x + 14), y: p(262), w: p(176), h: p(90), align: "center", valign: "top", fontFace: F.b, fontSize: 13, bold: true, color: C.ink, margin: 0 });
    s.addText(basis, { x: p(x + 10), y: p(352), w: p(184), h: p(36), align: "center", valign: "middle", fontFace: F.r, fontSize: 10, color: C.unit, margin: 0 });
  });
  lightNote(s, `${CH09.source} · 조사·분모가 서로 달라 합치거나 비교하지 않음`);
  s.addNotes("기능은 많아졌지만 '어렵다', '버튼이 없다', 'AI를 못 믿겠다'. 네 숫자는 분모가 다르니 각각 따로 읽기.");
}

// ═════════ 14. Part 2 ═════════
{ const s = slide(); H.divider(s, "Players", "Part 2. 누가 주도하나\n하드웨어 · 소프트웨어 · AI, 세 층에서 누가 이기나", { icon: "icon_net.png" }); H.footer(s, s._n); }

// ═════════ 15. 세 층 지도 ═════════
{
  const s = slide();
  H.content(s, { section: "Players", title: "세 층의 지도: 중국·글로벌 vs 한국", icon: "icon_net.png", n: s._n, source: "Gasgoo 2025 공급사 순위, 각 사 자료, 조원 조사 정리" });
  H.sub(s, colF, "층별 주요 기업");
  H.plainTable(s, 32.4, 168, 897, [
    ["층", "분야", "중국 · 글로벌 주요 기업", "한국 주요 기업"],
    ["통합", "완성차(경험·사양 결정)", "Tesla, BYD, Geely·ZEEKR, AITO, Xiaomi, Li Auto, NIO", "현대차·제네시스, 기아, 르노코리아, KG모빌리티"],
    ["소프트웨어·AI", "OS · 콘텐츠 · 음성", "Huawei HarmonySpace, BYD DiLink, ECARX, iFLYTEK, AISpeech, Baidu, Google, Apple", "Pleos Connect(현대차그룹), LG webOS, TMAP"],
    ["하드웨어", "콕핏 제어기 · 칩", "Desay SV, Bosch, ECARX, Huawei, Qualcomm, SiEngine, SemiDrive", "현대모비스, LG전자, 하만, 삼성전자"],
    ["하드웨어", "디스플레이 · HUD", "BOE, Tianma, Foryou, Desay SV", "LG디스플레이, 삼성디스플레이, 현대모비스"],
    ["하드웨어", "오디오", "Sonavox(上声电子), Yamaha, Bose, Huawei Sound", "하만(삼성전자 자회사)"],
    ["공간", "시트 · 조명 · 내장재", "Yanfeng, Lear, FORVIA, Magna, Antolin, Gentherm", "현대트랜시스"],
  ], { colW: [95, 150, 392, 260], rowH: 38, fontSize: 10.5, hiRow: 2 });
  summary(s, 52, 440, 859, "완성차가 경험을 정하고, 전문 공급사가 하드웨어·소프트웨어를 공급한다", { size: 12.5 });
  s.addNotes("교수님 피드백: 하드웨어·소프트웨어·통합 플랫폼 세 시장에서 각각 누가 주도하는지.");
}

// ═════════ 16. 하드웨어 ═════════
{
  const s = slide();
  const q = CH10.series["Qualcomm"];
  H.content(s, { section: "Players", title: `하드웨어: 칩은 퀄컴 ${f1(q[1])}%, 제어기 상위 10곳 중 ${localCount}곳이 중국 로컬`, icon: "icon_net.png", n: s._n,
    source: "Gasgoo Auto Research Institute, 중국 승용차 탑재량(2025 연간 · 2026.1~9 누적) · 기타·로컬 합산은 자체 계산", chipLabel: "A2 기준", chipTarget: A1 + 1 });
  H.sub(s, colL, `콕핏 SoC(칩) 점유율 (퀄컴 ${f1(q[1])}%는 2026.1~9)`, "(단위 : %)");
  H.sub(s, colR, "콕핏 도메인 컨트롤러 공급사 2025", "(단위 : %)");
  const names = [...Object.keys(CH10.series), "기타"], etc = CH10.derived["기타 = 100−합계"];
  const cols = [C.main, C.rose, C.blush, C.tan, C.mist, C.gray, "D9D9D9"];
  s.addChart(pres.charts.BAR, names.map((n) => ({ name: n, labels: CH10.categories, values: n === "기타" ? etc : CH10.series[n] })),
    { ...chartBase, x: p(32), y: p(166), w: p(220), h: p(270), barDir: "col", barGrouping: "percentStacked", barGapWidthPct: 45, chartColors: cols,
      showValue: false, valAxisHidden: true, valAxisLineShow: false, showLegend: false });
  const vals = names.map((n) => n === "기타" ? etc : CH10.series[n]);
  s.addTable([[{ text: "업체", options: { bold: true, color: "FFFFFF", fill: { color: C.main } } }, ...CH10.categories.map((c) => ({ text: c, options: { bold: true, color: "FFFFFF", fill: { color: C.main }, align: "center" } }))],
    ...names.map((n, i) => [{ text: [{ text: "■ ", options: { color: cols[i] } }, { text: n, options: { color: C.ink } }] }, ...vals[i].map((v) => ({ text: f1(v), options: { align: "center", color: C.ink, bold: i === 0 } }))])],
    { x: p(256), y: p(176), w: p(210), colW: [p(84), p(60), p(66)], rowH: p(30), fontFace: F.r, fontSize: 9.5, margin: [0, 0.04, 0, 0.04], valign: "middle",
      border: { type: "solid", pt: 0.5, color: "E6E6E6" } });
  const loc = CH10.derived["중국 로컬(Huawei+SiEngine+SemiDrive, 자체 합산)"];
  summary(s, 52, 440, 396, `중국 로컬 칩(Huawei+SiEngine+SemiDrive) ${f1(loc[0])}% → ${f1(loc[1])}%`, { size: 11.5 });
  const v = CH11.series["2025"];
  s.addChart(pres.charts.BAR, [{ name: "2025", labels: ccu, values: v }],
    { ...chartBase, x: p(491), y: p(166), w: p(330), h: p(300), barDir: "bar", barGapWidthPct: 35, catAxisOrientation: "maxMin",
      chartColors: ccu.map((c) => FOREIGN.includes(c) ? C.blush : C.main), showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000",
      dataLabelFormatCode: "0.0", dataLabelFontSize: 9, catAxisLabelFontSize: 9.5, valAxisHidden: true, valAxisLineShow: false, valAxisMaxVal: 20, showLegend: false });
  s.addText([{ text: "■ ", options: { color: C.main } }, { text: "중국 로컬\n", options: { color: C.ink } }, { text: "■ ", options: { color: C.blush } }, { text: "해외", options: { color: C.ink } }],
    { x: p(830), y: p(180), w: p(100), h: p(40), fontFace: F.r, fontSize: 10.5, margin: 0 });
  box(s, 830, 340, 100, 96, "한국계", `하만(삼성전자 자회사) ${f1(v[ccu.indexOf("Harman")])}%로 10위`, { size: 10 });
  s.addNotes("칩은 퀄컴 쏠림, 제어기는 Desay SV를 중심으로 중국 로컬 7곳. 누적 기간(1~6월·1~7월)은 서로 겹쳐 시계열로 쓰지 않음.");
}

// ═════════ 17·18. 소프트웨어·AI ═════════
function s17(s) {
  H.content(s, { section: "Players", title: `소프트웨어·AI: 음성은 중국 로컬 4곳이 ${f1(voiceLocal)}%(2026.1~9)`, icon: "icon_net.png", n: s._n,
    source: "Gasgoo(탑재량, 로컬 합산은 자체 계산), 163.com(재인용), 현대차그룹 뉴스룸" });
  H.sub(s, colL, "차량 음성 솔루션 점유율", "(단위 : %)");
  H.sub(s, colR, "OS · AI 플랫폼 경쟁");
  s.addChart(pres.charts.BAR, [
    { name: "2025", labels: voiceCats, values: CH12.series["2025"] },
    { name: "2026.1~9", labels: voiceCats, values: voice2026 }],
    { ...chartBase, x: p(32), y: p(166), w: p(436), h: p(270), barDir: "col", barGapWidthPct: 60, chartColors: [C.blush, C.main],
      showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000", dataLabelFormatCode: "0.0", dataLabelFontSize: 9.5, valAxisHidden: true, valAxisLineShow: false, valAxisMaxVal: 50, showLegend: true });
  summary(s, 52, 440, 396, `Cerence(미국)를 뺀 4곳 합산 ${f1(voiceLocal)}% (2026.1~9)`, { size: 11.5 });
  const hs = ev("HarmonySpace"), pl = ev("Pleos");
  box(s, 500, 172, 420, 82, `화웨이 훙멍(HarmonySpace) 콕핏 누적 200만 대`, `${hs.date} · 칩·OS·음향까지 묶어 여러 완성차에 공급`);
  box(s, 500, 264, 420, 82, "현대차그룹 Pleos Connect: 2030년 2,000만 대 목표", `${pl.date} 발표 · Android Automotive 기반 자체 OS`, { fill: C.band });
  box(s, 500, 356, 420, 80, `음성 3위 Cerence(미국) ${f1(voice2026[voiceCats.indexOf("Cerence")])}%`, "상위 5곳 중 유일한 외국계, 2025년 대비 하락", { fill: C.band });
}
{ const s = slide(); s17(s); s.addNotes("음성·OS는 중국 로컬과 빅테크 중심. 한국은 현대차그룹 Pleos로 자체 OS를 추진."); }
{ const s = slide(); s17(s); H.overlay(s);
  H.message(s, [["칩만 빼면, 제어기·음성·화면까지\n"], ["중국 로컬", "hi"], ["이 앞선다"]], { x: 80, y: 190, w: 800, h: 130, size: 36 }); }

// ═════════ 19. 한국 ═════════
{
  const s = slide();
  const d = CH13.series["중국 패널사"], s02v = sg("S02"), lg = sg("S09");
  H.content(s, { section: "Players", title: `한국은 부품에 강하지만, 디스플레이도 중국 패널사가 ${f1(d[3])}%(전망)로`, icon: "icon_net.png", n: s._n,
    source: "Omdia(2026.09) · LG전자 실적발표, SmartToday(하만, 재인용), 한국경제(모비스) · LG전자 보도자료(TechInsights, 재인용) · Stockstar(재인용)", chipLabel: "A3 매출", chipTarget: A1 + 2 });
  H.sub(s, colL, "차량용 디스플레이 출하 중 중국 패널사 비중", "(단위 : %)");
  H.sub(s, colR, "한국 전장 기업 2025 매출");
  s.addChart(pres.charts.BAR, [{ name: "중국 패널사", labels: CH13.categories, values: d }],
    { ...chartBase, x: p(40), y: p(166), w: p(420), h: p(270), barDir: "col", barGapWidthPct: 60, chartColors: [C.blush, C.main, C.rose, C.rose],
      showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000", dataLabelFormatCode: "0.0", dataLabelFontSize: 12, valAxisHidden: true, valAxisLineShow: false, valAxisMaxVal: 75, showLegend: false });
  summary(s, 52, 440, 396, `${CH13.categories[0]}년 ${f1(d[0])}% → ${CH13.categories[1]}년 ${f1(d[1])}% (E = 전망)`, { size: 11.5 });
  H.plainTable(s, 491.8, 168, 438, [["기업", "2025 매출", "범위"], ...CH14.rows.map((r) => [r[0], krw(r[1]), r[2]])], { colW: [120, 138, 180], rowH: 34, fontSize: 10.5 });
  kpi(s, 491.8, 314, 212, 120, lg.value.replace("(1위)", ""), "LG전자 텔레매틱스 세계 1위", { size: 34, sub: "2025, TechInsights 추정(재인용)" });
  kpi(s, 717, 314, 212, 120, s02v.value, "한국 브랜드 중국 소매 점유율", { size: 34, color: C.rose, sub: "승용차, 2026.9 단월(재인용)" });
  note(s, "매출은 사업 범위가 서로 달라 순위·비교 차트로 쓰지 않음", 491.8, 442, 438);
  s.addNotes("한국은 텔레매틱스·오디오·디스플레이 같은 부품에서 이미 참여. 하지만 디스플레이도 중국 비중 급증, 한국 브랜드의 중국 승용차 소매 점유율은 0.6%(2026.9 단월).");
}

// ═════════ 20. 규제 ═════════
{
  const s = slide();
  H.content(s, { section: "Players", title: "규제는 '큰 화면'에서 '안전·데이터'로", icon: "icon_net.png", n: s._n,
    source: "미국 BIS, 중국 공업정보화부(ncsti), TechNode, 광명망(재인용), 펑황망(재인용)" });
  H.sub(s, colF, "주요 규제 흐름 (위: 중국, 아래: 미국)");
  const items = [
    [ev("BIS"), "미국", "미국 BIS 규정 확정", "중국 소프트웨어 MY2027, 하드웨어 MY2030부터 금지"],
    [ev("OTA"), "중국", "OTA 관리 통지(45호)", "무선 업데이트 사전 신고·관리 강화"],
    [ev("L3"), "중국", "첫 L3 진입 허가", "조건부 자율주행: 창안 Deepal SL03, Arcfox Alpha S(지정 도로)"],
    [ev("GB 4094"), "중국", "GB 4094 개정 초안", "주요 기능 물리 조작 의무, 2027.07.01 시행 제안"],
    [ev("GB 7258"), "중국", "GB 7258 초안", "시기 미정 · 시속 10km 초과 시 운전석 화면 영상·게임 금지"],
  ];
  s.addShape(pres.shapes.LINE, { x: p(50), y: p(318), w: p(860), h: 0, line: { color: C.rule, width: 1.5, endArrowType: "triangle" } });
  items.forEach(([e, who, t, b], i) => {
    const x = 50 + i * 174, up = who === "중국";
    s.addShape(pres.shapes.OVAL, { x: p(x + 72), y: p(311), w: p(14), h: p(14), fill: { color: up ? C.main : C.gray }, line: { color: "FFFFFF", width: 1.5 } });
    s.addText(e.date, { x: p(x), y: p(up ? 286 : 332), w: p(158), h: p(20), align: "center", fontFace: F.b, fontSize: 11, bold: true, color: up ? C.main : C.gray, margin: 0 });
    box(s, x, up ? 176 : 356, 158, 100, t, b, { fill: i === 3 ? C.tint : C.band, size: 10, tcolor: up ? C.main : C.ink });
  });
  summary(s, 52, 462, 859, "GB 4094(물리 조작 의무) → 우리 시연의 '하드키 3개'와 같은 방향", { size: 12 });
  s.addNotes("화면을 키우던 경쟁에서 안전(물리 버튼, 주행 중 영상 금지)과 데이터(BIS, OTA)로 규제 초점 이동. GB 4094·7258은 아직 초안.");
}

// ═════════ 21. Part 3 ═════════
{
  const s = slide(); H.divider(s, "Cases", "Part 3. 사례와 답사\n양산 사례 8건 비교 + 매장 4곳 직접 체험(11/22)", { icon: "icon_drop.png" });
  const BR = [["hyundai", "현대차"], ["tesla", "테슬라"], ["huawei", "화웨이"], ["aito", "AITO"], ["liauto", "리오토"], ["nio", "NIO"], ["xiaomi", "샤오미"], ["zeekr", "지커"], ["mercedes", "벤츠"]];
  BR.forEach(([k, nm], i) => { const x = 104 + i * 86; logo(s, k, x + 21, 378, 30);
    s.addText(nm, { x: p(x), y: p(414), w: p(72), h: p(16), align: "center", fontFace: F.r, fontSize: 10, color: C.ink, margin: 0 }); });
  s.addShape(pres.shapes.LINE, { x: p(92), y: p(442), w: p(789), h: 0, line: { color: "D9D9D9", width: 0.75 } });
  s.addText("사례 8건: 현대·테슬라·화웨이(AITO)·리오토·NIO·샤오미·지커 · 매장 답사: 벤츠·현대·테슬라·지커", { x: p(92), y: p(448), w: p(789), h: p(16), align: "center", fontFace: F.r, fontSize: 9.5, color: C.unit, margin: 0 });
  H.footer(s, s._n);
}

// ═════════ 22. 사례 8건 비교표 ═════════
const ORDER = ["theme", "pet", "show", "cinema", "family", "ai", "home", "rest"];
const MNAME = { theme: "캐릭터 테마", pet: "펫·캠프 모드", show: "토이박스·라이트 쇼", cinema: "영화관(천장 스크린)", family: "가족 공간", ai: "AI 비서 NOMI", home: "사람×차×집", rest: "휴식 모드" };
{
  const s = slide();
  H.content(s, { section: "Cases", title: "양산 사례 8건: 8건 중 4건이 주차 상태에서만 동작", icon: "icon_drop.png", n: s._n,
    source: "각 사 오너스 매뉴얼·보도자료, 국내외 보도, 공개 시승 영상 6편, 11/22 매장 답사 · 근거는 다음 쪽과 사이트 사례 파일" });
  H.sub(s, colF, "같은 기준 비교", "정성 비교");
  const head = ["사례", "화면 구성", "계기판", "핵심 조작", "정차 조건", "수익·생태계", "우리 서비스 반영"];
  const rows = CS.BENCH.map((r) => [`${CS.BNAME[r[0]]}\n${MNAME[r[0]]}`, ...r.slice(1)]);
  H.plainTable(s, 32.4, 166, 897, [head, ...rows], { colW: [150, 128, 104, 128, 104, 122, 161], rowH: 34, fontSize: 9.5 });
  CS.BENCH.forEach((r, i) => logo(s, CS.BRAND[r[0]][0], 38, 166 + 34 * (i + 1) + 7, 20));
  note(s, "정차 조건: 제조사가 주차(P) 상태에서만 쓰도록 제한한 경우 · 리오토·NIO·샤오미는 주행 중에도 쓰는 기능", 32.4, 476, 897);
  s.addNotes("사이트 02 비교표와 같은 내용(data/cases.json).");
}

// ═════════ 23. 사례 카드 ═════════
const PICK = { theme: [0, 2], pet: [0, 2], show: [0, 1], cinema: [0, 2], family: [0, 1], ai: [0, 1], home: [0, 2], rest: [0, 2] };
{
  const s = slide();
  H.content(s, { section: "Cases", title: "사례별 핵심 사실: 근거 등급을 나눠 확인", icon: "icon_drop.png", n: s._n,
    source: "원문 = 제조사 매뉴얼·보도자료, 보도 = 언론·2차 정리, 관찰 = 매장 답사·공개 시승 영상 · 출처 링크는 사이트 사례 파일 ‘근거’ 탭" });
  ORDER.forEach((id, i) => {
    const c = CS.CASES[id], x = 32.4 + (i % 4) * 226, y = 162 + Math.floor(i / 4) * 154, w = 216, h = 146;
    s.addShape(pres.shapes.RECTANGLE, { x: p(x), y: p(y), w: p(w), h: p(h), fill: { color: "FFFFFF" }, line: { color: "D9D9D9", width: 0.75 } });
    s.addShape(pres.shapes.RECTANGLE, { x: p(x), y: p(y), w: p(w), h: p(3), fill: { color: C.main }, line: { type: "none" } });
    CS.BRAND[id].forEach((k, j) => logo(s, k, x + 10 + j * 24, y + 12, 20));
    s.addText(CS.BNAME[id], { x: p(x + 12 + CS.BRAND[id].length * 24), y: p(y + 10), w: p(w - 70), h: p(24), fontFace: F.b, fontSize: 12, bold: true, color: C.ink, margin: 0, valign: "middle" });
    s.addText(MNAME[id], { x: p(x + 10), y: p(y + 38), w: p(w - 20), h: p(16), fontFace: F.b, fontSize: 10.5, bold: true, color: C.main, margin: 0 });
    PICK[id].forEach((k, j) => { const f = c.facts[k];
      s.addText([{ text: ` ${ST[f.status]} `, options: { color: "FFFFFF", bold: true, fontSize: 7.5, highlight: STC[f.status] } }, { text: `  ${f.item}`, options: { bold: true, color: C.ink, fontSize: 9, breakLine: true } },
        { text: f.text, options: { color: C.ink, fontSize: 9 } }],
        { x: p(x + 10), y: p(y + 58 + j * 42), w: p(w - 20), h: p(40), fontFace: F.r, margin: 0, valign: "top", lineSpacingMultiple: 1.05 });
    });
  });
  note(s, "근거 등급  원문: 제조사 매뉴얼·보도자료  ·  보도: 언론·2차 정리  ·  관찰: 매장 답사·공개 시승 영상  ·  출처 링크는 사이트 사례 파일 ‘근거’ 탭", 32.4, 474, 897);
  s.addNotes("카드 사실은 사이트 사례 파일(근거 탭)에서 두 개씩 고른 것.");
}

// ═════════ 24. 시사점 4가지 ═════════
{
  const s = slide();
  H.content(s, { section: "Cases", title: "사례에서 반복된 흐름 4가지와 우리 서비스 반영", icon: "icon_drop.png", n: s._n,
    source: "사례 8건(사이트 03 시사점과 동일) · 하모니 콕핏 200만 대와 테마 가격은 보도 기준" });
  CS.FINDS.forEach((f, i) => {
    const x = 32.4 + (i % 2) * 452, y = 160 + Math.floor(i / 2) * 156, w = 444, h = 148;
    s.addShape(pres.shapes.RECTANGLE, { x: p(x), y: p(y), w: p(w), h: p(h), fill: { color: i % 3 === 0 ? C.tint : C.band }, line: { type: "none" } });
    s.addText(String(i + 1).padStart(2, "0"), { x: p(x + 14), y: p(y + 10), w: p(40), h: p(22), fontFace: F.xb, fontSize: 16, bold: true, color: C.main, margin: 0 });
    s.addText(f.head, { x: p(x + 52), y: p(y + 10), w: p(w - 64), h: p(22), fontFace: F.b, fontSize: 14, bold: true, color: C.ink, margin: 0, valign: "middle" });
    s.addText(f.body, { x: p(x + 14), y: p(y + 38), w: p(w - 28), h: p(58), fontFace: F.r, fontSize: 10, color: C.ink, margin: 0, valign: "top", lineSpacingMultiple: 1.1 });
    f.cases.forEach((id, j) => logo(s, CS.BRAND[id][0], x + 14 + j * 26, y + 100, 18));
    s.addText([{ text: "반영  ", options: { bold: true, color: C.main } }, { text: f.apply, options: { color: C.ink, bold: true } }],
      { x: p(x + 14 + f.cases.length * 26 + 6), y: p(y + 98), w: p(w - 40 - f.cases.length * 26), h: p(22), fontFace: F.b, fontSize: 10.5, margin: 0, valign: "middle" });
  });
}

// ═════════ 22·23. 비교표 ═════════
const FT = [
  ["브랜드(차종)", "오락", "휴식", "조작 직관성", "물리 버튼", "음성 AI", "기록 요약"],
  ["벤츠", "◐", "●", "–", "○", "–", "OTT·좌석별 재생 가능, 노래방·자체 게임 적음 · 서라운드, 세분화 마사지 · 화면 고장 시 조작 불가"],
  ["현대(아반떼·투싼)", "○", "○", "–", "–", "○", "두드러진 차별 기능 없음 · Gleo AI가 '창문 올려줘' 미인식"],
  ["테슬라", "●", "◐", "◐", "○", "–", "노래방·영화관·게임·악기·화상회의 · 계기판 없어 시선 이동 · 승차감 아쉬움"],
  ["지커", "◐", "●", "○", "○", "○", "캠핑·웰니스·세차 모드, 마사지 · 메뉴가 깊고 경로가 많음 · 음성 정확도 부족"],
];
function s22(s) {
  H.content(s, { section: "Cases", title: "네 브랜드 비교: 오락은 테슬라, 휴식은 벤츠·지커", icon: "icon_drop.png", n: s._n,
    source: "11/22 매장 답사(조원 체험) 기록 기반 초안 · 매장·차종 관찰이며 브랜드 전체 평가 아님" });
  H.sub(s, colF, "조원 체험 비교");
  H.plainTable(s, 32.4, 168, 897, FT, { colW: [120, 58, 58, 82, 72, 66, 441], rowH: 52, fontSize: 11 });
  note(s, "● 강점   ◐ 보통   ○ 약점   – 기록 없음  ·  11/22 매장·차종 관찰 기준(브랜드 전체 평가 아님)  ·  조원 4명이 확정 전 초안", 32.4, 440, 897, C.ink);
}
{ const s = slide(); s22(s); s.addNotes("●◐○는 조원 4명이 확정할 것(현재는 11/22 회의록 기반 초안). 점수로 바꾸지 않음."); }
{
  const s = slide(); s22(s); H.overlay(s, { alpha: 0.8 });
  H.message(s, [["세 브랜드 모두 "], ["조작이 화면에 몰려 있다", "hi"]], { x: 60, y: 120, w: 840, h: 60, size: 30 });
  [["테슬라: 놀이", "노래방 · 영화관 · 게임 · 악기"], ["벤츠·지커: 휴식", "마사지 · 서라운드 · 캠핑·웰니스 모드"], ["현대: 차별 기능 부족", "음성 인식부터 아쉬움"]].forEach(([t, b], i) => {
    const x = 60 + i * 285;
    H.card(s, x, 220, 270, 140);
    s.addText(t, { x: p(x), y: p(250), w: p(270), h: p(50), align: "center", fontFace: F.xb, fontSize: 20, bold: true, color: C.main, margin: 0 });
    s.addText(b, { x: p(x + 14), y: p(306), w: p(242), h: p(60), align: "center", valign: "top", fontFace: F.r, fontSize: 13, color: C.ink, margin: 0 });
  });
}

// ═════════ 24·25. 불만 교차 ═════════
function s24(s) {
  const k = Object.keys(CH09.data);
  H.content(s, { section: "Cases", title: "답사에서 느낀 불편은 소비자 조사 결과와 겹친다", icon: "icon_drop.png", n: s._n,
    source: `11/22 답사 · J.D. Power China 2025 지능형 캐빈 조사 · ${CH16.source}` });
  H.sub(s, colL, "답사에서 나온 불만");
  H.sub(s, colR, "소비자 조사", "(단위 : %)");
  [["물리 버튼 부재 · 화면 고장 시 조작 불가", "벤츠 · 테슬라 · 지커"], ["음성 인식 부정확", "현대 Gleo · 지커"], ["메뉴가 깊고 같은 기능 경로가 많음", "지커"], ["계기판 부재로 중앙 화면에 시선 이동", "테슬라"]].forEach(([t, b], i) =>
    box(s, 40, 172 + i * 70, 420, 62, t, b, { fill: i < 2 ? C.tint : C.band }));
  kpi(s, 500, 168, 206, 120, `${CH09.data[k[1]]}%`, "전용 버튼 부족을 큰 문제로", { size: 34, sub: "중국, 2025 지능형 캐빈(사용자 대비)" });
  kpi(s, 716, 168, 206, 120, `${CH09.data[k[2]]}%`, "신뢰·안전 우려로 AI 제어 덜 씀", { size: 34, color: C.rose, sub: "중국, 2025 지능형 캐빈(사용자 대비)" });
  s.addText("데이터 공유 우려: 한국이 중국보다 높다", { x: p(500), y: p(296), w: p(420), h: p(18), fontFace: F.b, fontSize: 11.5, bold: true, color: C.ink, margin: 0 });
  s.addChart(pres.charts.BAR, ["중국", "한국"].map((n) => ({ name: n, labels: CH16.categories, values: CH16.series[n] })),
    { ...chartBase, x: p(500), y: p(314), w: p(422), h: p(150), barDir: "col", barGapWidthPct: 60, chartColors: [C.blush, C.main],
      showValue: true, dataLabelPosition: "outEnd", dataLabelColor: "000000", dataLabelFormatCode: "0", dataLabelFontSize: 9, catAxisLabelFontSize: 9.5, valAxisHidden: true, valAxisLineShow: false, valAxisMaxVal: 70, showLegend: true, legendFontSize: 9 });
}
{ const s = slide(); s24(s); s.addNotes("4개 매장에서 우리가 느낀 불편이 중국 소비자 조사에서도 그대로 나옴. 한국 서비스라면 데이터 공유 우려도 고려."); }
{ const s = slide(); s24(s); H.overlay(s);
  H.message(s, [["이 불편을 "], ["서비스 설계 조건", "hi"], ["으로 삼았다"]], { x: 130, y: 220, w: 700, h: 70, size: 34 }); }

// ═════════ 26. Part 4 ═════════
{ const s = slide(); H.divider(s, "Our Service", "Part 4. 우리 서비스\n버튼 하나로 차 안 전체가 바뀐다", { icon: "icon_drop.png" }); H.footer(s, s._n); }

// ═════════ 27. 테마 × 모드 ═════════
{
  const s = slide();
  H.content(s, { section: "Our Service", title: "모드 하나가 시트·조명·유리·음향·공조·화면을 함께 바꾼다", icon: null, n: s._n,
    source: "우리 조 제안값(실제 차량 사양 아님), 시연 서비스와 같은 설정 파일 · 근거는 11/22 답사·회의" });
  H.sub(s, colF, `테마 ${M.themes.length} × 모드 ${M.modes.length}`, "완전 자율주행(L4) 가정");
  M.themes.forEach((t, i) => {
    const x = 32.4 + i * 301;
    s.addText([{ text: t.name + "  ", options: { bold: true, color: "FFFFFF", fontSize: 13 } }, { text: t.line, options: { color: "FFE3E3", fontSize: 8.5 } }],
      { shape: pres.shapes.RECTANGLE, x: p(x), y: p(166), w: p(292), h: p(34), fill: { color: [C.main, C.rose, C.deep][i] }, line: { type: "none" }, fontFace: F.r, margin: [0, 6, 0, 6], valign: "middle" });
  });
  const cols = Object.keys(M.modes[0].summary);
  H.plainTable(s, 32.4, 208, 897, [["모드", ...cols, "근거"], ...M.modes.map((m) => [m.name, ...cols.map((c) => m.summary[c]), m.basis])],
    { colW: [62, 118, 92, 108, 98, 156, 110, 153], rowH: 44, fontSize: 9.5 });
  s.addNotes("같은 모드라도 테마(혼자·연인·가족)에 따라 바뀌는 좌석과 음향 존이 달라짐. 수치는 우리 제안값.");
}

// ═════════ 31. 콘셉트 영상(우리 조 제작, 1분 53초) ═════════
{
  const s = slide();
  H.content(s, { section: "Our Service", title: "콘셉트 영상: 공간 모드 3가지와 4D 시네마", icon: null, n: s._n, source: "우리 조 제작 콘셉트 영상" });
  H.sub(s, { x: 32.4, r: 572 }, "콘셉트 영상", "1분 53초 · 클릭하면 재생");
  const cover = "data:image/jpeg;base64," + require("fs").readFileSync(A("concept_cover.jpg")).toString("base64");
  // 테두리는 영상 뒤에 깐다(위에 덮으면 슬라이드쇼에서 클릭을 가로채 재생이 안 되고 다음 장으로 넘어감)
  s.addShape(pres.shapes.RECTANGLE, { x: p(31.4), y: p(167), w: p(542), h: p(305.75), fill: { color: C.rule }, line: { type: "none" } });
  s.addMedia({ type: "video", path: A("concept.mp4"), cover, x: p(32.4), y: p(168), w: p(540), h: p(303.75) });
  H.sub(s, { x: 596, r: 930 }, "장면 구성");
  [["0:00", "휴식 · 취침 모드", "좌석 리클라인 · 전기변색 유리 틴트"],
   ["0:23", "아이돌봄 모드", "2열 카메라 · 운전석 헤드레스트 스피커로 음향 집중"],
   ["0:54", "영화관 모드", "혼자·연인은 대화면, 가족은 1열 회전 후 천장 화면 마주 보기"],
   ["1:35", "4D 시네마", "시트 햅틱 진동 모듈 5개가 장면에 맞춰 진동"]].forEach(([t, h, b], i) => {
    const y = 170 + i * 74;
    s.addShape(pres.shapes.RECTANGLE, { x: p(600), y: p(y), w: p(330), h: p(66), fill: { color: i % 2 ? C.band : C.tint }, line: { type: "none" } });
    s.addText(t, { x: p(612), y: p(y + 8), w: p(48), h: p(20), fontFace: F.b, fontSize: 11, bold: true, color: C.main, margin: 0 });
    s.addText(h, { x: p(664), y: p(y + 8), w: p(256), h: p(20), fontFace: F.b, fontSize: 12.5, bold: true, color: C.ink, margin: 0 });
    s.addText(b, { x: p(664), y: p(y + 30), w: p(256), h: p(30), fontFace: F.r, fontSize: 9.5, color: C.ink, margin: 0, valign: "top" });
  });
  s.addNotes("영상을 클릭하면 재생(1분 53초). 재생이 끝나면 다음 쪽 라이브 시연으로.");
}

// ═════════ 32. 라이브 시연 ═════════
{
  const s = slide();
  H.content(s, { section: "Our Service", title: "라이브 시연: CAR:POTAINMENT 공간 모드", icon: null, n: s._n, source: "우리 조 제작 시연 서비스 · 사례 벤치마크 사이트(GitHub Pages, 로컬 백업 site/index.html)" });
  H.sub(s, { x: 32.4, r: 640 }, "시연 화면 (가족 · 영화관)");
  if (LOCAL) s.addText("캐릭터 테마 실제 화면 보기 ›", { x: p(420), y: p(140), w: p(212), h: p(22), align: "right", valign: "middle", fontFace: F.b, fontSize: 10.5, bold: true, color: C.main, margin: 0, hyperlink: { slide: LOCAL_SLIDE } });
  H.sub(s, { x: 660, r: 930 }, "직접 눌러 보기");
  s.addImage({ path: A("demo_shot.png"), x: p(32.4), y: p(168), w: p(600), h: p(337.5 * 0.9), sizing: { type: "cover", w: p(600), h: p(303.75) }, hyperlink: { url: DEMO_URL } });
  s.addShape(pres.shapes.RECTANGLE, { x: p(32.4), y: p(168), w: p(600), h: p(303.75), fill: { type: "none" }, line: { color: C.rule, width: 0.75 } });
  // 시연 첫 화면 QR(스마트폰으로 스캔) + 바로 열리는 링크 2개
  s.addImage({ path: A("home_qr.png"), x: p(668), y: p(170), w: p(104), h: p(104), hyperlink: { url: HOME_URL } });
  s.addText([{ text: "스마트폰으로 스캔", options: { bold: true, color: C.ink, fontSize: 11.5, breakLine: true } },
    { text: "시연 첫 화면\n사례 · 서비스 · PPT", options: { color: C.unit, fontSize: 9.5, breakLine: true } },
    { text: "github.io/carpotainment-project", options: { color: C.main, fontSize: 8.5, hyperlink: { url: HOME_URL } } }],
    { x: p(782), y: p(172), w: p(148), h: p(100), fontFace: F.b, margin: 0, valign: "middle" });
  [[DEMO_URL, "공간 모드 서비스"], [SITE_URL, "사례 벤치마크"]].forEach(([url, tt], i) => {
    const y = 284 + i * 40;
    s.addShape(pres.shapes.RECTANGLE, { x: p(668), y: p(y), w: p(262), h: p(34), fill: { color: "FFFFFF" }, line: { color: C.rule, width: 0.75 }, hyperlink: { url } });
    s.addText(tt + "  ↗", { x: p(678), y: p(y), w: p(246), h: p(34), fontFace: F.b, fontSize: 11, bold: true, color: C.ink, margin: 0, valign: "middle", hyperlink: { url } });
  });
  ["① 안암동 직접 주행 → 주차장 도착 → P", "② 가족 → 영화관 1탭 · 음성 확인 카드", "③ 주행 중 모드 잠금 · 화면 고장 → 하드키", "④ 사례 사이트: 8건 직접 조작 · 비교표"].forEach((t, i) =>
    s.addText(t, { x: p(668), y: p(370 + i * 26), w: p(262), h: p(22), fontFace: F.r, fontSize: 9.5, color: C.ink, margin: [0, 6, 0, 6], fill: { color: i === 0 ? C.tint : C.band }, valign: "middle" }));
  s.addNotes("시연 30초+20초+10초. 링크가 안 열리면 노트북의 demo/index.html을 크롬으로 열기. #family-cinema를 주소 뒤에 붙이면 바로 그 상태로 시작. 오른쪽 링크는 시연 첫 화면·공간 모드·사례 사이트(현대 포켓몬 테마·테슬라·화웨이·리오토·NIO·샤오미·지커), 로컬 백업은 site/index.html.");
}

// ═════════ 29. 불만 → 해결 ═════════
{
  const s = slide(); s.background = { color: "FFFFFF" }; H.header(s, "Our Service"); H.home(s); H.overlay(s, { alpha: 0.72 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p(120), y: p(70), w: p(200), h: p(60), rectRadius: 0.15, fill: { color: "FFFFFF" }, line: { type: "none" } });
  s.addText("불만 → 해결", { x: p(120), y: p(70), w: p(200), h: p(60), align: "center", valign: "middle", fontFace: F.xb, fontSize: 26, bold: true, color: C.main, margin: 0 });
  s.addText("답사에서 나온 불편을 시연에서 풀었다", { x: p(334), y: p(70), w: p(560), h: p(60), valign: "middle", fontFace: F.xb, fontSize: 26, bold: true, color: "FFFFFF", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p(65), y: p(160), w: p(830), h: p(300), rectRadius: 0.25, fill: { color: "FFFFFF" }, line: { type: "none" } });
  M.fixes.slice(0, 3).forEach((f, i) => {
    const y = 182 + i * 90;
    s.addText(f.pain, { x: p(90), y: p(y), w: p(330), h: p(70), valign: "middle", fontFace: F.b, fontSize: 15, bold: true, color: C.unit, margin: 0 });
    s.addText("→", { x: p(420), y: p(y), w: p(40), h: p(70), align: "center", valign: "middle", fontFace: F.xb, fontSize: 26, bold: true, color: C.main, margin: 0 });
    s.addText(f.fix, { x: p(466), y: p(y), w: p(410), h: p(70), valign: "middle", fontFace: F.xb, fontSize: 17, bold: true, color: C.ink, margin: 0 });
  });
  lightNote(s, "하드키는 GB 4094 개정 초안(주요 기능 물리 조작 의무)과 같은 방향 · 실제 사용자 테스트가 아닌 제안");
  H.footer(s, s._n);
  s.addNotes("답사 영상에서 휴식 모드까지 몇 번 눌렀는지 세면 '기존 n단계 → 1탭'으로 마무리 문장을 바꿀 것.");
}

// ═════════ 30. 마무리 ═════════
{
  const s = slide(); s.background = { color: "000000" }; H.header(s, "Our Service", { dark: true });
  s.addText("CAR:POTAINMENT", { x: p(130), y: p(70), w: p(700), h: p(120), align: "center", valign: "middle", fontFace: F.xb, fontSize: 60, bold: true, italic: true, color: "FFFFFF", margin: 0 });
  s.addText("차는 '머무는 공간'으로", { x: p(80), y: p(230), w: p(800), h: p(70), align: "center", fontFace: F.xb, fontSize: 46, bold: true, color: C.hi, margin: 0 });
  s.addText("한국의 기회: 부품 경쟁력에 공간 경험 설계를 더하는 것", { x: p(80), y: p(310), w: p(800), h: p(50), align: "center", fontFace: F.xb, fontSize: 24, bold: true, color: "FFFFFF", margin: 0 });
  s.addText("감사합니다 · Q&A", { x: p(80), y: p(400), w: p(800), h: p(40), align: "center", fontFace: F.b, fontSize: 20, bold: true, color: "BFBFBF", margin: 0 });
  H.footer(s, s._n);
}

// ═════════ 31. 장표 리스트 ═════════
{
  const s = slide(); H.content(s, { section: null, title: "발표자료 장표 리스트", icon: null, n: s._n });
  const cols = [["Intro", 2, [["하루 74분", 2], ["의미 변화", 4], ["우리 조의 정의", 5], ["목차", 6]]],
    ["Market", 7, [["시장 2.6배", 8], ["탑재율", 10], ["전기차", 11], ["지불 의향", 12], ["불만 4개", 13]]],
    ["Players", 14, [["세 층 지도", 15], ["하드웨어", 16], ["소프트웨어·AI", 17], ["한국", 19], ["규제", 20]]],
    ["Cases", 21, [["사례 8건 비교", 22], ["사례별 핵심 사실", 23], ["시사점 4가지", 24], ["매장 답사 비교", 25], ["불만 교차", 27]]],
    ["Our Service", 29, [["테마 × 모드", 30], ["콘셉트 영상", 31], ["라이브 시연", 32], ["불만 → 해결", 33], ["마무리", 34]]],
    ["Appendix", A1, [["A1 시장 규모 정의", A1], ["A2 점유율 기준", A1 + 1], ["A3 기업 매출", A1 + 2], ["A4 기술 병목", A1 + 3], ["A5 한국의 돌파구", A1 + 4], ["A6 용어", A1 + 5]]]];
  cols.forEach(([h, t, items], i) => {
    const x = 30 + i * 150;
    s.addText(h, { shape: pres.shapes.RECTANGLE, x: p(x), y: p(138), w: p(142), h: p(35), fill: { color: C.mist }, line: { type: "none" }, align: "center", fontFace: F.b, fontSize: 11, bold: true, color: C.ink, margin: 0,
      shadow: { type: "outer", color: "000000", opacity: 0.2, blur: 2, offset: 1.5, angle: 90 } });
    H.hot(s, x, 138, 142, 35, t);
    items.forEach(([lab, tg], k) => {
      s.addText(lab, { shape: pres.shapes.RECTANGLE, x: p(x), y: p(179 + k * 38.5), w: p(142), h: p(33), fill: { color: h === "Appendix" ? C.deep : C.main }, line: { type: "none" }, align: "center", fontFace: F.b, fontSize: 10, bold: true, color: "FFFFFF", margin: 0,
        shadow: { type: "outer", color: "000000", opacity: 0.25, blur: 2, offset: 1.5, angle: 90 } });
      H.hot(s, x, 179 + k * 38.5, 142, 33, tg);
    });
  });
  note(s, "각 칸을 누르면 해당 쪽으로 이동 · 모든 쪽 오른쪽 위 홈 버튼은 이 장으로 돌아옴", 30, 470, 892);
}

// ═════════ A1~A6 ═════════
const ap = (title, source) => { const s = slide(); H.content(s, { section: "Appendix", title, icon: null, n: s._n, source }); return s; };
{
  const s = ap("A1. 시장 규모: 기관마다 정의가 달라 한 장에 섞지 않는다", "HKEX 신청서(F&S), 신화망(CIC 재인용), IMARC, MarketsandMarkets · 판정은 자체 검토");
  H.sub(s, colF, "기관별 정의 대조");
  const ex = (k) => R.excluded.find((e) => e.item.includes(k));
  H.plainTable(s, 32.4, 168, 897, [
    ["기관", "범위 · 정의", "수치", "이 덱에서"],
    ["Frost & Sullivan", "중국·글로벌 스마트 콕핏 솔루션(제어기+디스플레이+인터랙션+기타 HW/SW), 매출", `중국 ${f1(CH04.series["중국"][4])} → ${f1(CH04.series["중국"][9])} 십억 위안 (2025→2030E)`, "사용 (8·9쪽)"],
    ["CIC", "중국 승용차만, 스마트 콕핏 솔루션 매출", "129.0 → 299.5 십억 위안 (2024→2029E)", "참고만: " + ex("CIC").reason.split(".")[0]],
    ["IMARC", "글로벌 인포테인먼트(헤드유닛·IVI)", "211억 → 412억 달러 (중간 기획안)", "제외: 구판, 정의 다름"],
    ["MarketsandMarkets", "중국 디지털 콕핏 장비(계기판·IVI·HUD·DMS)", "418억 달러(2025), CAGR 9.4% (중간 기획안)", "제외: 자체 글로벌 합계보다 큼, CAGR 불일치"],
  ], { colW: [135, 300, 262, 200], rowH: 52, fontSize: 10.5, hiRow: 1 });
  summary(s, 52, 440, 859, "원칙: 차트 하나 = 출처 하나 = 기준 하나", { size: 12.5 });
}
{
  const s = ap("A2. 점유율 집계 기준: 탑재량, 연간 vs 누적만 비교", "Gasgoo, Omdia, CPCA, CAAM(sohu 재인용) · 규칙은 자체 정리");
  H.sub(s, colF, "지표별 기준과 쓰지 않은 것");
  const s03 = sg("S03");
  H.plainTable(s, 32.4, 168, 897, [
    ["지표", "기준", "비교 방식", "쓰지 않은 것"],
    ["콕핏 SoC (16쪽)", "중국 승용차 탑재량 · Gasgoo", "2025 연간 vs 2026.1~9 누적", "1~6월·1~7월 누적(서로 겹침), 2024 연간(원문 없음)"],
    ["제어기 공급사 (16쪽)", "중국 승용차 탑재량 · Gasgoo", "2025 연간", "–"],
    ["음성 솔루션 (17쪽)", "중국 승용차 탑재량 · Gasgoo", "2025 연간 vs 2026.1~9 누적", "Cerence 16.9%(어느 기간에도 없음)"],
    ["디스플레이 (19쪽)", "글로벌 출하량 · Omdia", "2019 · 2025 · 2026 전망", "–"],
    ["NEV 침투율 (11쪽)", "중국 소매 · CPCA", "연간 3개 연도", "2026.10 단월 67.5%(월간)"],
    ["중국 브랜드 점유율", `CAAM · ${s03.value} (2026.1~8, 재인용)`, "단일 수치만", "2020~2025 시계열(CAAM·CPCA 혼합)"],
  ], { colW: [150, 230, 200, 317], rowH: 40, fontSize: 10.5 });
}
{
  const s = ap("A3. 기업 매출: 사업 범위가 달라 순위가 아니다", "LG전자 실적발표, SmartToday(하만, 재인용), 한국경제(모비스), 각 사 연차보고서·IR");
  H.sub(s, colL, "한국 전장 기업 2025");
  H.sub(s, colR, "중국 콕핏 관련 기업 2025");
  H.plainTable(s, 32.4, 168, 435, [["기업", "매출", "범위"], ...CH14.rows.map((r) => [r[0], krw(r[1]), r[2]])], { colW: [130, 125, 180], rowH: 48, fontSize: 10.5 });
  H.plainTable(s, 491.8, 168, 438, [["기업", "매출(원문 통화)", "범위"], ...CH15.rows], { colW: [150, 188, 100], rowH: 48, fontSize: 10.5 });
  summary(s, 52, 440, 859, `통화·범위가 달라 합산·순위 비교 불가 (Desay SV 2026 상반기 콕핏 / 해외 매출 증가율: ${sg("S07").value}, 재인용)`, { size: 11.5 });
}
{
  const s = ap("A4. 기술 병목 4가지", "조원 조사(황세아) 정리, 미국 BIS 규정, 공업정보화부 OTA 통지");
  H.sub(s, colF, "카포테인먼트를 막는 것");
  [["① 칩 · 연산", "첨단 반도체 공급 제약과 연산 병목. 미국 BIS 규정으로 공급망 분리 압력"],
   ["② OS 파편화", "완성차마다 다른 OS·API → 앱·콘텐츠 기업이 차종마다 따로 최적화해야 함"],
   ["③ 온디바이스 AI", "팬 없는 대시보드 방열·극한 온도 → 연산 과부하 시 속도 저하. 경량 모델 구조로 대응"],
   ["④ 데이터 규제", "데이터 안보 규정·OTA 사전 관리와 빠른 업데이트가 충돌"]].forEach(([t, b], i) =>
    box(s, 40 + (i % 2) * 448, 172 + Math.floor(i / 2) * 140, 432, 126, t, b, { fill: i % 3 === 0 ? C.tint : C.band, size: 13.5 }));
}
{
  const s = ap("A5. 한국 기업의 돌파구: 완성차는 빠른 추격, 부품은 통합 솔루션", "현대차그룹 뉴스룸, LG전자 보도자료(TechInsights, 재인용), IMD(2026), Stockstar(재인용), Gasgoo · 전략은 조원 조사 정리");
  H.sub(s, colL, "완성차");
  H.sub(s, colR, "부품 · 전장");
  box(s, 40, 172, 420, 140, "빠른 추격(패스트 팔로워)", "· Pleos Connect: 2030년 2,000만 대 적용 목표\n· 벤치마킹: 테슬라 OTA, 지커 음향·조명·시트 통합, 리오토 가족 공간\n· 차별화: 직관적 조작과 상황별 모드(우리 시연)", { size: 11.5 });
  box(s, 500, 172, 420, 140, "B2B 공급 → 통합 솔루션", `· LG전자 텔레매틱스 ${sg("S09").value}, 하만 중국 제어기 10위\n· 현지 지도·음악·영상·음성 플랫폼과 제휴\n· 기본 편의는 기본 제공, 고급 음향·좌석·콘텐츠는 옵션·라이선스`, { fill: C.band, size: 11.5 });
  summary(s, 52, 330, 859, `IMD 미래준비도 2026: ${sg("S08").value}  vs  한국 브랜드 중국 점유율 ${sg("S02").value}(2026.9)`, { size: 12 });
  note(s, "IMD 순위는 대형 상장 완성차의 미래준비도이며 카포테인먼트 전용 순위가 아님", 52, 368, 859);
}
{
  const s = ap("A6. 용어 정리", "자체 작성");
  H.sub(s, colF, "용어");
  const rows = [["용어", "뜻"], ["스마트 콕핏", "대화면·음성·연결 기능을 갖춘 차량 실내 디지털 환경"], ["인포테인먼트(IVI)", "정보(Information)+오락(Entertainment). 내비·음악·영상 등"],
    ["콕핏 도메인 컨트롤러", "여러 화면·음향·음성을 한 컴퓨터로 묶어 제어하는 장치"], ["SoC", "CPU·GPU·NPU를 한 칩에 담은 반도체(예: 퀄컴 8295)"], ["NPU · TOPS", "AI 연산 전용 칩 · 초당 조 단위 연산 성능"],
    ["OTA", "무선으로 차량 소프트웨어를 업데이트"], ["NEV", "신에너지차(순수 전기차+플러그인 하이브리드 등)"], ["L3 · L4", "조건부 자율주행 · 특정 조건에서 운전자 개입 없는 자율주행"],
    ["매직글라스", "전기로 투명도를 바꾸는 유리(조광 유리)"], ["GB 4094 · GB 7258", "중국 국가표준: 조작 장치 표시 · 차량 운행 안전 기술 조건"], ["BIS", "미국 상무부 산업안보국(커넥티드카 규정 담당)"]];
  s.addTable(rows.map((r, i) => r.map((v, j) => ({ text: v, options: i === 0 ? { bold: true, color: "FFFFFF", fill: { color: C.deep }, align: "center" }
    : { bold: j === 0, color: j === 0 ? C.main : C.ink, fill: { color: j === 0 ? C.tint : "FFFFFF" }, border: [{ type: "none" }, { type: "none" }, { pt: 0.5, color: "D9D9D9" }, { type: "none" }] } }))),
    { x: p(32.4), y: p(168), w: p(897), colW: [p(190), p(707)], rowH: p(25), fontFace: F.r, fontSize: 10.5, margin: [0, 0.06, 0, 0.06], valign: "middle" });
}

// ═════════ 42. (발표장용 숨김 장표) 캐릭터 테마 실제 화면: 현대차그룹 보도 사진 원본 인용 ═════════
if (LOCAL) {
  const s = slide(); s.hidden = true;
  if (s._n !== LOCAL_SLIDE) throw new Error(`숨김 장표 번호 ${s._n} ≠ ${LOCAL_SLIDE}`);
  H.content(s, { section: "Our Service", title: "캐릭터 테마 실제 화면: 현대차 × 포켓몬코리아", icon: null, n: s._n, source: "현대자동차그룹 뉴스룸" });
  [["hyundai_pokemon_2.jpg", "피카츄 전광석화", "홈 카드 6장 · 계기판 배경 · 시동 화면이 함께 바뀜"], ["hyundai_pokemon_3.jpg", "메타몽 월드", "같은 화면 구성에 다른 캐릭터 · 색 테마 적용"]].forEach(([f, t, b], i) => {
    const x = i ? 491.8 : 32.4, c = { x, r: x + 438 };
    H.sub(s, c, t);
    s.addImage({ path: PRESS(f), x: p(x), y: p(170), w: p(438), h: p(246.4) });
    s.addText(b, { x: p(x), y: p(422), w: p(438), h: p(20), fontFace: F.r, fontSize: 10.5, color: C.ink, margin: 0 });
  });
  note(s, "현대자동차그룹 뉴스룸 보도 사진(2026.02.23) 원본 인용 · 캐릭터 © Nintendo / Creatures Inc. / GAME FREAK inc. · 수업 발표용, 배포 금지", 32.4, 450, 897);
  s.addText("← 라이브 시연(32쪽)으로", { x: p(32.4), y: p(478), w: p(180), h: p(22), valign: "middle", fontFace: F.b, fontSize: 10.5, bold: true, color: C.main, margin: 0, hyperlink: { slide: 32 } });
  s.addNotes("숨김 장표: 32쪽 '캐릭터 테마 실제 화면 보기'로만 들어오고, 왼쪽 아래 버튼으로 32쪽에 돌아감.");
}

// ── 노트: 팀 대본(발표대본.docx → data/script.json) + 출처 세부 메모 ──
{ const byN = Object.fromEntries(SCRIPT.slides.map((x) => [x.n >= 31 ? x.n + 1 : x.n, x]));   // 31쪽 콘셉트 영상 삽입으로 팀 대본 31쪽 이후 +1
  ALL.forEach((s) => { const sc = byN[s._n], parts = [];
    if (sc) parts.push(`[${sc.who || ""}]\n${sc.text}`);
    if (s._memo.length) parts.push(`\n(참고) ${s._memo.join(" / ")}`);
    if (parts.length) s._raw(parts.join("\n")); }); }
pres.writeFile({ fileName: out }).then((f) => console.log("ok", f, "slides", N));
