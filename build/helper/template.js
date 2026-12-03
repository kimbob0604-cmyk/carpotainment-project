// 리서치 피칭 덱 양식 템플릿(편집 가능, KUVIC 색) — 15장, 장 유형을 한 장씩
const P = require("pptxgenjs");
const pres = new P(); pres.layout = "LAYOUT_WIDE"; pres.author = ""; pres.company = ""; pres.title = ""; pres.subject = "";
const H = require("./deck.js")(pres, {
  logoText: "LOGO",
  sectionSlides: { "Intro": 2, "Investment Point 1": 6, "Investment Point 2": 6, "Risk Point": 11, "Estimates": 11, "Valuation": 14, "Appendix": 12 },
  homeSlide: 13,
});
const { C, F, p, A } = H;
const out = process.argv[2] || "template.pptx";

// 1. 표지 ─ 검정 배경, 상단 크림슨 물결, 하단 크림슨 50% 띠, 회사 로고·종목명·한 줄 카피, 우측 팀 명단
{
  const s = pres.addSlide(); s.background = { color: C.coverBg };
  s.addImage({ path: A("cover_top.png"), x: 0, y: 0, w: p(820), h: p(66) });
  s.addShape(pres.shapes.RECTANGLE, { x: 0, y: p(506), w: 13.333, h: p(34), fill: { color: C.main, transparency: 50 }, line: { type: "none" } });
  s.addText("COMPANY LOGO", { x: p(67), y: p(176), w: p(566), h: p(135), fontFace: F.xb, fontSize: 60, bold: true, italic: true, color: "FFFFFF", margin: 0, valign: "middle" });
  s.addText("회사명(000000, KQ)", { x: p(32), y: p(353), w: p(640), h: p(57), fontFace: F.xb, fontSize: 48, bold: true, color: "FFFFFF", margin: 0, valign: "middle" });
  s.addText("한 줄 투자 카피 is REAL", { x: p(32), y: p(414), w: p(560), h: p(33), fontFace: F.b, fontSize: 28, bold: true, color: C.hi, margin: 0, valign: "middle" });
  s.addText("Research Team",
    { x: p(700), y: p(314), w: p(236), h: p(20), align: "right", fontFace: F.b, fontSize: 14, bold: true, color: "FFFFFF", margin: 0 });
  ["팀원1", "팀원2", "팀원3", "팀원4", "팀원5", "팀원6"].forEach((nm, i) => {
    s.addText(nm, { x: p(754), y: p(341 + i * 23.4), w: p(45), h: p(16), fontFace: F.b, fontSize: 13, bold: true, color: "FFFFFF", margin: 0 });
    s.addText("id@email.com", { x: p(803), y: p(343 + i * 23.4), w: p(133), h: p(13), fontFace: F.r, fontSize: 10, color: "FFFFFF", margin: 0 });
  });
}

