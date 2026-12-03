"""src.html의 페이지 틀(표지·절 머리·비교표·시사점·출처)을 보고서 형식으로 교체하고 parts/logos.js · cases.js를 붙인다 (1회 실행)"""
import re, pathlib
D = pathlib.Path(__file__).resolve().parent.parent / 'site'
s = (D / 'src.html').read_text()
P = lambda n: (D / 'parts' / n).read_text()
def cut(a, b, new, incl_b=True):
    global s
    i = s.index(a); j = s.index(b, i) + (len(b) if incl_b else 0)
    s = s[:i] + new + s[j:]
def rep(a, b):
    global s
    assert s.count(a) == 1, (s.count(a), a[:60]); s = s.replace(a, b)

# 1) 글꼴
cut('<link href="https://fonts.googleapis.com/css2?', '">\n',
    '<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">\n'
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&family=IBM+Plex+Mono:wght@400;500&family=Noto+Sans+KR:wght@400;500;700&display=swap" rel="stylesheet">\n')
# 2) 페이지 CSS 교체 (설계 메모 주석 ~ .wrap 줄)
i = s.index('/* VOICE:'); j = s.index('/* ── cockpit ── */')
s = s[:i] + P('shell.css') + s[j:]
rep('0 70px 120px -40px color-mix(in srgb,var(--ac) 40%,transparent);transition:box-shadow .8s}', '0 40px 80px -40px #000}')
# 옛 조작줄·엔지니어링 그리드 규칙 제거(새 규칙은 shell.css)
s = re.sub(r'\n\.hint\{width:100%;margin:0;font-size:13px;[^\n]*', '', s)
s = re.sub(r'\n\.under \.ghostbtn\{[^\n]*', '', s)
s = re.sub(r'\n\.eng\{margin-top:22px;display:grid;grid-template-columns:minmax\(0,1fr\) 300px;gap:14px\}', '', s)
cut('/* dock */\n', '.credit{width:100%;font-size:14px;color:var(--mute);margin:4px 0 0}.credit b{color:#fff}.credit a{color:var(--hi);margin-left:6px}\n', '')
cut('/* marquee, rail, stats, outro, footer */', '.flood{clip-path:none}}\n', '')

# 3) HTML: 내비·표지·요약·1절 머리
cut('<nav class="top">', '<main class="wrap">', '''<nav class="top"><a class="logo" href="#top"><i></i>카포테인먼트 사례 벤치마크<small>2026.11</small></a>
  <div class="links"><a href="#demo"><b>01</b>사례 시연</a><a href="#compare"><b>02</b>비교표</a><a href="#findings"><b>03</b>시사점</a><a href="#service"><b>04</b>우리 서비스</a><a href="#refs-h">출처</a></div></nav>

<header class="cover" id="top">
  <div>
    <div class="eb"><i></i>중국뉴미디어문화2 · 카포테인먼트 조</div>
    <h1>정차한 차 안에서<br>무엇을 하게 하는가</h1>
    <p class="lead">현대차, 테슬라, 화웨이, 리오토, NIO, 샤오미, 지커가 양산차에 넣은 카포테인먼트 기능 8건을 같은 화면 틀에서 직접 조작해 비교했습니다. 각 사례는 제조사 자료, 보도, 공개 시승 영상, 매장 답사로 확인했고 근거의 수준을 따로 표시했습니다.</p>
  </div>
  <dl class="meta">
    <dt>조사 대상</dt><dd><div class="brands" id="brands"></div></dd>
    <dt>자료</dt><dd>오너스 매뉴얼·보도자료, 국내외 보도, 공개 시승 영상 6편, 지커 매장 답사(2026.11.22)</dd>
    <dt>기준일</dt><dd>2026년 11월 29일</dd>
    <dt>읽는 법</dt><dd>01에서 화면을 눌러 보고, 02 비교표와 03 시사점으로 정리합니다</dd>
  </dl>
</header>
<section class="sum" aria-label="요약">
  <div class="fade"><span>요약 1</span><b>8건 중 4건이 주차 상태에서만 동작합니다</b><p>화면 크기보다 정차 시간을 어떻게 쓰게 하느냐가 차별점이 되고 있습니다.</p></div>
  <div class="fade"><span>요약 2</span><b>수익 방식은 유료 콘텐츠와 생태계 연동으로 갈립니다</b><p>현대차는 화면 테마를 유료 판매했고, 샤오미·화웨이는 집과 스마트폰을 차에 연결했습니다.</p></div>
  <div class="fade"><span>요약 3</span><b>공통 약점은 기능까지 가는 경로입니다</b><p>지커 매장 답사에서 모드는 많지만 메뉴가 깊다는 의견이 나왔습니다. 우리 서비스는 1탭 진입과 하드키로 보완합니다.</p></div>
</section>

<section class="sect" id="demo"><div class="sh"><span class="n">01</span><h2>사례 시연</h2><span class="r">키보드 1~8 · ← → · 스페이스</span>
  <p>아래 탭에서 사례를 고르고 화면을 직접 눌러 보세요. 오른쪽 아래 GEAR 키로 D를 선택하면 정차 전용 기능이 잠깁니다. 화면은 공개 자료를 참고해 다시 구성한 것으로, 각 사의 실제 소프트웨어가 아닙니다.</p></div></section>
<main class="wrap">''')
rep('<div class="rig" data-fx="tilt">', '<div class="rig">')
# 조작줄
rep('''<button class="auto" id="auto"><span id="autoIc"></span><span id="autoTx">자동 시연</span></button><button class="ghostbtn" id="playOne">▶ 이 화면 자동 시연</button>''',
    '''<button class="auto" id="auto" aria-pressed="false"><span id="autoIc"></span><span id="autoTx">8개 사례 자동 재생</span></button><button class="ghostbtn" id="playOne"></button>''')
# 엔지니어링 영역: 사례 파일 + ECN, 도면은 아래 전체 폭
cut('<div class="eng">', '</main>', '''<div class="eng">
    <section class="casefile" id="casefile" aria-live="polite"></section>
    <aside class="ecn"><div class="hd"><span>ECN · 바뀌는 부품</span><span id="ecnNo">CP-01</span></div><ol id="ecn"></ol>
      <div class="ft">CP-01: 설명용 가상 SUV · 치수는 참고값</div></aside>
    <div class="bp"><svg id="bp" viewBox="0 0 1200 440" role="img" aria-label="엔지니어링 뷰: 차량 단면도와 평면도"></svg></div>
  </div>
</main>''')
# 마퀴 ~ 푸터
cut('<div class="marq"', '</footer>', '''<section class="sect" id="compare"><div class="sh"><span class="n">02</span><h2>8개 사례 비교표</h2><span class="r">행을 누르면 01 시연으로 이동</span>
  <p>화면 구성, 조작 방식, 정차 조건, 수익 구조를 같은 기준으로 비교했습니다. 정성 비교이며 각 칸의 근거는 사례 파일의 ‘근거’ 탭에 있습니다.</p></div>
  <div class="tblw fade"><table id="bench"></table></div>
  <p class="tnote">정차 조건: 해당 기능이 주차(P) 상태에서만 동작하도록 제조사가 제한한 경우. 리오토·NIO·샤오미는 주행 중에도 쓰는 기능이라 ‘없음’으로 표기.</p></section>

<section class="sect" id="findings"><div class="sh"><span class="n">03</span><h2>시사점</h2><span class="r">사례 버튼을 누르면 해당 시연으로 이동</span>
  <p>8개 사례에서 반복해서 나타난 흐름 네 가지와, 각각을 우리 서비스에 어떻게 반영했는지 정리했습니다.</p></div>
  <div class="finds" id="finds"></div></section>

<section class="sect" id="service"><div class="sh"><span class="n">04</span><h2>우리 서비스로 연결</h2></div>
  <div class="svc fade"><div><h3>CAR:POTAINMENT 공간 모드</h3><p>위 사례에서 가져온 원칙으로 만든 우리 조의 시연입니다. 정차 상태에서만 열리는 공간 모드를 1탭으로 고르고, 실행 전에 바뀌는 항목을 확인 카드로 보여 줍니다.</p>
    <ul><li>정차 조건(테슬라·화웨이)</li><li>1탭 모드(지커 답사 의견)</li><li>좌석 인식 확인 카드(NIO)</li><li>테마 팩(현대차)</li></ul></div>
    <a href="https://claude.ai/artifact/L2i1TEEw8pYgL8tS5i8KRi">공간 모드 시연 열기<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg></a></div></section>

<footer>
  <h4 id="refs-h">출처</h4>
  <ol class="refs" id="refs"></ol>
  <p>근거 표기: 원문 확인 = 제조사 매뉴얼·보도자료에서 직접 확인 / 보도·2차 = 언론·정리 자료 / 우리 관찰 = 지커 매장 답사(2026.11.22)와 공개 시승 영상(테슬라 모델Y, 지커 7X, AITO M9, 리오토 L9, NIO ET5, 샤오미 YU7).</p>
  <p>화면과 도면은 공개 자료를 참고해 다시 구성한 시연이며 각 사의 실제 UI가 아닙니다. CP-01은 설명용 가상 차량이고 가격·사양은 보도 기준입니다. 각 로고는 해당 회사의 상표로, 사례 식별 목적으로만 사용했습니다.</p>
  <p>중국뉴미디어문화2 카포테인먼트 조 · 발표 자료와 별도로 만든 시연 사이트</p>
  <!--__NOTICE__-->
</footer>''')

# 4) JS
rep("playing = true; $('#playOne').textContent = '❚❚ 시연 멈춤';", "playing = true; playLbl(true);")
rep("else { playing = false; $('#playOne').textContent = '▶ 이 화면 자동 시연'; } }; tick();", "else { playing = false; playLbl(false); } }; tick();")
rep("$('#playOne').textContent = '▶ 이 화면 자동 시연'; }", "playLbl(false); }")
rep("function setAuto(v) { auto = v; $('#autoIc').innerHTML = v ? PAUSE : PLAY; $('#autoTx').textContent = v ? '자동 시연 멈춤' : '자동 시연';",
    "function playLbl(on) { $('#playOne').innerHTML = on ? `${PAUSE}재생 멈춤` : `${PLAY}이 사례만 재생`; }\nfunction setAuto(v) { auto = v; $('#auto').setAttribute('aria-pressed', v); $('#autoIc').innerHTML = v ? PAUSE : PLAY; $('#autoTx').textContent = v ? '자동 재생 멈춤' : '8개 사례 자동 재생';")
i = s.index("  const [who, what, url] = m.credit;"); j = s.index("$('#hint').textContent = m.hint;", i)
s = s[:i] + "  $('#credit').textContent = ''; renderCase(m); document.querySelectorAll('#bench tr[data-i]').forEach(r => r.classList.toggle('on', +r.dataset.i === cur));\n  " + s[j:]
rep("$('#credit').innerHTML = '모드를 고른 뒤 <b>화면을 직접 눌러</b> 조작하세요. 순서대로 보고 싶으면 <b>자동 시연</b>을 켜세요.';",
    "$('#credit').textContent = '사례를 고른 뒤 화면을 직접 눌러 조작하세요. 순서대로 보려면 자동 재생을 켜세요.'; if (typeof CASES !== 'undefined') renderCase(null);")
rep("$('#dock').innerHTML = MODES.map((m, i) => `<button data-i=\"${i}\" aria-pressed=\"false\">${m.icon}${m.name}</button>`).join('');",
    "$('#autoIc').innerHTML = PLAY; playLbl(false);")
rep("const start = MODES.findIndex(m => location.hash === '#' + m.id);\nif (start >= 0) open(start, false); else home();\n", "")
# 사례 카드 레일 ~ 스크롤 연출 끝 → 로고·사례 파일·비교표·시사점·출처 + 간단한 등장 효과
i = s.index('/* ── 사례 카드 ── */'); j = s.index('}\n</script>')
s = s[:i] + P('logos.js') + '\n' + P('cases.js') + '''
$('#dock').innerHTML = MODES.map((m, i) => `<button data-i="${i}" aria-pressed="false">${lg(m.id)}<small>${BNAME[m.id]}</small><span>${m.name}</span></button>`).join('');
$('#brands').innerHTML = ['hyundai', 'tesla', 'huawei', 'aito', 'liauto', 'nio', 'xiaomi', 'zeekr'].map(k => `<span><span class="lg sm"><i class="lg-${k}">${LOGO[k]}</i></span>${{ hyundai: '현대차', tesla: '테슬라', huawei: '화웨이', aito: 'AITO', liauto: '리오토', nio: 'NIO', xiaomi: '샤오미', zeekr: '지커' }[k]}</span>`).join('');
const start = MODES.findIndex(m => location.hash === '#' + m.id);
if (start >= 0) open(start, false); else home();

/* ── 스크롤: 진행 막대와 가벼운 등장 효과만 ── */
const seen = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); seen.unobserve(en.target); } }), { threshold: .12 });
document.querySelectorAll('.fade').forEach((el, k) => { el.style.transitionDelay = (k % 4) * 70 + 'ms'; seen.observe(el); });
const bar = () => $('#pbar').style.transform = `scaleX(${Math.max(0, Math.min(1, scrollY / (document.documentElement.scrollHeight - innerHeight)))})`;
addEventListener('scroll', bar, { passive: true }); bar();
''' + s[j:]
(D / 'src.html').write_text(s)
print('ok', len(s))
