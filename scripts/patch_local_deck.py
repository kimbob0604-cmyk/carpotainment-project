"""발표장용 PPT(DECK_LOCAL=1)에만: 32쪽에 '캐릭터 테마 실제 화면 보기' 버튼, 맨 뒤 숨김 장표(현대차그룹 보도 사진 원본 인용). 공개판은 그대로. (1회 패치)"""
import pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'build' / 'build_deck.js'
s = p.read_text()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


rep('const out = process.argv[2] || "../카포테인먼트_최종발표.pptx";',
    'const out = process.argv[2] || "../카포테인먼트_최종발표.pptx";\n'
    '// 발표장용(공개하지 않음): DECK_LOCAL=1 이면 현대차 캐릭터 테마 실제 화면(보도 사진) 숨김 장표를 맨 뒤에 추가\n'
    'const LOCAL = process.env.DECK_LOCAL === "1", LOCAL_SLIDE = 42, PRESS = (f) => require("path").join(__dirname, "../site/assets_local", f);')
rep('  39: `미국 BIS, 중국 공업정보화부, ${RT}`, 40: `현대차그룹, LG전자, IMD, Stockstar, Gasgoo, ${RT}`, 41: RT,',
    '  39: `미국 BIS, 중국 공업정보화부, ${RT}`, 40: `현대차그룹, LG전자, IMD, Stockstar, Gasgoo, ${RT}`, 41: RT, 42: "현대자동차그룹 뉴스룸",')
# 32쪽: 발표장용에만 숨김 장표로 가는 버튼
rep('  H.sub(s, { x: 32.4, r: 640 }, "시연 화면 (가족 · 영화관)");',
    '  H.sub(s, { x: 32.4, r: 640 }, "시연 화면 (가족 · 영화관)");\n'
    '  if (LOCAL) s.addText("캐릭터 테마 실제 화면 보기 ›", { x: p(420), y: p(140), w: p(212), h: p(22), align: "right", valign: "middle", fontFace: F.b, fontSize: 10.5, bold: true, color: C.main, margin: 0, hyperlink: { slide: LOCAL_SLIDE } });')
# 맨 뒤 숨김 장표
rep('// ── 노트: 팀 대본(발표대본.docx → data/script.json) + 출처 세부 메모 ──', r'''// ═════════ 42. (발표장용 숨김 장표) 캐릭터 테마 실제 화면: 현대차그룹 보도 사진 원본 인용 ═════════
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

// ── 노트: 팀 대본(발표대본.docx → data/script.json) + 출처 세부 메모 ──''')
p.write_text(s)
print('patched')