// 본문 A: 좌 누적막대 + 우 원형 2개 + 회색 점선 요약 박스
function contentA(s) {
  H.content(s, { section: "Intro", title: "제목은 한 줄 결론으로", icon: "icon_factory.png", n: s._n, source: "DART, 자체 추정" });
  H.sub(s, "L", "사업부별 실적", "(단위 : 십억 원)");
  H.sub(s, "R", "동사 매출 비중 변화", "(단위 : %)");
  const cats = ["2025A", "2026E", "2027E", "2028E"];
  s.addChart(pres.charts.BAR, [
    { name: "제품 A", labels: cats, values: [12.8, 32.8, 55.1, 92.9] },
    { name: "제품 B", labels: cats, values: [0.4, 0.8, 10.5, 32.1] },
    { name: "제품 C", labels: cats, values: [33.6, 44.3, 60, 76.5] },
    { name: "기타", labels: cats, values: [17.7, 25.1, 18.8, 20.5] },
  ], { ...H.chartBase, x: p(32), y: p(168), w: p(436), h: p(290), barDir: "col", barGrouping: "stacked", barGapWidthPct: 60,
    chartColors: H.PALETTE.slice(0, 4), showValue: true, showLegend: true, dataLabelFormatCode: "0.0", dataLabelColor: "FFFFFF", valAxisMaxVal: 250, valAxisMajorUnit: 50 });
  s.addText("CAGR 46.5%", { x: p(110), y: p(215), w: p(150), h: p(30), rotate: -22, fontFace: F.xb, fontSize: 14, bold: true, color: C.main, margin: 0 });
  [["2025", 528, [34.7, 1.6, 4.5, 52.4, 6.8]], ["1H26", 742, [44.9, 0.7, 6.3, 43.0, 5.1]]].forEach(([lab, x, v]) => {
    s.addText(lab, { shape: pres.shapes.RECTANGLE, x: p(x), y: p(175), w: p(137), h: p(30), fill: { color: C.main }, line: { type: "none" },
      fontFace: F.b, fontSize: 15, bold: true, color: "FFFFFF", align: "center", margin: 0,
      shadow: { type: "outer", color: "000000", opacity: 0.3, blur: 2, offset: 2, angle: 90 } });
    s.addChart(pres.charts.PIE, [{ name: lab, labels: ["주력 패키지", "레이저 모듈", "군수 패키지", "군수 장비", "기타"], values: v }],
      { x: p(x - 20), y: p(210), w: p(180), h: p(190), chartColors: H.PALETTE, showLegend: false,
        showPercent: true, dataLabelFormatCode: "0.0%", dataLabelFontSize: 10, dataLabelColor: "000000", dataLabelFontFace: F.r });
  });
  s.addText(["주력 패키지", "레이저 모듈", "군수 패키지", "군수 장비", "기타"].flatMap((nm, k) => [{ text: "■ ", options: { color: H.PALETTE[k] } }, { text: nm + (k < 4 ? "   " : ""), options: { color: "000000" } }]), { x: p(500), y: p(406), w: p(420), h: p(16), align: "center", fontFace: F.r, fontSize: 8.5, color: "000000", margin: 0 });
  s.addText("요약 한 줄: 34.7%에서 44.9%로 대폭 확대", { x: p(525), y: p(426.5), w: p(367), h: p(31), fill: { color: C.band },
    line: { color: C.rule, width: 1.5, dashType: "dash" }, align: "center", fontFace: F.b, fontSize: 13, bold: true, color: "000000", margin: 0 });
}
const add = (n) => { const s = pres.addSlide(); s._n = n; return s; };

// 2. 본문 A
contentA(add(2));
// 3. 오버레이 메시지 (같은 장 위에 검은 막 + 36pt 문장)
{ const s = add(3); contentA(s); H.overlay(s);
  H.message(s, [["호실적·추가 수주가\n확인되며 "], ["+236% 상승", "hi"]], { x: 330, y: 120, w: 520, h: 110 }); }
// 4. 스포트라이트 (막 위 흰 카드로 한 요소만 다시 보여 주고 옆에 메시지)
{ const s = add(4); contentA(s); H.overlay(s);
  H.card(s, 482, 160, 455, 265);
  [["2025", 528, [34.7, 1.6, 4.5, 52.4, 6.8]], ["1H26", 742, [44.9, 0.7, 6.3, 43.0, 5.1]]].forEach(([lab, x, v]) => {
    s.addText(lab, { shape: pres.shapes.RECTANGLE, x: p(x), y: p(175), w: p(137), h: p(30), fill: { color: C.main }, line: { type: "none" }, fontFace: F.b, fontSize: 15, bold: true, color: "FFFFFF", align: "center", margin: 0 });
    s.addChart(pres.charts.PIE, [{ name: lab, labels: ["a", "b", "c", "d", "e"], values: v }], { x: p(x - 20), y: p(210), w: p(180), h: p(190),
      chartColors: H.PALETTE, showLegend: false, showPercent: true, dataLabelFontSize: 10, dataLabelFontFace: F.r });
  });
  H.message(s, [["통신용 패키지", "hi"], [" 매출\n34.7%에서 44.9%로 확대"]], { x: 20, y: 250, w: 450, h: 100, size: 30 }); }
// 5. 투자의견 장
{ const s = add(5); s.background = { color: "FFFFFF" }; H.header(s, "Intro"); H.home(s); H.footer(s, 5);
  s.addText("COMPANY LOGO", { x: p(242), y: p(90), w: p(476), h: p(71), align: "center", fontFace: F.xb, fontSize: 48, bold: true, italic: true, color: C.main, margin: 0 });
  ["투자의견 : BUY", "목표주가 : ₩ 40,000", "상승여력 : 51.5%"].forEach((t, i) =>
    s.addText(t, { x: p(180), y: p(226 + i * 85), w: p(600), h: p(60), align: "center", fontFace: F.xb, fontSize: 54, bold: true, color: C.rose, margin: 0,
      shadow: { type: "outer", color: C.main, opacity: 0.5, blur: 3, offset: 2, angle: 90 } })); }
