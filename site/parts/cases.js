/* ═════════ 케이스 파일: 개요 · 작동 방식 · 근거(출처·검증 상태) · 시사점 ═════════
   근거 표의 status: v = 원문 확인, s = 보도·2차 출처, o = 우리 조 관찰(답사·시승 영상) */
const SRC = {
  hmg: 'https://www.hyundaimotorgroup.com/ko/news/CONT0000000000203675', asiae: 'https://view.asiae.co.kr/article/2026033015573081535', newswa: 'https://news-wa.com/article/automobiles/new-car/2026/03/06/20260306500003',
  tsPet: 'https://www.tesla.com/ownersmanual/modely/en_us/GUID-4F3599A1-20D9-4A49-B4A0-5261F957C096.html', tsToy: 'https://www.tesla.com/ownersmanual/models/en_us/GUID-F6E2CD5E-F226-4167-AC48-BD021D1FFDAB.html',
  grok: 'https://www.techradar.com/vehicle-tech/hybrid-electric-vehicles/tesla-introduces-grok-ai-into-some-of-its-cars-but-it-cant-control-the-vehicle-yet', grok2: 'https://techradar.com/vehicle-tech/hybrid-electric-vehicles/teslas-summer-update-makes-grok-the-smart-assistant-it-was-always-meant-to-be',
  ytToy: 'https://www.youtube.com/watch?v=YLk3D5XUWtg', m9: 'https://www.autohome.com.cn/ask/24260730.html', m9b: 'https://auto.sina.cn/2026-07-19/detail-iniiiwie8199064.d.html', hs: 'https://c.m.163.com/news/a/L6AI376V0530WJIN.html', ytM9: 'https://www.youtube.com/watch?v=IcvNfkGnbzY',
  kr: 'https://kr-asia.com/is-li-autos-commitment-to-maximizing-user-value-its-moat', cnc: 'https://carnewschina.com/2022/07/08/review-of-li-auto-l9-best-premium-family-car/', l9s: 'https://auto.sina.cn/2026-08-06/detail-inimizpf3071415.d.html', ytL9: 'https://www.youtube.com/watch?v=CEEhBFe03gY',
  nomi: 'https://www.nio.com/blog/history-behind-nomi', nomiGpt: 'https://cdn.cnevpost.com/2024/04/12/nio-rolls-out-nomi-gpt', ytNio: 'https://www.youtube.com/watch?v=lcbemEu7-C4',
  yu7: 'https://www.mi.com/global/event/human-car-home-launch-event/', yu7b: 'https://insidechinaauto.com/2025/06/26/xiaomi-yu7-launched-starting-from-rmb-253500-25750-35350/', hos: 'https://english.news18a.com/news/english_255784.html', ytYu7: 'https://www.youtube.com/watch?v=9IMIDQOQzf4',
  zk009: 'https://www.zeekrlife.com/en-nz/posts/inner-beauty-how-the-zeekr-009-is-redefining-luxury-travel-in-the-electric-age', zk7x: 'https://v.daum.net/v/zCGalw3GZI', ytZk: 'https://www.youtube.com/watch?v=syzjCgQUlew',
};
const CASES = {
  theme: { org: '현대자동차 × 포켓몬코리아', prod: '포켓몬 디스플레이 테마(피카츄 전광석화 · 메타몽 월드)', when: '2026.02.23 출시', where: 'ccNC 탑재 6개 차종(팰리세이드·아이오닉 9·넥쏘·아이오닉 6·쏘나타 디 엣지·스타리아) → OTA로 확대',
    flow: ['마이현대 앱에서 대표 차량 등록', '블루링크 스토어에서 테마 구매', 'OTA로 차량에 설치', '설정 → 디스플레이 테마에서 적용', '시동 애니메이션 · 계기판 · 홈 카드 · 내비 아이콘이 함께 바뀜'],
    facts: [['출시일', '2026.02.23', 'v', '현대차그룹 보도자료', SRC.hmg], ['적용 범위', '계기판·내비·시동 애니메이션', 'v', '현대차그룹 보도자료', SRC.hmg], ['가격', '2만 9,900원 (1개 매체 보도)', 's', '뉴스와', SRC.newswa], ['논란', '대상에서 빠진 기존 ccNC 차주 반발 → 순차 확대 발표', 's', '아시아경제', SRC.asiae]],
    so: ['차량 기능이 아닌 화면 콘텐츠를 유료로 판매한 국내 첫 사례', '적용 차종이 ccNC 세대로 제한되어 기존 차주 반발이 발생. OTA 호환 범위가 고객 형평성 문제로 이어짐', '우리 서비스: 공간 모드에 조명·사운드·화면을 묶은 테마 팩 판매를 검토'] },
  pet: { org: 'Tesla', prod: '펫(도그) 모드 · 캠프 모드', when: '주차(P) 상태 전용 · 모델 S/3/X/Y/Cybertruck', where: '공조 화면에서 선택 · 중앙 화면 전체에 안내 표시',
    flow: ['주차(P) 상태에서 공조 화면 열기', '유지 · 펫 · 캠프 중 선택', '펫: 실내 온도 유지 + 큰 안내 문구(이름·이미지 설정 가능)', '캠프: USB·저전압 전원 유지, 온도 유지', '캠프 중에는 감시 모드·경보 꺼짐'],
    facts: [['펫 모드 조건', '주차 상태 · 실내가 너무 덥거나 공조 이상 시 켤 수 없음', 'v', 'Tesla 오너스 매뉴얼', SRC.tsPet], ['맞춤 설정', '반려동물 이름·이미지 변경', 'v', 'Tesla 오너스 매뉴얼', SRC.tsPet], ['캠프 모드', 'USB·저전압 전원 유지, 감시 모드·경보 꺼짐', 'v', 'Tesla 오너스 매뉴얼', SRC.tsPet], ['화면 구성', '별도 계기판 없이 중앙 화면 하나', 'o', '모델Y 시승 영상 · 11/22 답사', SRC.ytToy]],
    so: ['주차 중 차 안을 쓰는 상황을 기능 이름으로 정의(펫·캠프)', '중앙 화면을 차 밖 사람에게 보여 주는 안내판으로 사용', '우리 서비스: 수면·캠핑 모드에 차 밖 안내 화면을 추가'] },
  show: { org: 'Tesla', prod: '토이박스 · 라이트 쇼 · Grok', when: '토이박스는 주차 중 · Grok은 2025.07 미국부터(2025.26 업데이트)', where: '중앙 화면 앱 → 토이박스 타일 · 라이트 쇼 대화창',
    flow: ['토이박스에서 타일 선택(컬러라이저·붐박스·라이트 쇼 등)', '라이트 쇼: 쇼·예약 시간·볼륨 선택 후 확인', '차에서 내려 문을 닫으면 조명·미러·스피커가 음악에 맞춰 동작', 'Grok: 대화형 비서 → 이후 업데이트로 차량 기능 명령 추가'],
    facts: [['라이트 쇼 주의', '야외 주차 · 공공도로 근처 사용 금지 · 노래·예약 설정 가능', 'v', 'Tesla 오너스 매뉴얼', SRC.tsToy], ['Grok 출시', '2025.07.12 이후 미국 인도 차량, AMD 프로세서 필요', 's', 'TechRadar', SRC.grok], ['Grok 확장', '이후 업데이트로 차량 기능 명령 추가', 's', 'TechRadar', SRC.grok2], ['답사 관찰', '노래방·영화관·악기·게임·화상회의 등 오락 기능 최다', 'o', '11/22 답사 · 토이박스 영상', SRC.ytToy]],
    so: ['오락 기능을 브랜드 이미지로 활용. 사용 조건은 주차 상태로 제한', 'AI 비서의 역할이 대화에서 차량 기능 실행으로 넓어지는 중', '우리 서비스: 오락 기능은 처음부터 정차 조건과 함께 설계(중국 GB 7258 개정 초안과 같은 방향)'] },
  cinema: { org: '화웨이 · 세레스(AITO)', prod: 'AITO M9 · 하모니OS 콕핏(HarmonySpace)', when: '2023 출시, 2026 연식 변경 · 하모니 콕핏 누적 200만 대(2026.08)', where: '계기판 · 중앙 · 조수석 3화면 + 천장 32″ 승강식 스크린',
    flow: ['정차 상태에서 영화관 모드 진입', '천장 스크린 전개(주행 중 영상 잠금)', '세 손가락으로 밀어 다른 화면에 이어보기', '2열 레그레스트 독립 시트에서 시청'],
    facts: [['천장 스크린', '32″ 승강식 투영 스크린', 's', '汽车之家', SRC.m9], ['영상 제한', '관람·투영은 정차 중만, 주행 시 자동 잠금', 's', '新浪汽车', SRC.m9b], ['하모니 콕핏', '누적 200만 대 (2026.08.27)', 's', '163.com', SRC.hs], ['시승 관찰', '크림색 실내, 3화면 + 천장 스크린, 2열 레그레스트', 'o', 'M9 시승 영상', SRC.ytM9]],
    so: ['투영 스크린(하드웨어)과 화면 이어보기(소프트웨어)를 한 생태계 안에서 설계', '화면 수가 늘면서 어느 화면에서 볼지 고르는 동작이 새 과제가 됨', '우리 서비스: 영화관 모드에서 좌석·화면 전환을 1탭으로 처리'] },
  family: { org: '리오토(理想)', prod: 'L9 · Li OS 가족 공간', when: '2022 출시 → 2026 연식 변경(“움직이는 스마트 콕핏”)', where: '중앙·조수석 듀얼 화면 + 천장 후석 스크린 + 운전대 터치스크린 + HUD',
    flow: ['“냉장고 · 컬러TV · 큰 소파”로 한 문장 포지셔닝', '2열에서 후석 스크린·시트·냉장고를 직접 조작', '음성 비서 리샹통쉐로 좌석별 명령', '운전자는 계기판 대신 HUD + 운전대 화면'],
    facts: [['포지셔닝', '냉장고·컬러TV·큰 소파로 가족 고객 공략', 's', 'KrASIA', SRC.kr], ['냉장고', '냉장 0~7℃ · 보온 35~50℃', 's', 'CarNewsChina', SRC.cnc], ['후석 화면', '15.7″ OLED(2022) → 21.4″ 3K', 's', 'Wikiwand 정리 · 新浪汽车', SRC.l9s], ['시승 관찰', '천장 후석 스크린 · 2열 콘솔 냉장고 · 운전대 화면', 'o', 'L9 시승 영상', SRC.ytL9]],
    so: ['사양 대신 냉장고·TV·소파라는 생활 언어로 상품을 설명', '2열 탑승자가 직접 조작하는 구조. 운전석 중심 UI에서 벗어남', '우리 서비스: 가족 테마에 2열 전용 조작 권한을 분리'] },
  ai: { org: 'NIO', prod: 'NOMI · NOMI GPT', when: '2018 ES8 첫 적용 · NOMI GPT 2024.04', where: '대시보드 위 얼굴형 AI + 세로형 중앙 화면',
    flow: ['호출어 없이 여러 탑승자가 말 걸기', '말한 사람 쪽으로 NOMI가 회전', '대화·차량 조작 설명(설명서 검색 기반)', '조명 조합·표정 생성'],
    facts: [['정체성', '첫 차량용 AI 시스템, 얼굴형 대시보드 로봇', 'v', 'NIO 블로그', SRC.nomi], ['NOMI GPT', '2024.04, Microsoft Azure OpenAI 기반', 's', 'CnEVPost', SRC.nomiGpt], ['기능', '대화·차량 조작 설명·조명 조합·표정 생성', 's', 'CnEVPost', SRC.nomiGpt], ['시승 관찰', '세로형 밝은 화면 · 왼쪽 메뉴 · 타이어 공기압 그리드', 'o', 'ET5 시승 영상', SRC.ytNio]],
    so: ['음성 비서에 물리적 형태와 방향을 부여해 말한 좌석을 구분', '설명서 검색 기반 대화로 차량 매뉴얼 역할을 대신함', '우리 서비스: 실행 전 확인 카드에 요청한 좌석을 함께 표시'] },
  home: { org: '샤오미(Xiaomi)', prod: 'YU7 · HyperOS 사람×차×집', when: '2025.06 출시 · HyperOS 1.16 OTA(2026.05)', where: '중앙 화면 카드 3장 + 앞유리 아래 하이퍼비전 띠 + 물리 버튼·다이얼',
    flow: ['차 화면에서 집 기기(조명·공조·커튼 등) 조작', '도착 전 장면을 한 번에 실행', '하이퍼비전 띠에 속도·내비·시간 표시', '샤오아이 음성: 사투리·속삭임 모드'],
    facts: [['생태계', '1,000개 이상 스마트홈 기기 연동 (보도)', 's', 'InsideChinaAuto', SRC.yu7b], ['하이퍼비전', '앞유리 아래 파노라마 정보 표시', 's', 'Xiaomi 발표 · TechRadar', SRC.yu7], ['HyperOS 1.16', '사투리·속삭임 모드·대화 기억', 's', 'news18a', SRC.hos], ['시승 관찰', '카드 3장(차량·내비·앱) · 화면 아래 물리 버튼 줄', 'o', 'YU7 시승 영상', SRC.ytYu7]],
    so: ['차를 스마트폰·가전과 같은 생태계의 기기 하나로 취급', '이동 시간을 귀가 준비 시간으로 연결', '우리 서비스: 수면·캠핑 모드와 집 기기 장면을 연동'] },
  rest: { org: '지커(ZEEKR)', prod: '7X 휴식 모드(캠핑·웰니스·세차) · 009 라운지 체어', when: '한국 출시 2026 (프로 5,299만 · 맥스 5,999만 · 울트라 6,999만 원)', where: '밝은 테마 중앙 화면 · 하단 공조 독 · 얇은 계기판 띠',
    flow: ['모드 카드 1탭', '시트·조명·유리·공조가 한 번에 변경', '2열 다리 받침으로 휴식', '세차 모드: 창문·미러·와이퍼 일괄'],
    facts: [['국내 가격', '프로 5,299만 · 맥스 5,999만 · 울트라 6,999만 원', 's', '국내 시승 보도', SRC.zk7x], ['009 라운지', '라운지 체어 모드 · 항온 냉장고', 'v', 'ZEEKR', SRC.zk009], ['답사 관찰', '캠핑·웰니스·세차 모드 많음 / 메뉴가 깊고 경로가 많다는 불만', 'o', '11/22 매장 답사', ''], ['시승 관찰', '앱 서랍의 라이트 쇼 · 2열 다리 받침 휴식 · 화면 아래 물리 버튼', 'o', '지커 7X 시승 영상', SRC.ytZk]],
    so: ['우리 조 공간 모드 서비스의 출발점이 된 사례', '모드 구성은 충분하나 진입 경로가 깊다는 답사 의견. 1탭 진입과 하드키로 보완 가능', '우리 서비스: 같은 모드를 탑승 구성(혼자·연인·가족)에 맞춰 자동 조정'] },
};
const ST3 = { v: ['원문 확인', 'v'], s: ['보도·2차', 's'], o: ['우리 관찰', 'o'] };
const BRAND = { theme: ['hyundai'], pet: ['tesla'], show: ['tesla'], cinema: ['huawei', 'aito'], family: ['liauto'], ai: ['nio'], home: ['xiaomi'], rest: ['zeekr'] };
const BNAME = { theme: '현대자동차', pet: '테슬라', show: '테슬라', cinema: '화웨이 · AITO', family: '리오토', ai: 'NIO', home: '샤오미', rest: '지커' };
const lg = (id, cls = '') => `<span class="lg ${cls}">${BRAND[id].map(k => `<i class="lg-${k}" title="${k}">${LOGO[k]}</i>`).join('')}</span>`;
let caseTab = 0;
function renderCase(m) {
  const el = $('#casefile'); if (!m) { el.innerHTML = `<div class="cf-empty">위에서 사례를 고르면 개요, 작동 방식, 근거, 시사점이 이 자리에 정리됩니다.</div>`; return; }
  const c = CASES[m.id], tabs = ['개요', '작동 방식', '근거', '시사점'];
  const body = [
    `<dl class="cf-dl"><dt>기업</dt><dd>${c.org}</dd><dt>제품·기능</dt><dd>${c.prod}</dd><dt>시점</dt><dd>${c.when}</dd><dt>화면 구성</dt><dd>${c.where}</dd></dl>`,
    `<ol class="cf-flow">${c.flow.map((f, i) => `<li><i>${String(i + 1).padStart(2, '0')}</i><span>${f}</span></li>`).join('')}</ol>`,
    `<table class="cf-tb"><thead><tr><th>항목</th><th>내용</th><th>근거</th></tr></thead><tbody>${c.facts.map(([a, b, s, n, u]) => `<tr><td>${a}</td><td>${b}</td><td><span class="st st-${s}">${ST3[s][0]}</span>${u ? `<a href="${u}" target="_blank" rel="noopener">${n}</a>` : n}</td></tr>`).join('')}</tbody></table>`,
    `<ul class="cf-so">${c.so.map(s => `<li>${s}</li>`).join('')}</ul>`];
  el.innerHTML = `<div class="cf-hd">${lg(m.id, 'big')}<div><span class="cf-no">CASE ${String(cur + 1).padStart(2, '0')}</span><b>${c.org}</b></div><span class="cf-pr">${c.prod}</span></div>
    <div class="cf-tabs" role="tablist">${tabs.map((t, i) => `<button role="tab" aria-selected="${i === caseTab}" data-t="${i}">${t}</button>`).join('')}</div>
    <div class="cf-body">${body[caseTab]}</div>
    <div class="cf-legend"><span><span class="st st-v">원문 확인</span>제조사 매뉴얼·보도자료</span><span><span class="st st-s">보도·2차</span>언론·정리 자료</span><span><span class="st st-o">우리 관찰</span>매장 답사·공개 시승 영상</span></div>`;
}
$('#casefile').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (!b) return; caseTab = +b.dataset.t; renderCase(MODES[cur]); });

