"""PPT: 30쪽 뒤에 콘셉트 영상 장표 추가(이후 쪽 번호 +1), 라이브 시연 장표에 시연 첫 화면 QR 추가 (1회 패치)."""
import pathlib, re
p = pathlib.Path(__file__).resolve().parent.parent / 'build' / 'build_deck.js'
s = p.read_text()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


# ── 쪽 번호: 31쪽 영상이 들어가며 뒤가 한 칸씩 밀림 ──
rep('const SEC = { Intro: 2, Market: 7, Players: 14, Cases: 21, "Our Service": 29, Appendix: 35 };\nconst HOME = 34, A1 = 35;',
    'const SEC = { Intro: 2, Market: 7, Players: 14, Cases: 21, "Our Service": 29, Appendix: 36 };\nconst HOME = 35, A1 = 36;')
rep('`J.D. Power, Deloitte, ${RT}`, 30: RT, 31: RT,\n', '`J.D. Power, Deloitte, ${RT}`, 30: RT, 31: RT, 32: RT,\n')
rep('  35: `Frost & Sullivan, CIC, IMARC, MarketsandMarkets, ${RT}`, 36: `Gasgoo, Omdia, CPCA, CAAM, ${RT}`, 37: "LG전자, 한국경제신문, SmartToday, 각 사 IR",\n'
    '  38: `미국 BIS, 중국 공업정보화부, ${RT}`, 39: `현대차그룹, LG전자, IMD, Stockstar, Gasgoo, ${RT}`, 40: RT,',
    '  36: `Frost & Sullivan, CIC, IMARC, MarketsandMarkets, ${RT}`, 37: `Gasgoo, Omdia, CPCA, CAAM, ${RT}`, 38: "LG전자, 한국경제신문, SmartToday, 각 사 IR",\n'
    '  39: `미국 BIS, 중국 공업정보화부, ${RT}`, 40: `현대차그룹, LG전자, IMD, Stockstar, Gasgoo, ${RT}`, 41: RT,')
rep('["Our Service", 29, [["테마 × 모드", 30], ["라이브 시연", 31], ["불만 → 해결", 32], ["마무리", 33]]],',
    '["Our Service", 29, [["테마 × 모드", 30], ["콘셉트 영상", 31], ["라이브 시연", 32], ["불만 → 해결", 33], ["마무리", 34]]],')

# ── 콘셉트 영상 장표 ──
rep('// ═════════ 28. 라이브 시연 ═════════', r'''// ═════════ 31. 콘셉트 영상(우리 조 제작, 1분 53초) ═════════
{
  const s = slide();
  H.content(s, { section: "Our Service", title: "콘셉트 영상: 공간 모드 3가지와 4D 시네마", icon: null, n: s._n, source: "우리 조 제작 콘셉트 영상" });
  H.sub(s, { x: 32.4, r: 572 }, "콘셉트 영상", "1분 53초 · 클릭하면 재생");
  const cover = "data:image/jpeg;base64," + require("fs").readFileSync(A("concept_cover.jpg")).toString("base64");
  s.addMedia({ type: "video", path: A("concept.mp4"), cover, x: p(32.4), y: p(168), w: p(540), h: p(303.75) });
  s.addShape(pres.shapes.RECTANGLE, { x: p(32.4), y: p(168), w: p(540), h: p(303.75), fill: { type: "none" }, line: { color: C.rule, width: 0.75 } });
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

// ═════════ 32. 라이브 시연 ═════════''')

# ── 라이브 시연: 시연 첫 화면 QR + 링크 2개 + 시연 순서 ──
i = s.index('  // 링크 3개(QR 대신 눌러서 바로 열기)'); j = s.index('  s.addNotes("시연 30초+20초+10초.', i)
s = s[:i] + r'''  // 시연 첫 화면 QR(스마트폰으로 스캔) + 바로 열리는 링크 2개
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
''' + s[j:]

# ── 노트: 팀 대본 31쪽 이후는 영상 장표 때문에 PPT에서 한 쪽 뒤 ──
rep('{ const byN = Object.fromEntries(SCRIPT.slides.map((x) => [x.n, x]));',
    '{ const byN = Object.fromEntries(SCRIPT.slides.map((x) => [x.n >= 31 ? x.n + 1 : x.n, x]));   // 31쪽 콘셉트 영상 삽입으로 팀 대본 31쪽 이후 +1')
p.write_text(s)
print('patched')