// 6. 투자포인트 표지
{ const s = add(6); H.divider(s, "Investment Point 1", "투자포인트 1. 한 줄로 쓰는 투자포인트 제목!", { icon: "icon_drop.png" }); H.footer(s, 6); }
// 7. 투자포인트 목차
{ const s = add(7); s.background = { color: "FFFFFF" }; H.header(s, "Investment Point 1");
  H.titleBar(s, "투자포인트 1. 한 줄로 쓰는 투자포인트 제목!", { icon: "icon_drop.png" }); H.footer(s, 7);
  H.menu(s, ["① 첫 번째 근거 문장", "② 두 번째 근거 문장"], 0); }
// 본문 B: 좌 막대 + 우 표, 우상단 ▶ 부록 칩
function contentB(s) {
  H.content(s, { section: "Investment Point 1", title: "고객사 4배 증산: 수요는 이미 생산능력을 넘어섰다", icon: "icon_net.png", n: s._n,
    source: "회사 발표, 언론 종합", chipLabel: "A23 근거", chipTarget: 12 });
  H.sub(s, "L", "고객사 생산능력 (기준 분기 = 1.0)", "(단위 : 배)");
  H.sub(s, "R", "고객사 증산 관련 발표 내용");
  s.addChart(pres.charts.BAR, [{ name: "CAPA", labels: ["FY4Q25", "FY4Q26", "향후 5개 분기"], values: [0.6, 1.0, 4.0] }],
    { ...H.chartBase, x: p(32), y: p(176), w: p(436), h: p(292), barDir: "col", barGapWidthPct: 70, chartColors: [C.blush, C.blush, C.main],
      showValue: true, dataLabelFormatCode: "0.0", dataLabelPosition: "outEnd", dataLabelColor: "000000", valAxisHidden: true, valAxisLineShow: false, showLegend: false });
  H.plainTable(s, 491.8, 168.5, 435, [
    ["구분", "고객사 관련 내용"], ["시장 지위", "글로벌 점유율 약 70%"], ["최근 실적", "출하량 YoY +80% 이상,\n그럼에도 수요가 공급 초과"],
    ["증산 계획", "향후 5개 분기에 걸쳐 출하량 약 4배 확대"], ["계약 구조", "주요 고객과 약 3년 단위 장기공급계약,\n일부 take-or-pay 조건 포함"]],
    { colW: [107.7, 327.4], rowH: 60.8, fontSize: 10.5 });
}
// 8. 본문 B
contentB(add(8));
// 9. 질문 던지기 오버레이
{ const s = add(9); contentB(s); H.overlay(s);
  H.message(s, [["Q. 향후 "], ["수요", "hi"], ["가 가파르게 늘어나는 이유?"]], { x: 130, y: 230, w: 700, h: 60, size: 30 }); }
// 10. 결론 카드 (어두운 막 + 키워드 흰 칩 + 큰 흰 카드)
{ const s = add(10); s.background = { color: "FFFFFF" }; H.header(s, "Investment Point 2"); H.home(s); H.overlay(s, { alpha: 0.72 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p(140), y: p(89), w: p(190), h: p(64), rectRadius: 0.15, fill: { color: "FFFFFF" }, line: { type: "none" } });
  s.addText("전기적 연결", { x: p(140), y: p(89), w: p(190), h: p(64), align: "center", valign: "middle", fontFace: F.xb, fontSize: 30, bold: true, color: C.main, margin: 0 });
  s.addText("의 광학 전환에 따른 신규 시장 확대", { x: p(336), y: p(89), w: p(560), h: p(64), valign: "middle", fontFace: F.xb, fontSize: 30, bold: true, color: "FFFFFF", margin: 0 });
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p(65), y: p(184), w: p(830), h: p(284), rectRadius: 0.3, fill: { color: "FFFFFF" }, line: { type: "none" } });
  s.addText([{ text: "Scale-Out: 플러거블 → ", options: { align: "center" } }, { text: "CPO", options: { color: C.main, align: "center", breakLine: true } }, { text: "Scale-Up: 구리 → ", options: { align: "center" } }, { text: "CPO", options: { color: C.main, align: "center" } }],
    { x: p(65), y: p(184), w: p(830), h: p(284), align: "center", valign: "middle", fontFace: F.b, fontSize: 30, bold: true, color: C.ink, margin: 0, lineSpacingMultiple: 1.15 });
  H.footer(s, 10); }
