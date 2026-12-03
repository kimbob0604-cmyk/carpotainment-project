// 리서치 피칭 덱 양식 헬퍼 — 원 양식에서 실측한 배치에 KUVIC 색(크림슨 900000 + 차트 팔레트)을 입힌 판
// 좌표는 양식 실측과 같은 pt 단위(960×540pt = 13.333×7.5in)로 받고 내부에서 인치로 바꾼다.
const path = require("path");
const A = (f) => path.join(__dirname, "assets", f);
const p = (v) => v / 72;

const C = {
  main: "900000",      // KUVIC 크림슨 주색: 제목 바·소제목 막대·표 헤더·단일 계열 차트
  deep: "5A0000",      // 재무표 헤더
  deepInk: "3D0000",   // 강조 박스 테두리
  bright: "B80010",    // 어두운 배경 위 로고 광채
  rose: "B86B7F", blush: "E2C8C5", tan: "D3B2A1", mist: "EEE0DE", gray: "84888B", // KUVIC 차트 색
  tint: "F6ECEC",      // 표 강조 행·차트 강조 구간 배경
  hi: "FF5A66",        // 어두운 오버레이 위 강조 글자 (크림슨은 검정 위에서 안 읽혀 밝게)
  warnDark: "D3B2A1",  // 어두운 오버레이 위 하락·경고 글자 (강조색과 겹치지 않게 탄색)
  red: "C71E1F",       // 흰 배경 위 경고
  ink: "1E1E1E", unit: "898989", navOff: "BFBFBF", rule: "7F7F7F", band: "F2F2F2",
  coverBg: "0C0C0C",
};
const F = { r: "Pretendard", b: "Pretendard", xb: "Pretendard ExtraBold" };
let SECTIONS = ["Intro", "Investment Point 1", "Investment Point 2", "Risk Point", "Estimates", "Valuation", "Appendix"];
let NAV_X = [234, 295, 422, 550, 635, 720, 800];