/* ═════════ 비교표 ═════════ */
const BENCH = [
  ['theme', '듀얼 12.3″ 파노라마', '있음 · 테마 적용', '설정 → 구매 → 적용', '없음', '유료 테마(OTA)', '화면 콘텐츠 판매'],
  ['pet', '중앙 화면 1개', '없음', '공조 메뉴 1탭', '주차 전용', '기본 기능', '차 밖 안내 화면'],
  ['show', '중앙 화면 1개', '없음', '토이박스 타일 · 대화창', '주차 전용', '기본 기능 + AI 비서', '정차 조건을 전제로 한 오락'],
  ['cinema', '3화면 + 천장 32″', '있음', '세 손가락 이어보기', '영상은 정차 중만', '하모니 생태계', '화면 간 이어보기'],
  ['family', '듀얼 + 후석 + 운전대 화면', 'HUD + 운전대 화면', '2열 터치 · 음성', '없음', '가족 공간 포지셔닝', '2열 중심 설계'],
  ['ai', '세로 화면 + NOMI', '슬림 계기판', '호출어 없는 음성', '없음', 'NOMI GPT', '말한 좌석 인식'],
  ['home', '카드 3장 + 하이퍼비전', '하이퍼비전 띠', '장면(사람×차×집)', '없음', '스마트홈 생태계', '집 기기 연동 장면'],
  ['rest', '밝은 테마 화면 1개', '슬림 계기판', '모드 카드 1탭', '일부 주차 전용', '차량 가격에 포함', '1탭 진입 + 하드키'],
];
$('#bench').innerHTML = `<thead><tr><th>사례</th><th>화면 구성</th><th>계기판</th><th>핵심 조작</th><th>정차 조건</th><th>수익·생태계</th><th>우리 서비스 반영</th></tr></thead><tbody>${BENCH.map(r => { const i = MODES.findIndex(m => m.id === r[0]);
  return `<tr data-i="${i}" tabindex="0"><td><div class="bc">${lg(r[0])}<div><b>${BNAME[r[0]]}</b><small>${MODES[i].name}</small></div></div></td>${r.slice(1).map(x => `<td>${x}</td>`).join('')}</tr>`; }).join('')}</tbody>`;