// 11. 추정 논리 수식 블록
{ const s = add(11); H.content(s, { section: "Estimates", title: "매출 추정", icon: null, n: 11, source: "DART, 자체 추정", chipLabel: "A9 펌프", chipTarget: 12 });
  H.sub(s, "F", "2028E 제품 매출 추정 논리");
  const top = [["제품 매출", C.main, "FFFFFF"], ["출하량", C.tint, C.main], ["달러 판가", C.blush, C.main], ["환율", C.rose, "FFFFFF"]];
  const bot = ["929억 원", "172.4만 개", "39.9달러", "1,350원"];
  top.forEach(([t, bg, fg], i) => {
    s.addText(t, { shape: pres.shapes.RECTANGLE, x: p(44 + i * 225), y: p(176), w: p(197), h: p(140), fill: { color: bg }, line: { type: "none" }, align: "center", fontFace: F.b, fontSize: 13, bold: true, color: fg, margin: 0 });
    s.addText(bot[i], { shape: pres.shapes.RECTANGLE, x: p(44 + i * 225 - (i ? 14 : 0)), y: p(352), w: p(i === 0 || i === 3 ? 211 : 225), h: p(96), fill: { color: i === 0 ? C.main : top[i][1] }, line: { type: "none" }, align: "center", fontFace: F.xb, fontSize: 26, bold: true, color: i === 0 || i === 3 ? "FFFFFF" : C.main, margin: 0 });
    if (i) s.addText(i === 1 ? "=" : "×", { shape: pres.shapes.OVAL, x: p(234 + (i - 1) * 225), y: p(225), w: p(42), h: p(42), fill: { color: "FFFFFF" }, line: { color: C.main, width: 1.5 }, align: "center", fontFace: F.b, fontSize: 18, bold: true, color: C.main, margin: 0 });
  }); }
// 12. 재무표 (Appendix A1)
{ const s = add(12); H.content(s, { section: "Appendix", title: "Appendix A1. 재무제표 ① 포괄손익계산서·현금흐름표", icon: null, n: 12, source: "자체 작성" });
  H.sub(s, "L", "포괄손익계산서"); H.sub(s, "R", "현금흐름표");
  H.finTable(s, 32.4, 168, 435, [["", "2024", "2025", "2026E", "2027E", "2028E"],
    ["매출액", "44.5", "64.1", "103.5", "144.4", "222.1"], ["YoY(%)", "-7.1%", "44.0%", "61.5%", "39.5%", "53.8%"],
    ["매출원가", "35.0", "46.2", "69.2", "92.7", "138.9"], ["매출총이익", "9.5", "17.9", "34.3", "51.7", "83.2"],
    ["GPM(%)", "21.2%", "27.9%", "33.2%", "35.8%", "37.5%"], ["판매비와관리비", "10.9", "10.5", "13.0", "16.3", "21.8"],
    ["영업이익", "-1.5", "7.4", "21.3", "35.3", "61.4"], ["OPM(%)", "적자", "11.5%", "20.5%", "24.5%", "27.6%"]],
    { subtotal: [0, 3, 6], ratio: [1, 4, 7], rowH: 24, fontSize: 10.5 });
  H.finTable(s, 491.8, 168, 435, [["", "2024", "2025", "2026E", "2027E", "2028E"],
    ["영업현금흐름", "2.0", "7.2", "19.9", "25.2", "39.8"], ["당기순이익", "-7.6", "10.4", "17.9", "29.3", "50.0"],
    ["감가상각비", "3.1", "3.2", "3.5", "4.1", "6.0"], ["투자활동현금흐름", "16.9", "-13.0", "-20.5", "-29.1", "-6.3"],
    ["CapEx", "-1.7", "-4.2", "-18.6", "-27.4", "-5.0"], ["재무활동현금흐름", "-1.5", "-1.9", "28.1", "2.5", "4.1"], ["기말현금", "38.9", "31.3", "58.8", "57.4", "95.0"]],
    { subtotal: [0, 3, 5, 6], rowH: 24, fontSize: 10.5 }); }
