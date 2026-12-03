/* ═════════ 모드: 각 사 실제 화면 구성(시승 영상·보도 사진 참고) — 이용자가 직접 누르고 조작 ═════════ */
const H = html => { const sc = st(); if (sc) sc.innerHTML = html; };
const clock = () => new Date().toTimeString().slice(0, 5);
const dateK = () => { const d = new Date(); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`; };
function cluMode(k) { ['cluOff', 'cluZk', 'cluLi', 'cluMi'].forEach(id => $('#' + id).classList.toggle('on', id === k)); }

/* ── 현대 ccNC: 홈 카드 6종 · 설정 → 디스플레이 테마(구매·적용) ── */
const HYC = [['폰 프로젝션', '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'], ['시네마', '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M8 6l2 4M14 6l2 4"/>'], ['엔터테인먼트', '<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/><path d="M2 12h3M19 12h3"/>'], ['게임', '<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4M15 12h.01M17 14h.01"/>'], ['애플리케이션 센터', '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'], ['설정', '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>']];
const hy = { theme: null, owned: new Set(), page: 'home' };
const art = (t, i) => t.art ? `<img src="${t.art[i]}" alt="">` : `<span class="sv">${CHAR[t.k]}</span>`;
function hyRender() {
  const t = hy.theme;
  if (hy.page === 'set') {
    const rows = [{ id: '', name: '기본', by: 'Standard', color: '#3b5bdb' }, ...THEMES].map(x => {
      const on = (t ? t.id : '') === x.id, own = !x.id || hy.owned.has(x.id);
      return `<div class="srow ${on ? 'sel' : ''}"><span class="th" style="background:${x.color}2a">${x.id ? art(x, 3) : ''}</span><span class="nm">${x.name}<small>${x.by}</small></span>
        <span class="pr" id="pr-${x.id || 'std'}">${on ? '적용됨' : own ? '보유' : x.price}</span>${on ? '<span></span>' : own ? `<button class="btnp ac" data-a="apply" data-v="${x.id}">적용</button>` : `<button class="btnp" data-a="buy" data-v="${x.id}">구매</button>`}</div>`; }).join('');
    return H(`<div class="hy"><div class="top"><button class="bk" data-a="home">‹ 홈</button><span>설정 · 디스플레이 테마</span><span class="tm">${clock()}</span></div><div class="set">${rows}</div></div>`);
  }
  H(`<div class="hy" style="${t ? `background:${t.bg}` : ''}"><div class="top"><span>☰ 프로필 1</span><span>${dateK()}</span><span class="tm">${clock()}</span></div>
    <div class="cards">${HYC.map(([n, ic], i) => `<button class="c ${t ? 'th' : ''}" data-a="card" data-v="${i}" style="${t ? `--lb:${t.card}` : ''}">${t ? `<span class="ar">${art(t, i)}</span>` : I(ic).replace('<svg', '<svg class="i"')}<span class="lb">${n}${i === 5 ? '<small>디스플레이 테마</small>' : ''}</span></button>`).join('')}</div></div>`);
}
const actHY = {
  card(v) { v = +v; if (v === 5) { hy.page = 'set'; hyRender(); return; } note(`${HYC[v][0]} · 시연에서는 메뉴 전환만 보여 줍니다`); },
  home() { hy.page = 'home'; hyRender(); },
  buy(id) { const t = THEMES.find(x => x.id === id), pr = q('#pr-' + id); let p = 0; q(`[data-a=buy][data-v="${id}"]`)?.setAttribute('disabled', '');
    const iv = setInterval(() => { p = Math.min(100, p + 10); const e = q('#pr-' + id); if (e) e.textContent = `다운로드 ${p}%`; if (p >= 100) { clearInterval(iv); hy.owned.add(id); if (hy.page === 'set') hyRender(); note(`${t.name} 구매 완료 · 블루링크 스토어 → OTA 설치`); } }, 70); },
  apply(id) { const t = THEMES.find(x => x.id === id) || null;
    if (!t) { hy.theme = null; applyTheme(null); hyRender(); note('기본 테마로 돌아왔습니다'); return; }
    bootAll(t, () => { hy.theme = t; hy.page = 'home'; hyRender(); note('시동 애니메이션 → 계기판·홈 카드에 캐릭터 적용'); }); },
};

/* ── 테슬라: 왼쪽 차량 패널 · 오른쪽 앱 · 하단 독 (모델Y 시승 영상 구성) ── */
const TCAR = `<svg viewBox="0 0 400 170" style="width:100%;height:100%"><defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor"/><stop offset="1" stop-color="currentColor" stop-opacity=".55"/></linearGradient></defs>
  <ellipse cx="200" cy="156" rx="170" ry="10" fill="#000" opacity=".5"/><path d="M28 132 Q24 110 44 102 L104 88 Q150 50 214 46 L282 48 Q330 56 356 92 L374 104 Q384 112 382 132 Q380 142 368 142 L44 142 Q30 142 28 132 Z" fill="url(#tb)"/>
  <path d="M120 88 Q160 58 212 54 L280 56 Q318 62 338 92 Z" fill="#0d0e10" opacity=".85"/><path d="M40 112 L84 106" stroke="#fff" stroke-width="3" stroke-linecap="round" id="tsHL"/>
  <circle cx="100" cy="140" r="24" fill="#0d0e10"/><circle cx="100" cy="140" r="13" fill="#6b6e73"/><circle cx="310" cy="140" r="24" fill="#0d0e10"/><circle cx="310" cy="140" r="13" fill="#6b6e73"/></svg>`;
const ts = { set: 22, seg: 'off', color: '#d63031', ci: 0, chip: 0 };
function tsUI(app) {
  return `<div class="ts"><div class="veh"><div class="hd"><span><b>P</b> R N D</span><span>364 km</span></div>
      <button class="lab" style="left:6%;top:15%" data-a="frunk">열기<br>프렁크</button><button class="lab" style="right:6%;top:15%" data-a="trunk">열기<br>트렁크</button>
      <div class="car" id="tsCar" style="color:${ts.color}">${TCAR}</div>
      <div class="belt"><span style="width:8px;height:8px;border-radius:50%;background:#e03131"></span>안전벨트를 매세요</div></div>
    <div class="app">${app}</div>
    <div class="dock">${I('<rect x="3" y="9" width="18" height="8" rx="3"/><path d="M6 9l2-4h8l2 4"/>')}<span style="flex:.4"></span><button data-a="tmp" data-v="-0.5" aria-label="온도 낮추기">‹</button><span class="t" id="tsT">${ts.set.toFixed(1)}</span><button data-a="tmp" data-v="0.5" aria-label="온도 높이기">›</button>
      ${I('<path d="M7 3c0 3 2 3 2 6s-2 3-2 6M12 3c0 3 2 3 2 6s-2 3-2 6M17 3c0 3 2 3 2 6s-2 3-2 6"/>')}<span style="flex:1"></span>
      ${['#2f9e44', '#e8590c', '#7048e8', '#1c7ed6', '#495057'].map(c => `<span class="ap" style="background:${c}"></span>`).join('')}<span style="flex:1"></span>${I('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>')}</div></div>`;
}
const actTS = {
  tmp(v) { ts.set = Math.max(16, Math.min(28, ts.set + +v)); txt('#tsT', ts.set.toFixed(1)); },
  frunk() { note('프렁크 열림 (시연)'); }, trunk() { note('트렁크 열림 (시연)'); },
};
function petRender() {
  H(tsUI(`<div class="panel"><div class="h6" style="color:#9a9ca1">공조</div>
      <div style="display:grid;grid-template-columns:1fr auto;align-items:center;margin-top:3%"><div class="num" style="font-size:clamp(34px,5vw,72px)" id="tIn">27°</div><div style="text-align:right;color:#9a9ca1;font-size:.85em">실내 온도<br>외부 31°C</div></div>
      <div class="seg" style="margin-top:6%;background:#1b1c1e">${[['off', '유지 끔'], ['keep', '유지'], ['pet', '펫'], ['camp', '캠프']].map(([v, l]) => `<button data-a="seg" data-v="${v}" class="${ts.seg === v ? 'on' : ''}">${l}</button>`).join('')}</div>
      <div class="rows" style="margin-top:4%" id="campR"></div></div>
    <div class="tiles" style="grid-template-columns:repeat(4,1fr)">${['선루프', '시트 열선', '성에 제거', '통풍'].map(t => `<button class="tile" data-a="quick" data-v="${t}" style="background:#2a2b2e;aspect-ratio:2.2">${t}</button>`).join('')}</div>`));
}
const actPET = { ...actTS,
  seg(v) { ts.seg = v; st().querySelectorAll('[data-a=seg]').forEach(b => b.classList.toggle('on', b.dataset.v === v));
    const cr = q('#campR'); cr.innerHTML = '';
    if (v === 'pet') { q('.ts').insertAdjacentHTML('beforeend', `<button class="full" data-a="closeFull"><div><div class="h6" style="color:#8ce9f5">PET MODE</div><div class="num" id="tmp" style="margin:6px 0">27°</div><div style="font-size:clamp(12px,1.5vw,19px)">주인이 곧 돌아옵니다. 에어컨이 켜져 있어요.</div><div style="margin-top:8px;color:#7b8590;font-size:.8em">화면을 누르면 닫힘 · 배터리 78%</div></div></button>`);
      let t = 27; const iv = setInterval(() => { const e = q('#tmp'); if (!e) { clearInterval(iv); return; } e.textContent = --t + '°'; txt('#tIn', t + '°'); if (t <= 20) clearInterval(iv); }, 170); setBP({ parts: ['ac', 'cd', 'bt'] }); note('펫 모드 · 실내 온도 유지'); }
    else if (v === 'camp') { cr.innerHTML = [['USB · 12V 전원', '유지'], ['실내 조명', '무드'], ['감시 모드 · 경보', '캠프 모드 중 꺼짐']].map(([a, b]) => `<div class="row" style="border-color:#ffffff10"><span>${a}</span><span class="v">${b}</span></div>`).join(''); txt('#tIn', '21°'); setBP({ parts: ['ac', 'bt', 'am', 'sp'] }); note('캠프 모드 · 전원·온도 유지'); }
    else if (v === 'keep') { note('공조 유지 · 차에서 내려도 온도 유지'); setBP({ parts: ['ac', 'bt'] }); } else setBP({ parts: ['ac'] }); },
  closeFull() { q('.ts .full')?.remove(); },
  quick(v) { note(`${v} · 시연`); },
};
const TILES = [['레인보우 로드', '#7048e8,#e64980'], ['배기가스 테스트', '#f783ac,#ffd8a8'], ['컬러라이저', '#0ca678,#3bc9db'], ['붐박스', '#495057,#adb5bd'], ['라이트 쇼', '#1c7ed6,#e03131'], ['스케치패드', '#f59f00,#ffe066']];
function showRender() {
  H(tsUI(`<div class="panel"><div class="h6" style="color:#9a9ca1">토이박스</div><div class="ttl" style="margin-top:3%" id="tbT">정차 중에 즐기는 기능</div>
      <div style="color:#9a9ca1;font-size:.82em;margin-top:2%;max-width:80%" id="tbD">타일을 눌러 실행합니다. 주행 중에는 일부 기능이 잠깁니다.</div></div>
    <div class="tiles">${TILES.map(([t, g], i) => `<button class="tile" data-a="tile" data-v="${i}" style="background:linear-gradient(140deg,${g})">${t}</button>`).join('')}</div>`));
}
const COLORS = ['#d63031', '#3bc9db', '#f8f9fa', '#212529', '#5f3dc4'];
const actSHOW = { ...actTS,
  tile(v) { v = +v; st().querySelectorAll('[data-a=tile]').forEach(b => b.classList.toggle('sel', +b.dataset.v === v)); txt('#tbT', TILES[v][0]);
    if (v === 2) { ts.ci = (ts.ci + 1) % COLORS.length; ts.color = COLORS[ts.ci]; q('#tsCar').style.color = ts.color; txt('#tbD', '누를 때마다 화면 속 차량 색이 바뀝니다.'); }
    else if (v === 4) { txt('#tbD', '쇼·예약 시간·볼륨을 고른 뒤 확인을 누르세요.'); this.modal(); }
    else txt('#tbD', ['무지개 도로 위를 달리는 화면', '시트를 고르면 방귀 소리가 납니다', '', '차 밖 스피커로 소리를 냅니다', '', '화면에 그림 그리기'][v] + ' (시연)'); },
  modal() { q('#lsM')?.remove(); q('.ts').insertAdjacentHTML('beforeend', `<div class="modal" id="lsM"><div style="text-align:center;font-weight:600">라이트 쇼</div>
      <div style="color:#b5b7bb">쇼를 시작하려면 확인을 누른 뒤 차에서 내려 문을 닫아 주세요. 공공도로 근처에서는 사용하지 마세요.</div>
      <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:5%;align-content:start"><div><div class="h6" style="margin-bottom:4px">라이트 쇼</div><div class="sel2"><span>Holiday Show</span><span>⌄</span></div>
        <div class="h6" style="margin:10px 0 4px">예약 시간</div><div class="chips">${['지금', '+1분', '+2분', '+3분'].map((t, i) => `<button data-a="chip" data-v="${i}" class="${i === ts.chip ? 'on' : ''}">${t}</button>`).join('')}</div></div>
        <div><div class="h6" style="margin-bottom:6px">볼륨</div><input type="range" min="0" max="10" value="7" aria-label="볼륨" style="width:100%"></div></div>
      <div class="btns"><button data-a="lsNo">취소</button><button class="p" data-a="lsOk">확인</button></div></div>`); },
  chip(v) { ts.chip = +v; st().querySelectorAll('[data-a=chip]').forEach(b => b.classList.toggle('on', +b.dataset.v === ts.chip)); },
  lsNo() { q('#lsM')?.remove(); },
  lsOk() { q('#lsM')?.remove(); q('.ts').insertAdjacentHTML('beforeend', `<button class="full" data-a="lsStop" style="background:#050506"><div><div class="h6">LIGHT SHOW</div><div style="font:200 clamp(24px,3.4vw,46px) Inter;margin-top:6px" id="lsT">0:00</div><div style="color:#7b8590;font-size:.8em">Holiday Show · 차량 외부 재생 중 · 누르면 정지</div></div></button>`);
    setBP({ parts: ['hl', 'mr', 'sp', 'gl'], beam: true }); const t0 = performance.now();
    const iv = setInterval(() => { const e = q('#lsT'); const b = document.getElementById('beam'); if (!e) { clearInterval(iv); if (b) b.setAttribute('opacity', 0); return; } const k = Math.floor((performance.now() - t0) / 230) % 4; if (b) b.setAttribute('opacity', k % 2 ? .32 : .04); e.textContent = '0:' + String(Math.floor((performance.now() - t0) / 1000) % 60).padStart(2, '0'); }, 115);
    note('라이트 쇼 · 헤드램프·미러·스피커 연동'); },
  lsStop() { q('.ts .full')?.remove(); setBP(MODES[cur].bp); note('라이트 쇼 정지'); },
};

/* ── 화웨이 · AITO M9 (하모니OS): 바다 배경 런처 · 위젯 · 앱 독 · 천장 스크린 · 화면 이어보기 ── */
const hw = { roof: false, at: 'center', dark: false };
const HWS = [['center', '중앙 화면'], ['pass', '조수석 화면'], ['roof', '천장 스크린 32″'], ['rl', '2열 좌'], ['rr', '2열 우']];
function cinemaRender() {
  H(`<div class="hw"><div class="st"><span>${clock()}</span><span style="flex:1"></span><span>5G</span><span>HarmonySpace</span></div>
    <div class="body"><div class="col"><div class="wg"><div class="big">${clock()}</div><div>${dateK()} · 맑음 24°</div></div>
        <div class="wg"><div class="h6" style="color:#ffffffb0">영화관</div><div class="row2"><button class="btnp" data-a="roof" id="hwRoof">천장 스크린 내리기</button><button class="btnp ghost" data-a="glass" id="hwGlass">유리 어둡게</button></div></div></div>
      <div class="col"><div class="vid" data-drag="vid" id="hwVid"><span class="pl">${PLAY}</span><div><b>지금 재생 중</b><small id="hwAt">중앙 화면 · 01:12:40</small></div></div>
        <div class="h6" style="color:#ffffffb0;margin-top:3%">세 손가락으로 밀기 → 이어볼 화면</div>
        <div class="tgt">${HWS.map(([v, n]) => `<button data-a="send" data-v="${v}" data-drop="${v}" class="${hw.at === v ? 'on' : ''}">${n}</button>`).join('')}</div></div></div>
    <div class="dock">${['#ff6b6b', '#4dabf7', '#51cf66', '#ffd43b', '#845ef7', '#ff922b', '#20c997'].map(c => `<span style="background:${c}"></span>`).join('')}</div></div>`);
}
const actCIN = {
  roof() { if (gear !== 'P') return note('정차(P) 상태에서만'); hw.roof = !hw.roof; txt('#hwRoof', hw.roof ? '천장 스크린 올리기' : '천장 스크린 내리기');
    setBP({ ...MODES[cur].bp, roof: hw.roof, glass: hw.dark ? 1 : 0 }); note(hw.roof ? '천장 32″ 스크린 전개 · 90°' : '천장 스크린 수납'); },
  glass() { hw.dark = !hw.dark; txt('#hwGlass', hw.dark ? '유리 밝게' : '유리 어둡게'); setBP({ ...MODES[cur].bp, roof: hw.roof, glass: hw.dark ? 1 : 0 }); note(hw.dark ? '매직글라스 암전' : '매직글라스 투명'); },
  send(v) { if (v === 'roof' && !hw.roof) return note('천장 스크린을 먼저 내리세요');
    hw.at = v; st().querySelectorAll('[data-a=send]').forEach(b => b.classList.toggle('on', b.dataset.v === v)); txt('#hwAt', `${HWS.find(x => x[0] === v)[1]} · 01:12:40`);
    setBP({ ...MODES[cur].bp, roof: hw.roof, glass: hw.dark ? 1 : 0, zone: v === 'rl' || v === 'rr' || v === 'roof' ? 'rear' : 'front' }); note(`${HWS.find(x => x[0] === v)[1]}에서 이어서 재생`); },
};

/* ── 리오토 L9 (Li OS): 듀얼 와이드 화면 · 영상 포스터 · 2열 냉장고·스크린·시트 ── */
const li = { fr: 4, mode: 'cold', rs: false, ms: false, vt: false };
function familyRender() {
  H(`<div class="li"><div class="lp"><div class="h6" style="color:#8a8f98">차량</div><div class="pk">P</div><svg viewBox="0 0 300 110" class="lcar"><path d="M20 82 Q18 64 36 58 L90 46 Q126 22 176 20 L232 22 Q262 28 278 54 L286 62 Q292 70 290 82 Z" fill="#d7dbe0"/><path d="M98 46 Q130 26 176 24 L228 26 Q252 32 266 52 Z" fill="#33373d"/><circle cx="78" cy="84" r="15" fill="#1d2024"/><circle cx="232" cy="84" r="15" fill="#1d2024"/></svg>
      <div class="qr">${[['rs', '후석 스크린'], ['ms', '2열 마사지'], ['vt', '2열 통풍']].map(([k, n]) => `<button data-a="tog" data-v="${k}" class="${li[k] ? 'on' : ''}">${n}</button>`).join('')}</div></div>
    <div class="rp"><div class="h6" style="color:#8a8f98">후석 엔터테인먼트 · 21.4″ 3K</div><div class="pg">${['#5f3dc4,#e64980', '#1971c2,#63e6be', '#e67700,#ffd43b', '#2b8a3e,#c0eb75', '#862e9c,#f783ac', '#364fc7,#91a7ff'].map((g, i) => `<button class="po" data-a="poster" data-v="${i}" style="background:linear-gradient(150deg,${g})"><span>시리즈 ${i + 1}</span></button>`).join('')}</div>
      <div class="frc"><div><div class="h6" style="color:#8a8f98">냉장고 · 2열 콘솔</div><div class="num" style="font-size:clamp(30px,4.4vw,62px)" id="liT">${li.fr}°</div></div>
        <div class="seg" style="background:#1b1c1f"><button data-a="frm" data-v="cold" class="${li.mode === 'cold' ? 'on' : ''}">냉장 0~7°</button><button data-a="frm" data-v="warm" class="${li.mode === 'warm' ? 'on' : ''}">보온 35~50°</button></div>
        <div class="pm"><button data-a="fr" data-v="-1" aria-label="온도 내리기">−</button><button data-a="fr" data-v="1" aria-label="온도 올리기">+</button></div></div></div></div>`);
}
const actFAM = {
  tog(k) { li[k] = !li[k]; st().querySelector(`[data-a=tog][data-v=${k}]`).classList.toggle('on', li[k]);
    setBP({ ...MODES[cur].bp, roof: li.rs, rRec: li.ms ? 24 : 14 }); note({ rs: li.rs ? '천장에서 후석 스크린이 내려옴' : '후석 스크린 수납', ms: li.ms ? '2열 마사지 켜짐' : '2열 마사지 꺼짐', vt: li.vt ? '2열 통풍 켜짐' : '2열 통풍 꺼짐' }[k]); },
  frm(v) { li.mode = v; li.fr = v === 'cold' ? 4 : 45; st().querySelectorAll('[data-a=frm]').forEach(b => b.classList.toggle('on', b.dataset.v === v)); txt('#liT', li.fr + '°'); note(v === 'cold' ? '냉장 4°' : '같은 냉장고가 보온 45°로'); },
  fr(d) { const [lo, hi] = li.mode === 'cold' ? [0, 7] : [35, 50]; li.fr = Math.max(lo, Math.min(hi, li.fr + +d)); txt('#liT', li.fr + '°'); },
  poster(v) { if (!li.rs) { li.rs = true; actFAM.tog('rs'); li.rs = true; } note(`시리즈 ${+v + 1} · 후석 스크린에서 재생`); },
};

/* ── NIO (NOMI): 세로형 밝은 화면 · 왼쪽 메뉴 · 대시보드 위 NOMI ── */
const ni = { from: 'L', amb: 0 };
const AMB = ['#69DB7C', '#F783AC', '#4DABF7', '#FFD43B'];
const SAY = [['분위기 좀 바꿔 줘', '앰비언트 조명을 바꿨어요.'], ['창문 조금 열어 줘', '창문을 10% 열었어요.'], ['신나는 노래 틀어 줘', '플레이리스트를 재생할게요.'], ['크루즈 컨트롤은 어떻게 켜?', '핸들 왼쪽 버튼을 누르면 됩니다.']];
function aiRender() {
  H(`<div class="nio"><div class="nav">${['차량', '편의', '조명', '주행', 'NOMI'].map((n, i) => `<span class="${i === 4 ? 'on' : ''}">${n}</span>`).join('')}</div>
    <div class="mn"><div class="h6">NOMI · 말하는 좌석</div><div class="seg" style="margin-top:4px"><button data-a="from" data-v="L" class="on">운전석</button><button data-a="from" data-v="R">조수석</button></div>
      <div class="h6" style="margin-top:5%">말해 보기</div><div class="cmds">${SAY.map(([s], i) => `<button data-a="say" data-v="${i}">“${s}”</button>`).join('')}</div>
      <div class="ans" id="niA">NOMI가 듣고 있어요</div>
      <div class="h6" style="margin-top:4%">앰비언트</div><div class="sw">${AMB.map((c, i) => `<button data-a="amb" data-v="${i}" style="background:${c}" aria-label="조명 색 ${i + 1}"></button>`).join('')}</div></div></div>`);
  nomi('L', 0);
}
function nomi(from, mood) { const n = $('#nomi'); n.style.setProperty('--rot', from === 'R' ? '22deg' : '-22deg'); n.dataset.mood = mood; }
const actAI = {
  from(v) { ni.from = v; st().querySelectorAll('[data-a=from]').forEach(b => b.classList.toggle('on', b.dataset.v === v)); nomi(v, 0); setBP({ ...MODES[cur].bp, zone: v === 'R' ? 'front' : 'driver' }); note(v === 'R' ? 'NOMI가 조수석 쪽으로 회전' : 'NOMI가 운전석 쪽으로 회전'); },
  say(v) { v = +v; nomi(ni.from, v === 3 ? 0 : 1); txt('#niA', `NOMI: ${SAY[v][1]}`);
    if (v === 0) this.amb((ni.amb + 1) % AMB.length); if (v === 1) setBP({ ...MODES[cur].bp, parts: ['nm', 'cm', 'gl'] }); setTimeout(() => nomi(ni.from, 0), 1800); },
  amb(v) { ni.amb = +v; document.documentElement.style.setProperty('--ac', AMB[ni.amb]); setBP({ ...MODES[cur].bp, parts: ['nm', 'cm', 'am'] }); },
};

/* ── 샤오미 YU7 (HyperOS): 카드 3장(차량 · 내비 · 미홈) · 하이퍼비전 띠 ── */
const DEV = [['거실 조명', '밝기 70%'], ['에어컨', '24°C'], ['공기청정기', '자동'], ['커튼', '닫힘'], ['현관 조명', '켜짐'], ['로봇청소기', '도착 전 청소']];
const mi = { on: new Set() };
function homeRender() {
  H(`<div class="mi"><div class="st"><span>${clock()}</span><span style="flex:1"></span><span>33°</span><span>5G</span></div>
    <div class="cds"><div class="cd"><div class="h6">YU7</div><svg viewBox="0 0 120 200" class="topcar"><rect x="30" y="14" width="60" height="172" rx="26" fill="#2f9e44"/><rect x="38" y="48" width="44" height="34" rx="8" fill="#0b2a14" opacity=".8"/><rect x="38" y="120" width="44" height="30" rx="8" fill="#0b2a14" opacity=".8"/></svg>
        <div class="row3"><button data-a="lock">잠금</button><button data-a="trunk">트렁크</button></div></div>
      <div class="cd map"><svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice"><rect width="200" height="200" fill="#dbe7f3"/><path d="M0 70H200M70 0V200M0 150Q100 140 200 156" stroke="#fff" stroke-width="10"/><path d="M30 190 Q60 120 110 112 T170 30" stroke="#1971c2" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="170" cy="30" r="6" fill="#e03131"/></svg>
        <div class="eta"><b>집까지 12분</b><small>8.4 km · 도착 ${clock()}</small></div></div>
      <div class="cd"><div class="h6">미홈 · 집</div><div class="rows">${DEV.map(([n, s], i) => `<div class="row"><span>${n}<small>${s}</small></span><button class="tg ${mi.on.has(i) ? 'on' : ''}" data-a="dev" data-v="${i}" aria-label="${n}"></button></div>`).join('')}</div></div></div>
    <div class="bar2"><button data-a="scene" data-v="arrive">도착 전 준비</button><button data-a="scene" data-v="leave">외출</button><button data-a="scene" data-v="whisper">속삭임 음성</button></div></div>`);
}
const actHOME = {
  dev(v) { v = +v; mi.on.has(v) ? mi.on.delete(v) : mi.on.add(v); q(`[data-a=dev][data-v="${v}"]`).classList.toggle('on', mi.on.has(v)); note(`${DEV[v][0]} ${mi.on.has(v) ? '켜짐' : '꺼짐'}`); },
  scene(v) { const set = v === 'arrive' ? [0, 1, 2, 4, 5] : v === 'leave' ? [] : null;
    if (set) { mi.on = new Set(set); st().querySelectorAll('[data-a=dev]').forEach(b => b.classList.toggle('on', mi.on.has(+b.dataset.v))); note(v === 'arrive' ? '도착 10분 전 장면 실행 (시연 예시)' : '외출 장면: 모두 끔'); }
    else note('속삭임 모드: “현관 불 켜 줘” · HyperOS 1.16'); },
  lock() { note('차량 잠금 (시연)'); }, trunk() { note('트렁크 열림 (시연)'); },
};

/* ── 지커 7X: 밝은 테마 · 모드 카드 · 하단 공조 독 ── */
const REST = [
  [['공조', '21°C 유지'], ['실내 조명', '3,000K 40%'], ['2열', '평탄화'], ['전원', '외부 전원 공급']],
  [['1열 시트', '38° 리클라이닝'], ['조명', '2,700K 10%'], ['마사지', '웨이브 · 약'], ['매직글라스', '불투명 70%']],
  [['창문 · 선루프', '닫힘'], ['사이드미러', '접힘'], ['와이퍼', '정지'], ['공조', '내기 순환']],
  [['2열 시트', '34° 라운지'], ['다리 받침', '전개'], ['조명', '2,700K 20%'], ['음향', '2열 존']],
];
const RESTBP = [{ parts: ['ac', 'am', 'rs', 'bt'], rFold: true }, { parts: ['fs', 'am', 'gl'], fRec: 38, glass: .7 }, { parts: ['mr', 'gl', 'ac'] }, { parts: ['rs', 'am', 'sp'], rRec: 34, zone: 'rear' }];
const zk = { set: 21.5 };
function restRender() {
  H(`<div class="zk"><div class="st"><span>휴식</span><span style="flex:1"></span><span>5G</span><span>78%</span><span>${clock()}</span></div>
    <div class="main"><div class="scene3d"><span class="pill" id="zkPill">모드를 고르세요</span>
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet"><ellipse cx="200" cy="182" rx="150" ry="12" fill="#1e2632" opacity=".12"/>
        <path d="M60 160 Q58 132 82 124 L132 112 Q170 76 214 72 L286 72 Q318 76 336 106 L352 118 Q364 126 362 160 Z" fill="#c7d2de"/><path d="M146 112 Q176 84 212 80 L278 80 Q306 84 320 110 Z" fill="#8fa1b5" opacity=".7"/>
        <circle cx="122" cy="162" r="22" fill="#2b3440"/><circle cx="122" cy="162" r="11" fill="#9aa8b8"/><circle cx="304" cy="162" r="22" fill="#2b3440"/><circle cx="304" cy="162" r="11" fill="#9aa8b8"/></svg></div>
      <div class="mc">${[['캠핑', '공조 · 실내등 유지', '<path d="M3 20l9-15 9 15z"/><path d="M12 5v15"/>'], ['웰니스', '조명 낮춤 · 마사지', '<path d="M12 21c-4-3-7-6-7-10a7 7 0 0 1 14 0c0 4-3 7-7 10z"/>'], ['세차', '창문 · 미러 · 와이퍼', '<path d="M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z"/>'], ['라운지', '2열 눕힘 · 다리 받침', '<path d="M4 18h16M6 18V9h5l3 5h4l2 4"/>']].map(([t, s, ic], i) => `<button class="m" data-a="mode" data-v="${i}">${I(ic)}<div>${t}<small>${s}</small></div></button>`).join('')}</div></div>
    <div class="dk">${I('<rect x="3" y="9" width="18" height="8" rx="3"/><path d="M6 9l2-4h8l2 4"/>')}${I('<path d="M7 3c0 3 2 3 2 6s-2 3-2 6M12 3c0 3 2 3 2 6s-2 3-2 6"/>')}${I('<path d="M4 10h16M6 14h12M9 18h6"/>')}<span><button data-a="tmp" data-v="-0.5" aria-label="온도 낮추기">‹</button> <b id="zkT">${zk.set.toFixed(1)}</b> <button data-a="tmp" data-v="0.5" aria-label="온도 높이기">›</button></span>${I('<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 2-6 4-6M14 12c4 0 6 2 6 4M12 14c0 4-2 6-4 6M10 12c-4 0-6-2-6-4"/>')}<span>LOW</span>${I('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>')}${I('<path d="M4 9h4l5-4v14l-5-4H4z"/>')}</div></div>`);
}
const actREST = {
  mode(v) { v = +v; st().querySelectorAll('[data-a=mode]').forEach(b => b.classList.toggle('on', +b.dataset.v === v)); txt('#zkPill', REST[v].map(r => r[1]).slice(0, 2).join(' · '));
    setBP(RESTBP[v]); ecnShow(v); note(`${['캠핑', '웰니스', '세차', '라운지'][v]} 모드 · 1탭으로 ${REST[v].length}개 항목`); },
  tmp(d) { zk.set = Math.max(16, Math.min(28, zk.set + +d)); txt('#zkT', zk.set.toFixed(1)); },
};

const MODES = [
{ id:'theme', name:'캐릭터 테마', color:'#FFD43B', parked:false, skin:'hy', icon:I('<path d="M12 3l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L12 15.6 7 18.3l1.2-5.6L4 8.9l5.6-.6z"/>'),
  credit:['현대차 × 포켓몬코리아 디스플레이 테마', '2026.02 출시 · ccNC 듀얼 12.3″ · 설정 → 디스플레이 테마에서 구매·적용 · 블루링크 스토어 유료(보도 기준 2만9,900원)', 'https://www.hyundaimotorgroup.com/ko/news/CONT0000000000203675'],
  bp:{ parts:['cl','cd','tc'] }, ecn:[['A1','계기판','바늘 색·배경 캐릭터·차량 아이콘'],['A2','홈 화면','카드 6종 캐릭터 일러스트'],['A2','시동 애니메이션','캐릭터 등장'],['T1','구매·설치','블루링크 스토어 → OTA']],
  hint:'홈 카드 중 ‘설정’을 눌러 테마를 구매·적용해 보세요', render(){ hy.page = 'home'; hyRender(); }, act: actHY,
  steps:[[500,()=>actHY.card(5)],[1300,()=>actHY.buy(THEMES[0].id)],[2700,()=>actHY.apply(THEMES[0].id)],[6400,()=>actHY.card(5)],[7000,()=>actHY.buy(THEMES[1].id)],[8400,()=>actHY.apply(THEMES[1].id)],[11600,()=>note('설정에서 언제든 기본 테마로')]] },
{ id:'pet', name:'펫 모드', color:'#66D9E8', parked:true, skin:'ts', clu:'cluOff', icon:I('<circle cx="8" cy="6" r="1.8"/><circle cx="16" cy="6" r="1.8"/><circle cx="4.5" cy="11" r="1.8"/><circle cx="19.5" cy="11" r="1.8"/><path d="M8 17c0-2.8 1.8-5 4-5s4 2.2 4 5c0 2-1.8 3-4 3s-4-1-4-3z"/>'),
  credit:['Tesla 펫(도그) 모드 · 캠프 모드', '주차 중 실내 온도 유지 · 캠프 모드는 USB·저전압 전원 유지, 감시 모드·경보 꺼짐 · 화면 구성은 모델Y 시승 영상 참고', 'https://www.tesla.com/ownersmanual/modely/en_us/GUID-4F3599A1-20D9-4A49-B4A0-5261F957C096.html'],
  bp:{ parts:['ac'] }, ecn:[['V1','공조','설정 온도 유지'],['A2','중앙 디스플레이','차 밖에서 보이는 큰 안내 화면'],['E1','배터리','정차 중 공조 전력 공급'],['—','캠프 모드','USB·12V 전원 유지, 감시 모드 꺼짐']],
  hint:'공조의 유지 끔 · 유지 · 펫 · 캠프를 눌러 보세요', render(){ ts.seg = 'off'; petRender(); }, act: actPET,
  steps:[[700,()=>actPET.seg('pet')],[3600,()=>actPET.closeFull()],[4000,()=>actPET.seg('camp')]] },
{ id:'show', name:'라이트 쇼', color:'#FF6B6B', parked:true, skin:'ts', clu:'cluOff', icon:I('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
  credit:['Tesla 토이박스 · 라이트 쇼 · Grok', '토이박스(컬러라이저·붐박스·라이트 쇼) → 쇼·예약 시간·볼륨 선택 후 확인 · 화면 구성은 모델Y 토이박스 시승 영상 참고 · Grok은 2025.07 미국부터', 'https://www.tesla.com/ownersmanual/models/en_us/GUID-F6E2CD5E-F226-4167-AC48-BD021D1FFDAB.html'],
  bp:{ parts:['hl','mr','sp'] }, ecn:[['L1','헤드램프·주간등','음악 박자에 맞춰 점멸'],['M1','사이드미러','접힘·펼침 동작'],['S1','스피커','외부 재생'],['—','컬러라이저','화면 속 차량 색 변경']],
  hint:'토이박스 타일을 눌러 보세요 · 컬러라이저는 누를 때마다 색이 바뀝니다', render(){ showRender(); }, act: actSHOW,
  steps:[[500,()=>actSHOW.tile(2)],[1400,()=>actSHOW.tile(2)],[2400,()=>actSHOW.tile(4)],[3600,()=>actSHOW.chip(1)],[4400,()=>actSHOW.lsOk()],[7600,()=>note('AI 비서 Grok: 대화에서 차량 기능 명령까지')]] },
{ id:'cinema', name:'영화관', color:'#4DABF7', parked:true, skin:'hw', icon:I('<rect x="2.5" y="4" width="19" height="13" rx="2"/><path d="M8 20.5h8"/>'),
  credit:['화웨이 × AITO(问界) M9 · 하모니OS', '천장 32″ 스크린 · 3개 화면 + 2열 · 세 손가락으로 화면 이어보기 · 영상은 정차 중만 · 화면 구성은 M9 시승 영상 참고', 'https://www.autohome.com.cn/ask/24260730.html'],
  bp:{ parts:['rf','pj','gl','sp','rs'] }, ecn:[['C1','천장 스크린 32″','90° 전개'],['C2','프로젝터','투영'],['D1','매직글라스','암전'],['S1','스피커','좌석 존'],['—','화면 이어보기','세 손가락 → 다른 화면']],
  hint:'영상 카드를 끌어 다른 화면에 놓거나, 화면 이름을 누르세요', render(){ hw.roof = false; hw.at = 'center'; hw.dark = false; cinemaRender(); }, act: actCIN,
  steps:[[500,()=>actCIN.roof()],[1900,()=>actCIN.glass()],[3300,()=>actCIN.send('roof')],[4800,()=>actCIN.send('rl')],[6200,()=>note('기어를 D로 바꾸면 영상 자동 잠금')]] },
{ id:'family', name:'가족', color:'#FFA94D', parked:false, skin:'li', clu:'cluLi', icon:I('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
  credit:['리오토(理想) L9 · Li OS', '중앙·조수석 듀얼 화면 · 천장 후석 스크린 21.4″ 3K · 2열 콘솔 냉장고 0~7° / 보온 35~50° · 화면 구성은 L9 시승 영상 참고', 'https://kr-asia.com/is-li-autos-commitment-to-maximizing-user-value-its-moat'],
  bp:{ parts:['fr','rf','rs','sp'], zone:'rear' }, ecn:[['G1','냉장고','냉장 0~7° / 보온 35~50°'],['C1','후석 스크린','천장에서 전개'],['B2','2열 시트','마사지 · 통풍'],['S1','스피커','2열 존']],
  hint:'냉장고 온도 −/+ · 냉장/보온, 후석 스크린·마사지를 눌러 보세요', render(){ Object.assign(li, { fr: 4, mode: 'cold', rs: false, ms: false, vt: false }); familyRender(); }, act: actFAM,
  steps:[[500,()=>actFAM.tog('rs')],[1500,()=>actFAM.poster(2)],[2600,()=>actFAM.tog('ms')],[3700,()=>actFAM.frm('warm')],[4800,()=>actFAM.fr(2)]] },
{ id:'ai', name:'AI 비서', color:'#69DB7C', parked:false, skin:'nio', clu:'cluZk', icon:I('<path d="M12 3v3M12 18v3M4.2 7.5l2.6 1.5M17.2 15l2.6 1.5M4.2 16.5l2.6-1.5M17.2 9l2.6-1.5"/><circle cx="12" cy="12" r="4"/>'),
  credit:['NIO · NOMI', '대시보드 위 얼굴형 AI가 말한 좌석 쪽으로 회전 · NOMI GPT(2024.04)로 대화·조명 조합 · 화면 구성은 ET5 시승 영상 참고', 'https://www.nio.com/blog/history-behind-nomi'],
  bp:{ parts:['nm','cm','am'] }, ecn:[['N1','NOMI','말한 좌석 방향으로 회전·표정'],['H1','실내 카메라·마이크','화자 위치 인식'],['E2','앰비언트 라이트','대화로 색 변경']],
  hint:'말하는 좌석을 고르고, 문장을 눌러 NOMI에게 말해 보세요', render(){ aiRender(); }, act: actAI,
  steps:[[600,()=>actAI.from('R')],[1600,()=>actAI.say(0)],[3600,()=>actAI.from('L')],[4600,()=>actAI.say(3)]] },
{ id:'home', name:'홈 연결', color:'#FF922B', parked:false, skin:'mi', clu:'cluMi', icon:I('<path d="M3 12l9-8 9 8"/><path d="M9 21v-6h6v6"/>'),
  credit:['샤오미 YU7 · HyperOS', '중앙 화면 카드 3장(차량·내비·앱) · 앞유리 아래 하이퍼비전 띠 · 사람×차×집 생태계 · 화면 구성은 YU7 시승 영상 참고', 'https://www.mi.com/global/event/human-car-home-launch-event/'],
  bp:{ parts:['hv','tc','cd'] }, ecn:[['A3','하이퍼비전','앞유리 아래 파노라마 띠'],['T1','통신 모듈','집 기기 원격 제어'],['A2','중앙 디스플레이','카드 3장 · 미홈']],
  hint:'미홈 기기 토글, ‘도착 전 준비’ 장면을 눌러 보세요', render(){ mi.on = new Set(); homeRender(); }, act: actHOME,
  steps:[[600,()=>actHOME.dev(1)],[1500,()=>actHOME.scene('arrive')],[3200,()=>actHOME.scene('whisper')]] },
{ id:'rest', name:'휴식 모드', color:'#B197FC', parked:true, skin:'zk', clu:'cluZk', icon:I('<path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z"/>'),
  credit:['지커(ZEEKR) 7X · 캠핑·웰니스·세차 모드', '밝은 테마 화면 · 하단 공조 독 · 2열 다리 받침 휴식 · 11/22 매장 답사 + 지커 7X 시승 영상 참고 · 답사 불만: 메뉴가 깊고 경로가 많음', 'https://www.zeekrlife.com/en-nz/posts/inner-beauty-how-the-zeekr-009-is-redefining-luxury-travel-in-the-electric-age'],
  bp:{ parts:['fs','ac','am'] }, ecn:[['B1','1열 시트','14° → 38° 리클라이닝'],['B2','2열 시트','라운지 34° · 다리 받침'],['D1','매직글라스','불투명 70%'],['E2','앰비언트','2,700K 10%'],['M1','세차','미러 접힘 · 창문 닫힘']],
  hint:'모드 카드를 누르면 시트·조명·유리가 한 번에 바뀝니다', render(){ zk.set = 21.5; restRender(); }, act: actREST,
  steps:[[400,()=>actREST.mode(0)],[1900,()=>actREST.mode(1)],[3400,()=>actREST.mode(2)],[4900,()=>actREST.mode(3)],[6200,()=>note('답사 불만 “메뉴가 깊다” → 1탭으로')]] },
];

/* ── 테마 적용: 계기판 바늘·배경·차량 아이콘 · 시동 애니메이션 ── */
let themeAc = null;
function applyTheme(t) { themeAc = t ? t.color : null;
  const w = $('#wall'); w.classList.toggle('on', !!t);
  $('#wallChr').innerHTML = t ? `<span class="a1">${art(t, 2)}</span><span class="a2">${art(t, 3)}</span>` : '';
  w.style.background = t ? t.wall : ''; const eg = document.getElementById('egoB'); if (eg) eg.setAttribute('fill', t ? t.color : '#10141a'); paint(); }
function bootAll(t, after) {
  const d = $('#dash'); d.querySelector('.bootAll')?.remove();
  d.insertAdjacentHTML('beforeend', `<div class="bootAll" style="--ac:${t.color}"><div class="sweep"></div><div class="hz"></div><div class="who">${art(t, 3)}</div><div class="nm">${t.name.toUpperCase()}</div></div>`);
  const tk = setTimeout(() => { applyTheme(t); after && after(); const b = d.querySelector('.bootAll'); if (b) { b.classList.add('out'); setTimeout(() => b.remove(), 600); } }, 1700); timers.push(tk);
}

/* ── 엔진: 직접 조작이 기본, 자동 시연은 같은 동작을 순서대로 실행 ── */
let cur = -1, timers = [], auto = false, playing = false, gear = 'P', hist = [], raf = 0;
const HOLD = 1600;
const dur = m => m.steps[m.steps.length - 1][0] + HOLD;
function paint() { const m = MODES[cur]; document.documentElement.style.setProperty('--ac', themeAc || (m ? m.color : '#7fd1ff')); }
function lockCheck() { const m = MODES[cur]; $('#cid').classList.toggle('locked', !!(m && m.parked && gear !== 'P')); }
function setGear(g) { gear = g; gearUI(g); setSpeed(g === 'D' ? 42 : 0); setPower(g === 'D' ? 18 : 0); $('#zkSp').textContent = g === 'D' ? 42 : 0; $('#miSp').textContent = g === 'D' ? 42 : 0; lockCheck(); }
function ecnList(m) { $('#ecn').innerHTML = m ? m.ecn.map(([c, a, b]) => `<li><code>${c}</code><div><span>${a}</span><small>${b}</small></div></li>`).join('') : '<li class="on"><code>—</code><div><span>모드를 고르면 바뀌는 부품이 여기 표시됩니다</span></div></li>';
  $('#ecnNo').textContent = m ? `CP-01-${String(cur + 1).padStart(2, '0')}` : 'CP-01'; $('#tbMode').textContent = m ? m.name : '대기'; $('#tbSheet').textContent = `SHEET ${cur + 1}/8`; }
function ecnShow(k) { [...document.querySelectorAll('#ecn li')].forEach((l, i) => l.classList.toggle('on', k == null || i <= k)); }
function stop() { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(raf); playing = false; $('#playOne').textContent = '▶ 이 화면 자동 시연'; }
function home() {
  stop(); cur = -1; applyTheme(null); $('#dash').dataset.skin = 'gen'; cluMode(null); setBP({}); ecnList(null); lockCheck();
  H(''); $('#stage').innerHTML = `<div class="scene ui" style="display:grid;grid-template-columns:repeat(4,1fr);gap:3%;align-content:center">${MODES.map((m, i) => `<button class="pane" data-i="${i}" style="aspect-ratio:1.5;display:grid;place-items:center;gap:4px;color:#cfd6de"><span style="width:clamp(18px,2.2vw,28px);display:block;color:${m.color}">${m.icon}</span><span style="font-size:clamp(10px,1vw,13px)">${m.name}</span></button>`).join('')}</div>`;
  $('#appName').textContent = '홈'; document.querySelectorAll('#dock button').forEach(b => b.setAttribute('aria-pressed', 'false'));
  $('#credit').innerHTML = '모드를 고른 뒤 <b>화면을 직접 눌러</b> 조작하세요. 순서대로 보고 싶으면 <b>자동 시연</b>을 켜세요.'; $('#hint').textContent = ''; $('#prog').style.width = '0';
}
function open(i, play, fromHist) {
  stop(); if (!fromHist && cur !== i) hist.push(cur);
  cur = (i + MODES.length) % MODES.length; const m = MODES[cur];
  if (m.id !== 'theme' || !hy.theme) applyTheme(m.id === 'theme' ? hy.theme : null);
  $('#dash').dataset.skin = m.skin; cluMode(m.clu || null); $('#dash').querySelector('.bootAll')?.remove();
  paint(); $('#stage').innerHTML = '<div class="scene"></div>'; m.render();
  $('#appName').textContent = m.name;
  document.querySelectorAll('#dock button').forEach((b, k) => b.setAttribute('aria-pressed', k === cur));
  document.querySelector(`#dock button[data-i="${cur}"]`).scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  const [who, what, url] = m.credit;
  $('#credit').innerHTML = `<b>현업 사례 · ${who}</b> — ${what}<a href="${url}" target="_blank" rel="noopener">출처</a>`; $('#hint').textContent = m.hint;
  setBP(m.bp); ecnList(m); ecnShow(); lockCheck(); $('#prog').style.width = '0';
  if (!play) return;
  playing = true; $('#playOne').textContent = '❚❚ 시연 멈춤';
  m.steps.forEach(([t, fn]) => timers.push(setTimeout(() => { try { fn(); } catch (e) { /* 장면이 바뀐 뒤 늦게 온 동작은 무시 */ } }, t)));
  const D = dur(m), t0 = performance.now();
  const tick = () => { const p = Math.min(1, (performance.now() - t0) / D); $('#prog').style.width = (p * 100) + '%'; if (p < 1) raf = requestAnimationFrame(tick); else { playing = false; $('#playOne').textContent = '▶ 이 화면 자동 시연'; } }; tick();
  if (auto) timers.push(setTimeout(() => open(cur + 1, true), D));
}
function setAuto(v) { auto = v; $('#autoIc').innerHTML = v ? PAUSE : PLAY; $('#autoTx').textContent = v ? '자동 시연 멈춤' : '자동 시연'; if (v) open(cur < 0 ? 0 : cur + 1, true); else stop(); }
function takeOver() { if (playing || auto) { if (auto) setAuto(false); else stop(); note('직접 조작으로 전환'); } }