module.exports = function (pres, cfg = {}) {
  const links = cfg.sectionSlides || {}; // { "Intro": 2, ... } → 트래커 클릭 시 이동할 슬라이드
  const homeSlide = cfg.homeSlide;       // 홈 버튼이 가는 '발표자료 본문 장표 리스트'
  const logo = cfg.logoText || "LOGO";
  if (cfg.sections) { SECTIONS = cfg.sections; NAV_X = cfg.navX; }
  const logoSize = cfg.logoSize || 19;

  function link(n) { return n ? { slide: n } : undefined; }
  // 글자에 링크를 걸면 파워포인트가 밑줄·파란색을 입히므로, 투명 그림을 덮어 장 이동 링크를 건다
  function hot(s, x, y, w, h, n) { if (n) s.addImage({ path: A("clear.png"), x: p(x), y: p(y), w: p(w), h: p(h), hyperlink: { slide: n } }); }

  // ── 상단: 로고 + 섹션 트래커 ───────────────────────
  function header(s, active, { dark = false } = {}) {
    s.addText(logo, { x: p(17), y: p(9), w: p(150), h: p(26), fontFace: F.xb, fontSize: logoSize, bold: true, italic: true,
      color: dark ? "FFFFFF" : C.main, margin: 0, valign: "middle" });
    SECTIONS.forEach((name, i) => {
      if (name === "Appendix" && active !== "Appendix") return; // 본문 장에서는 Appendix 칸을 숨김
      const on = name === active;
      s.addText(name, { x: p(NAV_X[i] - 4), y: p(12), w: p(name.length * 6.2 + 10), h: p(18), margin: 0,
        fontFace: F.r, fontSize: 11, bold: on, color: on ? (dark ? "FFFFFF" : "000000") : C.navOff });
      hot(s, NAV_X[i] - 4, 11, name.length * 6.2 + 10, 24, links[name]);
    });
  }
  // ── 제목 바: 오른쪽 위만 둥근 크림슨 바 + 흰 아이콘 + 20pt 굵은 흰 글씨 ──
  function titleBar(s, text, { icon = "icon_factory.png", w } = {}) {
    // 글자 길이에 맞춰 바 길이를 늘림(최소 477pt). 한글 1자≈20pt, 영문·숫자≈11pt로 어림
    const est = [...text].reduce((a, ch) => a + (/[\u3131-\uD79D]/.test(ch) ? 20 : ch === " " ? 6 : 11.5), 0);
    w = w || Math.max(477, Math.min(860, (icon ? 66 : 32) + est + 40));
    s.addShape(pres.shapes.ROUND_1_RECTANGLE, { x: p(19.4), y: p(60.5), w: p(w), h: p(43.9), fill: { color: C.main },
      line: { type: "none" }, rectRadius: 0.25,
      shadow: { type: "outer", color: "000000", opacity: 0.35, blur: 3, offset: 2.5, angle: 90 } });
    if (icon) s.addImage({ path: A(icon), x: p(29), y: p(66), w: p(32), h: p(32) });
    s.addText(text, { x: p(icon ? 66 : 32), y: p(60.5), w: p(w - (icon ? 66 : 32) - 8), h: p(43.9), fit: "shrink", margin: 0, valign: "middle",
      fontFace: F.b, fontSize: 20, bold: true, color: "FFFFFF",
      shadow: { type: "outer", color: "000000", opacity: 0.45, blur: 2, offset: 1.5, angle: 45 } });
  }
  // ── 우상단 홈 버튼(장표 리스트로) + ▶ 부록 바로가기 칩 ──
  function home(s, target = homeSlide) {
    s.addShape(pres.shapes.RECTANGLE, { x: p(885.6), y: p(56.9), w: p(47.5), h: p(45.4), fill: { color: "FFFFFF" },
      line: { color: "000000", width: 0.75 } });
    s.addImage({ path: A("home.png"), x: p(893), y: p(63), w: p(33), h: p(33) });
    hot(s, 885.6, 56.9, 47.5, 45.4, target);
  }
  function chip(s, label, target, { x = 805, w = 71 } = {}) {
    s.addText("▶ " + label, { shape: pres.shapes.ROUNDED_RECTANGLE, rectRadius: 0.08, x: p(x), y: p(72.3), w: p(w), h: p(19.9),
      fill: { color: C.main }, line: { type: "none" }, margin: 0, align: "center", valign: "middle",
      fontFace: F.b, fontSize: 7.5, bold: true, color: "FFFFFF" });
    hot(s, x, 72.3, w, 19.9, target);
  }
  // ── 소제목: 크림슨 막대 16.6×29.5pt + 14pt 굵은 글씨, 단위는 오른쪽 회색 ──
  const COL = { L: { x: 32.4, r: 468 }, R: { x: 491.8, r: 930 }, F: { x: 32.4, r: 930 } };
  function sub(s, col, text, unit) {
    const c = COL[col] || col;
    s.addShape(pres.shapes.RECTANGLE, { x: p(c.x), y: p(131.8), w: p(16.6), h: p(29.5), fill: { color: C.main }, line: { type: "none" } });
    s.addText(text, { x: p(c.x + 24), y: p(131.8), w: p(c.r - c.x - 130), h: p(29.5), margin: 0, valign: "middle",
      fontFace: F.b, fontSize: 14, bold: true, color: C.ink });
    if (unit) s.addText(unit, { x: p(c.r - 130), y: p(131.8), w: p(130), h: p(29.5), margin: 0, valign: "middle", align: "right",
      fontFace: F.r, fontSize: 10.5, color: C.unit });
  }
  // ── 하단: 가운데 쪽번호(크림슨 12pt 굵게) + 오른쪽 출처(9pt 회색 기울임) ──
  function footer(s, n, source) {
    s.addText(String(n), { x: p(430), y: p(510), w: p(100), h: p(22), align: "center", margin: 0, fontFace: F.b, fontSize: 12, bold: true, color: C.main });
    if (source) s.addText("출처: " + source, { x: p(560), y: p(500), w: p(376), h: p(16), align: "right", margin: 0,
      fontFace: F.r, fontSize: 9, color: C.unit });
  }
  function content(s, { section, title, icon, n, source, chipLabel, chipTarget, titleW }) {
    s.background = { color: "FFFFFF" };
    header(s, section); titleBar(s, title, { icon, w: titleW }); home(s);
    if (chipLabel) chip(s, chipLabel, chipTarget);
    footer(s, n, source);
  }
  // ── 오버레이: 검정 75% 막 + 36pt ExtraBold 흰 글씨, 키워드만 밝은 크림슨 ──
  // runs 예: [["호실적·추가 수주가\n확인되며 "], ["+236% 상승", "hi"]]
  function runsToText(runs, base) { // eslint-disable-line // base.align 을 모든 run 에 넣어야 줄마다 정렬이 유지됨
    // 줄바꿈(\n)이 들어간 run은 나눠서 breakLine으로 넘긴다: 그래야 첫 문단도 가운데 정렬이 유지됨
    runs = runs.flatMap(([t, tone]) => t.split("\n").map((part, i, arr) => [part, tone, i < arr.length - 1]));
    return runs.filter(([t, , br]) => t || br).map(([t, tone, br]) => ({ text: t, options: { ...base, breakLine: br || undefined,
      color: tone === "hi" ? C.hi : tone === "warn" ? C.warnDark : tone === "main" ? C.main : tone === "rose" ? C.rose : base.color,
      underline: tone === "hi_u" ? { style: "sng", color: C.hi } : undefined,
      ...(tone === "hi_u" ? { color: C.hi } : {}) } }));
  }
  function overlay(s, { alpha = 0.75 } = {}) {
    s.addShape(pres.shapes.RECTANGLE, { x: -0.1, y: -0.1, w: 13.6, h: 7.8, fill: { color: "000000", transparency: Math.round((1 - alpha) * 100) }, line: { type: "none" } });
  }
  function message(s, runs, { x = 300, y = 150, w = 600, h = 110, size = 36, align = "center" } = {}) {
    s.addText(runsToText(runs, { fontFace: F.xb, fontSize: size, bold: true, color: "FFFFFF", align }),
      { x: p(x), y: p(y), w: p(w), h: p(h), align, valign: "middle", margin: 0, lineSpacingMultiple: 1.05,
        shadow: { type: "outer", color: "000000", opacity: 0.6, blur: 4, offset: 2, angle: 90 } });
  }
  // 스포트라이트: 오버레이 위 흰 둥근 카드(그 안에 강조할 차트·표를 다시 얹음)
  function card(s, x, y, w, h, { glow = false } = {}) {
    s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: p(x), y: p(y), w: p(w), h: p(h), rectRadius: 0.12, fill: { color: "FFFFFF" },
      line: glow ? { color: C.hi, width: 2.5 } : { type: "none" },
      shadow: glow ? { type: "outer", color: C.hi, opacity: 0.8, blur: 10, offset: 0, angle: 0 } : undefined });
  }
  // ── 투자포인트 표지: 흰 배경 위 큰 크림슨 바(오른쪽 위 둥근) + 흰 아이콘 + 26pt ──
  function divider(s, section, text, { icon = "icon_drop.png" } = {}) {
    s.background = { color: "FFFFFF" }; header(s, section);
    s.addShape(pres.shapes.ROUND_1_RECTANGLE, { x: p(92), y: p(192), w: p(789), h: p(155), fill: { color: C.main }, line: { type: "none" },
      rectRadius: 0.2, shadow: { type: "outer", color: "000000", opacity: 0.35, blur: 4, offset: 3, angle: 90 } });
    s.addImage({ path: A(icon), x: p(108), y: p(220), w: p(98), h: p(98) });
    s.addText(text, { x: p(220), y: p(192), w: p(640), h: p(155), margin: 0, valign: "middle", fontFace: F.b, fontSize: 26, bold: true, color: "FFFFFF" });
  }
  // ── 투자포인트 목차: ①②를 34pt로, 지금 다룰 항목만 크림슨, 나머지는 옅게 ──
  function menu(s, items, activeIdx) {
    items.forEach((t, i) => s.addText(t, { x: p(97), y: p(237 + i * 111), w: p(780), h: p(36), margin: 0, valign: "middle",
      fontFace: F.b, fontSize: 34, bold: true, color: i === activeIdx ? C.main : C.blush }));
  }
  // ── 표: 재무표(헤더 진한 크림슨, 소계 행 연회색+회색 윗줄, 비율 행 크림슨 기울임) ──
  function finTable(s, x, y, w, rows, { unit = "(단위: 십억 원)", subtotal = [], ratio = [], rowH = 15.5, fontSize = 9 } = {}) {
    const header = rows[0].map((v, j) => ({ text: j === 0 ? unit : v, options: { bold: true, color: "FFFFFF", fill: { color: C.deep },
      align: j === 0 ? "left" : "center", fontSize: j === 0 ? fontSize - 1 : fontSize,
      border: [{ type: "none" }, { type: "none" }, { pt: 1.5, color: C.rule }, { type: "none" }] } }));
    const body = rows.slice(1).map((r, i) => {
      const isSub = subtotal.includes(i), isRatio = ratio.includes(i);
      return r.map((v, j) => ({ text: String(v), options: { align: j === 0 ? "left" : "center", bold: isSub,
        italic: isRatio, color: isRatio ? C.main : C.ink, fill: { color: isSub ? C.band : "FFFFFF" },
        border: [isSub ? { pt: 1, color: C.rule } : { type: "none" }, j === 0 ? { pt: 1, color: C.rule } : { type: "none" }, { type: "none" }, { type: "none" }] } }));
    });
    const n = rows[0].length, firstW = w * 0.3;
    s.addTable([header, ...body], { x: p(x), y: p(y), w: p(w), colW: [p(firstW), ...Array(n - 1).fill(p((w - firstW) / (n - 1)))],
      rowH: p(rowH), fontFace: F.r, fontSize, margin: [0, 0.04, 0, 0.04], valign: "middle" });
  }
  // 일반 비교표: 헤더 크림슨(#900000) 흰 굵은 글씨, 첫 열 연회색 바탕, 가는 회색 가로줄
  function plainTable(s, x, y, w, rows, { colW, rowH = 30, fontSize = 10, hiRow = -1 } = {}) {
    const t = rows.map((r, i) => r.map((v, j) => ({ text: String(v), options: i === 0
      ? { bold: true, color: "FFFFFF", fill: { color: C.main }, align: "center" }
      : { color: C.ink, bold: j === 0 || i === hiRow, fill: { color: i === hiRow ? C.tint : j === 0 ? C.band : "FFFFFF" }, align: "center",
          border: [{ type: "none" }, { type: "none" }, { pt: 0.75, color: "D9D9D9" }, { type: "none" }] } })));
    s.addTable(t, { x: p(x), y: p(y), w: p(w), colW: colW && colW.map(p), rowH: p(rowH), fontFace: F.r, fontSize, valign: "middle", margin: [0, 0.06, 0, 0.06] });
  }
  // ── 차트 공통 옵션: 격자 없음, 축 13pt 검정, 데이터 라벨 12pt, 범례 상단 ──
  const chartBase = {
    catAxisLabelFontFace: F.r, valAxisLabelFontFace: F.r, catAxisLabelFontSize: 11, valAxisLabelFontSize: 11,
    catAxisLabelColor: "000000", valAxisLabelColor: "000000", valGridLine: { style: "none" }, catGridLine: { style: "none" },
    catAxisLineShow: true, valAxisLineShow: true, catAxisLineColor: "000000", valAxisLineColor: "000000",
    dataLabelFontFace: F.r, dataLabelFontSize: 10, legendFontFace: F.r, legendFontSize: 10, legendPos: "t",
  };
  // KUVIC 색 순서: 계열 1개면 C.main, 여러 개면 아래 순서 (막대+꺾은선이면 꺾은선 C.main·막대 C.blush)
  const PALETTE = [C.rose, C.main, C.blush, C.tan, C.mist, C.gray];
  return { hot, C, F, p, A, SECTIONS, header, titleBar, home, chip, sub, footer, content, overlay, message, card, divider, menu, finTable, plainTable, chartBase, PALETTE, runsToText };
};