// 13. 발표자료 본문 장표 리스트 (홈 버튼 목적지, 칸마다 하이퍼링크)
{ const s = add(13); H.content(s, { section: null, title: "발표자료 본문 장표 리스트", icon: null, n: 13 });
  const cols = [["INTRO", 2, [["주가 추이", 2], ["시장의 질문 변화", 3], ["투자의견", 5]]], ["Investment Point 1", 6, [["투자포인트 1 표지", 6], ["근거 ①", 8], ["근거 ②", 9]]],
    ["Investment Point 2", 10, [["투자포인트 2 표지", 10]]], ["Risk Point", 11, [["리스크", 11]]], ["Estimates", 11, [["매출 추정", 11], ["재무표", 12]]], ["Valuation", 14, [["Peer PER", 14], ["결론: BUY", 14]]]];
  cols.forEach(([h, t, items], i) => {
    const x = 30 + i * 150;
    s.addText(h, { shape: pres.shapes.RECTANGLE, x: p(x), y: p(138), w: p(142), h: p(35), fill: { color: C.mist }, line: { type: "none" }, align: "center", fontFace: F.b, fontSize: 10, bold: true, color: C.ink, margin: 0,
      shadow: { type: "outer", color: "000000", opacity: 0.2, blur: 2, offset: 1.5, angle: 90 } });
    items.forEach(([lab, tg], k) => s.addText(lab, { shape: pres.shapes.RECTANGLE, x: p(x), y: p(179 + k * 38.5), w: p(142), h: p(33), fill: { color: C.main }, line: { type: "none" }, align: "center", fontFace: F.b, fontSize: 9.5, bold: true, color: "FFFFFF", margin: 0,
      shadow: { type: "outer", color: "000000", opacity: 0.25, blur: 2, offset: 1.5, angle: 90 } }) || H.hot(s, x, 179 + k * 38.5, 142, 33, tg));
    H.hot(s, x, 138, 142, 35, t);
  });
  s.addText("Appendix 장표 리스트 ▶", { shape: pres.shapes.RECTANGLE, x: p(752), y: p(462), w: p(175), h: p(29), fill: { color: C.mist }, line: { type: "none" }, align: "center", fontFace: F.b, fontSize: 11, bold: true, color: C.ink, margin: 0 }); H.hot(s, 752, 462, 175, 29, 15); }
// 14. 마무리 (검정 배경 + 54pt 밝은 크림슨)
{ const s = add(14); s.background = { color: "000000" }; H.header(s, "Valuation", { dark: true });
  s.addText("COMPANY LOGO", { x: p(170), y: p(54), w: p(620), h: p(149), align: "center", valign: "middle", fontFace: F.xb, fontSize: 64, bold: true, italic: true, color: "FFFFFF", margin: 0,
    glow: { size: 12, opacity: 0.6, color: C.bright } });
  ["투자의견 : BUY", "목표주가 : ₩ 40,000", "상승여력 : 51.5%"].forEach((t, i) =>
    s.addText(t, { x: p(180), y: p(250 + i * 85), w: p(600), h: p(60), align: "center", fontFace: F.xb, fontSize: 54, bold: true, color: C.hi, margin: 0 }));
  H.footer(s, 14); }
// 15. 용어 정리
{ const s = add(15); H.content(s, { section: "Appendix", title: "Appendix A18. 용어 정리 ①", icon: null, n: 15, source: "자체 작성" });
  H.sub(s, "F", "용어 정리 (1)");
  const rows = [["용어", "정의"], ["광 인터커넥트", "전기 대신 빛으로 GPU·서버·데이터센터를 연결해 데이터를 주고받는 방식"], ["Scale-Up", "GPU들을 초고속·저지연으로 연결해 하나의 큰 시스템처럼 작동하게 확장하는 방식"],
    ["Scale-Out", "여러 서버·랙을 네트워크로 연결해 전체 처리 능력을 확장하는 방식"], ["CPO", "스위치 칩 등 연산·통신 반도체와 광엔진을 하나의 패키지에 함께 배치하는 기술"]];
  s.addTable(rows.map((r, i) => r.map((v, j) => ({ text: v, options: i === 0 ? { bold: true, color: "FFFFFF", fill: { color: C.deep }, align: "center" }
      : { bold: j === 1, color: j === 0 ? C.main : C.ink, fill: { color: j === 0 ? C.tint : "FFFFFF" }, border: [{ type: "none" }, { type: "none" }, { pt: 0.5, color: "D9D9D9" }, { type: "none" }] } }))),
    { x: p(32.4), y: p(170), w: p(895), colW: [p(150), p(745)], rowH: p(18), fontFace: F.r, fontSize: 9, margin: [0, 0.06, 0, 0.06], valign: "middle" }); }

pres.writeFile({ fileName: out }).then((f) => console.log("ok", f));