const goCase = i => { if (auto) setAuto(false); open(i, false); $('#demo').scrollIntoView({ behavior: 'smooth' }); };
$('#bench').addEventListener('click', e => { const r = e.target.closest('tr[data-i]'); if (r) goCase(+r.dataset.i); });
$('#bench').addEventListener('keydown', e => { const r = e.target.closest('tr[data-i]'); if (r && e.key === 'Enter') goCase(+r.dataset.i); });

/* ═════════ 시사점 ═════════ */
const FINDS = [
  ['화면 크기 경쟁에서 정차 중 공간 활용 경쟁으로', '8개 사례 중 4개(펫·캠프, 라이트 쇼, 영화관, 휴식)가 주차 상태를 조건으로 둡니다. 화면이 커지는 것보다 정차 시간에 무엇을 하게 하느냐가 차별점이 되고 있습니다.', ['pet', 'show', 'cinema', 'rest'], '수면·캠핑·영화관 모드를 기어 P 조건과 함께 설계'],
  ['소프트웨어가 별도 매출원이 됨', '현대차는 화면 테마를 블루링크 스토어에서 유료로 판매했습니다(보도 기준 2만 9,900원). 다만 적용 차종 제한으로 기존 차주 반발이 있었고, 현대차는 순차 확대를 발표했습니다.', ['theme'], '공간 모드별 테마 팩(조명·사운드·화면) 판매 검토'],
  ['AI 비서가 누가 말했는지 구분', 'NIO NOMI는 말한 좌석 쪽으로 회전하고, 테슬라 Grok은 업데이트로 차량 기능 명령을 받기 시작했습니다. 음성 명령의 주체와 실행 범위가 함께 넓어지는 중입니다.', ['ai', 'show'], '실행 전 확인 카드에 요청 좌석과 바뀌는 항목을 표시'],
  ['차가 생태계의 기기 하나가 됨', '샤오미는 차 화면에서 집 기기를 조작하고, 화웨이 하모니 콕핏은 누적 200만 대(2026.08, 보도)를 넘겼습니다. 차 안 경험이 스마트폰·가전과 이어집니다.', ['home', 'cinema'], '도착 전 집 기기 장면을 공간 모드와 연동'],
];
$('#finds').innerHTML = FINDS.map(([h, p, ev, us], k) => `<article class="find fade"><span class="k">FINDING ${String(k + 1).padStart(2, '0')}</span><h3>${h}</h3><p>${p}</p>
  <div class="ev">${ev.map(id => { const i = MODES.findIndex(m => m.id === id); return `<button data-i="${i}">${lg(id)}${MODES[i].name}</button>`; }).join('')}</div>
  <div class="us"><b>반영</b>${us}</div></article>`).join('');
$('#finds').addEventListener('click', e => { const b = e.target.closest('button[data-i]'); if (b) goCase(+b.dataset.i); });

/* ═════════ 출처 목록(사례 파일 근거에서 자동 생성) ═════════ */
{ const seen = new Map();
  MODES.forEach(m => CASES[m.id].facts.forEach(([, , s, n, u]) => { if (u && !seen.has(u)) seen.set(u, [n, s, m.id]); }));
  $('#refs').innerHTML = [...seen].map(([u, [n, s, id]], k) => `<li><i>${String(k + 1).padStart(2, '0')}</i><span>${lg(id, 'sm')}<a href="${u}" target="_blank" rel="noopener">${n}</a> <small>${ST3[s][0]} · ${new URL(u).hostname.replace(/^www\./, '')}</small></span></li>`).join(''); }