buildCluster(); buildBP();
$('#autoIc').innerHTML = PLAY;
$('#dock').innerHTML = MODES.map((m, i) => `<button data-i="${i}" aria-pressed="false">${m.icon}${m.name}</button>`).join('');
$('#dock').onclick = e => { const b = e.target.closest('button'); if (b) { if (auto) setAuto(false); open(+b.dataset.i, false); } };
$('#stage').addEventListener('click', e => {
  const h = e.target.closest('button[data-i]'); if (h && cur < 0) { open(+h.dataset.i, false); return; }
  const b = e.target.closest('[data-a]'); if (!b || cur < 0 || b.hasAttribute('disabled')) return;
  if (MODES[cur].parked && gear !== 'P') return;
  takeOver(); const f = MODES[cur].act[b.dataset.a]; if (f) f.call(MODES[cur].act, b.dataset.v, b);
});
// 끌어다 놓기: 화웨이 ‘세 손가락으로 밀기’를 마우스·터치 드래그로
{ let drag = null;
  $('#stage').addEventListener('pointerdown', e => { const d = e.target.closest('[data-drag]'); if (!d) return; e.preventDefault();
    const r = d.getBoundingClientRect(); drag = { el: d.cloneNode(true), dx: e.clientX - r.left, dy: e.clientY - r.top };
    Object.assign(drag.el.style, { position: 'fixed', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', zIndex: 99, pointerEvents: 'none', opacity: .9, transform: 'scale(.9)', boxShadow: '0 20px 40px #000a' });
    document.body.appendChild(drag.el); });
  addEventListener('pointermove', e => { if (!drag) return; drag.el.style.left = e.clientX - drag.dx + 'px'; drag.el.style.top = e.clientY - drag.dy + 'px';
    document.querySelectorAll('[data-drop]').forEach(t => t.classList.toggle('hov', t === document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drop]'))); });
  addEventListener('pointerup', e => { if (!drag) return; drag.el.remove(); drag = null; const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-drop]');
    document.querySelectorAll('[data-drop]').forEach(x => x.classList.remove('hov')); if (t && cur >= 0 && MODES[cur].act.send) { takeOver(); MODES[cur].act.send(t.dataset.drop); } }); }
$('#auto').onclick = () => setAuto(!auto);
$('#playOne').onclick = () => { if (cur < 0) return open(0, true); playing ? stop() : open(cur, true, true); };
$('#kHome').onclick = () => { setAuto(false); home(); };
$('#kBack').onclick = () => { const p = hist.pop(); if (p == null || p < 0) home(); else open(p, false, true); };
$('#kGear').onclick = () => setGear(gear === 'P' ? 'D' : 'P');
document.addEventListener('keydown', e => {
  if (e.target.closest('input')) return;
  if (e.key >= '1' && e.key <= '8') open(+e.key - 1, false);
  else if (e.key === 'ArrowRight') open(cur + 1, false); else if (e.key === 'ArrowLeft') open(cur < 0 ? MODES.length - 1 : cur - 1, false);
  else if (e.key === ' ' && !e.target.closest('button')) { e.preventDefault(); setAuto(!auto); }
});
const tickClock = () => { $('#clock').textContent = clock(); }; tickClock(); setInterval(tickClock, 15000);
gearUI('P'); setPower(0);
const start = MODES.findIndex(m => location.hash === '#' + m.id);
if (start >= 0) open(start, false); else home();
