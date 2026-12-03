"""서비스 시연 지도를 넓은 도로망 + 목적지 5곳 + 경로 안내 + 따라가는 카메라로 교체 (1회 실행).
지도는 성북구 안암동 고려대 주변을 단순화한 약도이며 실제 축척·선형과 다르다."""
import pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'demo' / 'src.html'
s = p.read_text()


def cut(a, b, new, incl_b=False):
    global s
    i = s.index(a); j = s.index(b, i) + (len(b) if incl_b else 0)
    s = s[:i] + new + s[j:]


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


# ── 지도 SVG: 도로는 JS가 ROADS에서 그린다(주행 경로와 그림이 항상 같도록) ──
cut('<svg class="m"', '</svg>', '''<svg class="m" id="msvg" viewBox="300 300 900 580" preserveAspectRatio="xMidYMid slice" aria-label="안암동 고려대 주변 약도">
        <defs><pattern id="blk" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><rect width="46" height="46" fill="#11161c"/><rect x="5" y="5" width="36" height="36" rx="3" fill="#161c23"/></pattern>
          <linearGradient id="rt" x1="0" x2="1"><stop offset="0" stop-color="#9db7ff"/><stop offset="1" stop-color="#7fd6a4"/></linearGradient></defs>
        <rect x="-400" y="-400" width="2400" height="1900" fill="url(#blk)"/>
        <g id="areas">
          <path d="M705 285 L1010 290 L1020 676 L725 690 L668 560 Z" fill="#17241d" stroke="#21362a"/>
          <path d="M1075 300 L1410 312 L1420 660 L1075 672 Z" fill="#17241d" stroke="#21362a"/>
          <path d="M935 730 L1035 725 L1040 835 L940 840 Z" fill="#1d1f26" stroke="#2a2d36"/>
          <path d="M1475 -400 C1500 300 1505 700 1490 1500" stroke="#173049" stroke-width="26" fill="none" opacity=".85"/>
        </g>
        <g id="roadsDraw" fill="none" stroke-linecap="round"></g>
        <path id="routeLine" d="" fill="none" stroke="url(#rt)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
        <g id="labels">
          <text class="lab b" x="800" y="610">고려대학교</text><text class="lab" x="800" y="627">안암캠퍼스</text>
          <text class="lab" x="1180" y="440">이공계캠퍼스</text><text class="lab" x="945" y="860">고려대 안암병원</text>
          <text class="lab" x="1500" y="470" transform="rotate(90 1500 470)">정릉천</text>
          <text class="lab r" transform="translate(684 540) rotate(-84)">인촌로</text>
          <text class="lab r" x="230" y="737">고려대로</text><text class="lab r" x="1230" y="676">고려대로</text>
          <text class="lab r" x="200" y="222">종암로</text><text class="lab r" x="1220" y="262">종암로</text>
          <text class="lab r" transform="translate(1062 470) rotate(87)">개운사길</text>
          <text class="lab r" transform="translate(150 990) rotate(-7)">보문로</text>
          <text class="lab r" transform="translate(928 960) rotate(87)">제기로</text>
          <text class="lab r" transform="translate(548 640) rotate(-80)">참살이길</text>
          <text class="lab r" x="905" y="408">캠퍼스길</text><text class="lab r" x="1255" y="582">이공계길</text>
          <text class="lab r" transform="translate(1462 860) rotate(88)">정릉천변길</text>
        </g>
        <g id="pois"></g>
        <g id="roads" fill="none" stroke="none"></g>
        <g id="puck" transform="translate(645 690)"><circle r="26" fill="#9db7ff22"/><circle r="15" fill="#1a2232" stroke="#9db7ff" stroke-width="2"/><path d="M0 -8 L6 6 L0 3 L-6 6 Z" fill="#9db7ff"/></g>
      </svg>''', incl_b=True)

# ── 경로 카드: 목적지 5곳 고르기 ──
cut('<div class="route">', '<div class="mnote">', '''<div class="route" id="route"><b id="rtName">고려대학교 중앙광장 주차장</b><span id="rtTx">경로 계산 중</span>
        <div class="eta"><span id="rtMin">—</span><span id="rtKm">—</span><em id="rtArr"></em></div><div class="dests" id="dests"></div></div>
      ''')
rep('.screen[data-view=nav] .route{top:auto;bottom:1.2cqw}.driving .route{display:none}',
    '.dests{display:flex;flex-wrap:wrap;gap:.4cqw;margin-top:.7cqw;max-width:26cqw}.dests button{padding:.25cqw .7cqw;border-radius:99cqw;background:#ffffff12;font-size:.88cqw;color:#cfd6de}'
    '.dests button.on{background:var(--ok);color:#0b0d10;font-weight:700}.dests button:hover{background:#ffffff26}.dests button.on:hover{background:var(--ok)}'
    '.map .poi text{font:600 12px Pretendard,sans-serif;fill:#dfe5ec}.map .poi.dest circle.ring{stroke:var(--ok);stroke-width:3;fill:none}')

# 왼쪽 목적지 카드: 현재 목적지·남은 거리, 누르면 내비 화면
rep('<div class="card dest">', '<div class="card dest" id="destCard" role="button" tabindex="0" style="cursor:pointer">')
rep('고려대학교 중앙광장<b>4분 · 1.1km</b>', '<span id="destTx">고려대학교 중앙광장 주차장</span><b id="destKm">—</b>')

# ── 주행 엔진 전체 교체 ──
cut('/* ── 주행: 지도에 그린 도로선을', '/* ── 테마 팩:', r'''/* ── 주행: 넓은 도로망(순환로) · 목적지 5곳 · 최단 경로 안내 · 차를 따라가는 지도 ── */
const ROADS = [
  { id: 'inchon', name: '인촌로', w: 22, d: 'M560 1100 C590 960 620 820 640 720 C660 620 668 450 690 250 C700 160 702 80 705 0' },
  { id: 'korea', name: '고려대로', w: 20, d: 'M0 760 C300 745 500 728 640 720 C820 710 1000 700 1200 690 C1350 684 1480 680 1600 676' },
  { id: 'jongam', name: '종암로', w: 18, d: 'M0 228 C250 232 500 242 690 250 C860 258 1100 270 1600 290' },
  { id: 'gaeun', name: '개운사길', w: 10, d: 'M1030 266 C1040 400 1045 520 1050 698' },
  { id: 'bomun', name: '보문로', w: 14, d: 'M0 1010 C200 990 300 960 420 900 C520 850 600 790 640 720' },
  { id: 'jegi', name: '제기로', w: 12, d: 'M905 703 C908 800 912 950 920 1100' },
  { id: 'stream', name: '정릉천변길', w: 10, d: 'M1440 0 C1452 300 1458 600 1448 1100' },
  { id: 'cham', name: '참살이길', w: 8, d: 'M560 725 C545 650 560 560 600 500 C625 465 650 450 668 440' },
  { id: 'campus', name: '캠퍼스길', w: 9, d: 'M654 600 C720 585 790 540 830 470 C880 400 960 420 1040 420' },
  { id: 'eng', name: '이공계길', w: 9, d: 'M1048 600 C1150 590 1300 600 1454 590' },
];
const DESTS = [
  { id: 'plaza', name: '고려대학교 중앙광장 주차장', short: '중앙광장', x: 830, y: 470, kind: 'P' },
  { id: 'kustn', name: '고려대역', short: '고려대역', x: 690, y: 250, kind: '6' },
  { id: 'hana', name: '하나스퀘어 주차장(이공계)', short: '하나스퀘어', x: 1180, y: 592, kind: 'P' },
  { id: 'hosp', name: '고려대 안암병원', short: '안암병원', x: 909, y: 820, kind: '+' },
  { id: 'bomun', name: '보문역', short: '보문역', x: 300, y: 961, kind: '6' },
];
const STEP = 3, PX = 1.1, M_PER_PX = 2.1, WORLD = { x: 0, y: 0, w: 1600, h: 1100 };   // PX: 시연용으로 시간을 압축한 이동 속도
const NS2 = 'http://www.w3.org/2000/svg', RD = {}, XS = [];
ROADS.forEach(r => { const el = document.createElementNS(NS2, 'path'); el.setAttribute('d', r.d); $('#roads').appendChild(el);
  const L = el.getTotalLength(), pts = []; for (let t = 0; t <= L; t += STEP) { const q = el.getPointAtLength(t); pts.push([q.x, q.y]); } RD[r.id] = { ...r, L: (pts.length - 1) * STEP, pts };
  $('#roadsDraw').insertAdjacentHTML('beforeend', `<path d="${r.d}" stroke="#2c333d" stroke-width="${r.w}"/>${r.w >= 18 ? `<path d="${r.d}" stroke="#3a434f" stroke-width="1.6" stroke-dasharray="14 12"/>` : ''}`); });
ROADS.forEach((a, i) => ROADS.slice(i + 1).forEach(b => { let best = null;
  RD[a.id].pts.forEach((p, ia) => RD[b.id].pts.forEach((q, ib) => { const d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < 14 && (!best || d < best.d)) best = { d, sa: ia * STEP, sb: ib * STEP }; }));
  if (best) XS.push({ id: a.id + '/' + b.id, a: a.id, b: b.id, sa: best.sa, sb: best.sb }); }));
const at = (r, s) => { const P = RD[r].pts, k = Math.max(0, Math.min(P.length - 1, s / STEP)), i = Math.floor(k), f = k - i, A = P[i], B = P[Math.min(i + 1, P.length - 1)]; return [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f]; };
const head = (r, s, dir) => { const a = at(r, s - 4 * dir), b = at(r, s + 4 * dir), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
const near = (x, y) => { let best = null; ROADS.forEach(r => RD[r.id].pts.forEach((p, i) => { const d = Math.hypot(p[0] - x, p[1] - y); if (!best || d < best.d) best = { d, road: r.id, s: i * STEP }; })); return best; };
DESTS.forEach(d => Object.assign(d, near(d.x, d.y)));
{ const st = near(645, 690); C.road = st.road; C.s = st.s; C.dir = 1; }
C.dest = 'plaza'; C.plan = null; C.manual = false;

// 그래프: 도로별 중요 지점(끝점·교차로·목적지)을 노드로, 도로 구간을 간선으로
const NODES = [], ADJ = {};
const nodeAt = {};   // `${road}:${s}` → 노드 id
function addNode(pos) { const id = NODES.length; NODES.push(pos); pos.forEach(q => { nodeAt[q.road + ':' + q.s] = id; }); ADJ[id] = []; return id; }
XS.forEach(x => addNode([{ road: x.a, s: x.sa }, { road: x.b, s: x.sb }]));
DESTS.forEach(d => { if (!nodeAt[d.road + ':' + d.s]) d.node = addNode([{ road: d.road, s: d.s }]); else d.node = nodeAt[d.road + ':' + d.s]; });
ROADS.forEach(r => { [0, RD[r.id].L].forEach(s => { if (nodeAt[r.id + ':' + s] == null) addNode([{ road: r.id, s }]); }); });
DESTS.forEach(d => { d.node = nodeAt[d.road + ':' + d.s]; });
ROADS.forEach(r => { const list = Object.keys(nodeAt).filter(k => k.startsWith(r.id + ':')).map(k => +k.split(':')[1]).sort((a, b) => a - b);
  for (let i = 0; i < list.length - 1; i++) { const a = nodeAt[r.id + ':' + list[i]], b = nodeAt[r.id + ':' + list[i + 1]], w = list[i + 1] - list[i];
    ADJ[a].push({ to: b, road: r.id, s0: list[i], s1: list[i + 1], w }); ADJ[b].push({ to: a, road: r.id, s0: list[i + 1], s1: list[i], w }); } });
const sOn = (id, road) => NODES[id].find(q => q.road === road).s;

// 현재 위치 → 목적지 최단 경로(진행 방향 우선, 뒤로 가면 U턴 비용)
function plan() {
  const dest = DESTS.find(d => d.id === C.dest), list = Object.keys(nodeAt).filter(k => k.startsWith(C.road + ':')).map(k => +k.split(':')[1]).sort((a, b) => a - b);
  const ahead = C.dir > 0 ? list.find(s => s > C.s + .5) : [...list].reverse().find(s => s < C.s - .5);
  const behind = C.dir > 0 ? [...list].reverse().find(s => s <= C.s + .5) : list.find(s => s >= C.s - .5);
  const dist = {}, prev = {}, Q = new Set(Object.keys(ADJ).map(Number)); Object.keys(ADJ).forEach(k => dist[k] = Infinity);
  const start = [];
  if (ahead != null) start.push({ n: nodeAt[C.road + ':' + ahead], w: Math.abs(ahead - C.s), edge: { road: C.road, s0: C.s, s1: ahead } });
  if (behind != null) start.push({ n: nodeAt[C.road + ':' + behind], w: Math.abs(C.s - behind) + 300, edge: { road: C.road, s0: C.s, s1: behind, uturn: true } });
  start.forEach(o => { if (o.w < dist[o.n]) { dist[o.n] = o.w; prev[o.n] = { from: null, e: o.edge }; } });
  // 목적지가 지금 도로의 바로 앞에 있으면 그대로
  if (dest.road === C.road && (dest.s - C.s) * C.dir > 0 && (ahead == null || Math.abs(dest.s - C.s) <= Math.abs(ahead - C.s) + .5)) return { steps: [{ road: C.road, s0: C.s, s1: dest.s }], len: Math.abs(dest.s - C.s) };
  while (Q.size) { let u = null; Q.forEach(n => { if (u == null || dist[n] < dist[u]) u = n; }); if (dist[u] === Infinity) break; Q.delete(u); if (u === dest.node) break;
    ADJ[u].forEach(e => { const nd = dist[u] + e.w; if (nd < dist[e.to]) { dist[e.to] = nd; prev[e.to] = { from: u, e }; } }); }
  if (dist[dest.node] === Infinity) return null;
  const steps = []; let n = dest.node; while (n != null && prev[n]) { steps.unshift(prev[n].e); n = prev[n].from; }
  // 같은 도로·같은 방향으로 이어지는 구간은 합침
  const merged = []; steps.forEach(e => { const l = merged[merged.length - 1];
    if (l && l.road === e.road && Math.sign(l.s1 - l.s0) === Math.sign(e.s1 - e.s0) && !e.uturn) l.s1 = e.s1; else merged.push({ ...e }); });
  return { steps: merged, len: dist[dest.node] };
}
function nextTurn(pl) {   // 지금 도로에서 다음 갈아타기 지점과 방향
  if (!pl || pl.steps.length < 2) return null; const a = pl.steps[0], b = pl.steps[1];
  if (a.uturn || b.road === a.road) return { kind: 'U', dist: Math.abs(a.s1 - a.s0) };
  const dir = Math.sign(a.s1 - a.s0), dirB = Math.sign(b.s1 - b.s0), h = head(a.road, a.s1, dir), c = [(at(b.road, b.s0 + dirB * 40)[0] - at(b.road, b.s0)[0]), (at(b.road, b.s0 + dirB * 40)[1] - at(b.road, b.s0)[1])], l = Math.hypot(...c) || 1;
  const cross = (h[0] * c[1] - h[1] * c[0]) / l; return { kind: cross > .3 ? 'R' : cross < -.3 ? 'L' : 'S', road: b.road, s: a.s1, sB: b.s0, dirB, dist: Math.abs(a.s1 - C.s) };
}
function drawRoute(pl) {
  if (!pl) { $('#routeLine').setAttribute('d', ''); return; }
  const pts = []; pl.steps.forEach(e => { const dir = Math.sign(e.s1 - e.s0) || 1; for (let s = e.s0; dir > 0 ? s <= e.s1 : s >= e.s1; s += dir * 6) pts.push(at(e.road, s)); pts.push(at(e.road, e.s1)); });
  $('#routeLine').setAttribute('d', pts.length ? 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') : '');
}
function drawPois() {
  $('#pois').innerHTML = DESTS.map(d => { const on = d.id === C.dest, col = d.kind === '6' ? '#b5651d' : d.kind === '+' ? '#c8322b' : '#2b3b55';
    return `<g class="poi ${on ? 'dest' : ''}" transform="translate(${d.x} ${d.y})">${on ? '<circle class="ring" r="22"/>' : ''}<circle r="14" fill="${col}"/><text text-anchor="middle" y="5" style="font-size:14px;font-weight:700;fill:#fff">${d.kind}</text><text x="20" y="5">${d.short}</text></g>`; }).join('');
  $('#dests').innerHTML = DESTS.map(d => `<button data-dest="${d.id}" class="${d.id === C.dest ? 'on' : ''}">${d.short}</button>`).join('');
}
function setDest(id, src = '화면') { C.dest = id; C.arrived = false; C.plan = plan(); drawRoute(C.plan); drawPois(); log(src, `목적지 → ${DESTS.find(d => d.id === id).name}`); }
$('#dests').addEventListener('click', e => { const b = e.target.closest('[data-dest]'); if (b && !S.broken) setDest(b.dataset.dest); });
$('#destCard').addEventListener('click', () => { if (S.broken) return; S.view = 'nav'; render(); });
// 교차로에서 예약 방향(직접 누른 ← →)으로 갈아타기
function tryTurn(x, atEnd) {
  const mine = x.a === C.road ? x.sa : x.sb, other = x.a === C.road ? x.b : x.a, so = x.a === C.road ? x.sb : x.sa;
  const vec = (r, s0, s1) => { const a = at(r, s0), b = at(r, s1), l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const hin = vec(C.road, mine - C.dir * 30, mine), opts = [];
  if (mine + C.dir * 20 > 0 && mine + C.dir * 20 < RD[C.road].L) opts.push({ keep: true, v: vec(C.road, mine, mine + C.dir * 50) });
  [1, -1].forEach(dir => { if ((dir > 0 && RD[other].L - so < 12) || (dir < 0 && so < 12)) return; opts.push({ dir, v: vec(other, so, so + dir * 50) }); });
  const sc = o => hin[0] * o.v[1] - hin[1] * o.v[0];
  const cand = opts.filter(o => hin[0] * o.v[0] + hin[1] * o.v[1] > -.6).sort((a, b) => C.turn === 'R' ? sc(b) - sc(a) : sc(a) - sc(b));
  let pick;
  if (!C.turn) pick = opts.filter(o => !o.keep).sort((a, b) => (hin[0] * b.v[0] + hin[1] * b.v[1]) - (hin[0] * a.v[0] + hin[1] * a.v[1]))[0];
  else { pick = cand[0]; if (!pick || pick.keep || (!atEnd && (C.turn === 'R' ? sc(pick) < .05 : sc(pick) > -.05))) return false; }
  if (!pick || pick.keep) return false;
  switchTo(other, so, pick.dir, x.id, C.turn ? (C.turn === 'L' ? '좌회전' : '우회전') : '이어서 진행'); C.turn = null; return true;
}
function switchTo(road, s, dir, xid, how) { C.road = road; C.s = s; C.dir = dir; C.lastX = xid; C.endWarn = false; log('주행', `${how} → ${RD[road].name}`); C.plan = plan(); drawRoute(C.plan); }
let lastT = performance.now(), replanT = 0, cam = null;
function drive(t) {
  const dt = Math.min(.05, (t - lastT) / 1000); lastT = t;
  if (S.gear === 'D') {
    if (C.gas) C.tgt += 14 * dt; if (C.brake) C.tgt -= 30 * dt;
    C.tgt = Math.max(0, Math.min(50, C.tgt));
    C.v = C.v < C.tgt ? Math.min(C.tgt, C.v + 14 * dt) : Math.max(C.tgt, C.v - 30 * dt);
    const s0 = C.s, s1 = C.s + C.dir * C.v * PX * dt, lo = Math.min(s0, s1), hi = Math.max(s0, s1);
    let moved = false;
    // ① 직접 누른 방향 예약이 우선
    if (C.turn) for (const x of XS) { if (x.id === C.lastX || (x.a !== C.road && x.b !== C.road)) continue;
      const sx = x.a === C.road ? x.sa : x.sb, nr = C.v < 1 && Math.abs(sx - C.s) < 14;
      if ((sx >= lo && sx <= hi) || nr) { if (tryTurn(x)) { moved = true; break; } } }
    // ② 경로 안내를 따라 자동으로 갈아타기
    if (!moved && !C.turn && C.plan) { const nt = nextTurn(C.plan);
      if (nt && nt.kind !== 'U' && nt.s >= lo - .5 && nt.s <= hi + .5) { const x = XS.find(y => (y.a === C.road && y.b === nt.road) || (y.b === C.road && y.a === nt.road));
        switchTo(nt.road, nt.sB, nt.dirB, x && x.id, { L: '안내 따라 좌회전', R: '안내 따라 우회전', S: '안내 따라 직진' }[nt.kind]); moved = true; } }
    if (!moved) { C.s = s1;
      if (C.lastX) { const x = XS.find(y => y.id === C.lastX), sx = x && (x.a === C.road ? x.sa : x.b === C.road ? x.sb : null); if (sx == null || Math.abs(sx - C.s) > 16) C.lastX = null; }
      const L = RD[C.road].L;
      if (C.s <= 0 || C.s >= L) { C.s = Math.max(0, Math.min(L, C.s));
        const jx = XS.find(x => x.id !== C.lastX && (x.a === C.road || x.b === C.road) && Math.abs((x.a === C.road ? x.sa : x.sb) - C.s) < 14);
        if (!(jx && tryTurn(jx, true))) {   // 지도 끝: 속도를 줄여 돌아온다(주행이 끊기지 않게)
          C.dir *= -1; C.v = Math.min(C.v, 12); C.lastX = null; toast('지도 끝입니다 · 방향을 돌려 계속 달립니다'); log('주행', `${RD[C.road].name} 끝에서 방향 전환`); C.plan = plan(); drawRoute(C.plan); } } }
    // 목적지 도착
    const dest = DESTS.find(d => d.id === C.dest);
    if (!C.arrived && C.plan && C.plan.steps.length === 1 && C.road === dest.road && Math.abs(dest.s - C.s) < 10) {
      C.arrived = true; C.tgt = 0; log('주행', `${dest.name} 도착`); toast(`${dest.name} 도착 · 기어를 P로 바꾸면 공간 모드를 쓸 수 있습니다`); }
  } else { C.v = 0; C.tgt = 0; }
  if (t - replanT > 400) { replanT = t; if (!C.arrived) { C.plan = plan(); drawRoute(C.plan); } }
  // 화면: 차 위치·방향, 카메라, 속도, 안내
  const [x, y] = at(C.road, C.s), h = head(C.road, C.s, C.dir), ang = Math.atan2(h[1], h[0]) * 180 / Math.PI + 90;
  $('#puck').setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${ang.toFixed(1)})`);
  { const m = $('#map'), asp = (m.clientWidth || 4) / (m.clientHeight || 3), w = S.gear === 'D' ? 640 : 900, hgt = w / asp;
    const tx = Math.max(WORLD.x + w / 2 - 150, Math.min(WORLD.w - w / 2 + 150, x + h[0] * 60)), ty = Math.max(WORLD.y + hgt / 2 - 150, Math.min(WORLD.h - hgt / 2 + 150, y + h[1] * 60));
    cam = cam ? { x: cam.x + (tx - cam.x) * .08, y: cam.y + (ty - cam.y) * .08, w: cam.w + (w - cam.w) * .08 } : { x: tx, y: ty, w };
    const hh = cam.w / asp; $('#msvg').setAttribute('viewBox', `${(cam.x - cam.w / 2).toFixed(1)} ${(cam.y - hh / 2).toFixed(1)} ${cam.w.toFixed(1)} ${hh.toFixed(1)}`); }
  $('#spd').textContent = Math.round(C.v);
  const dest = DESTS.find(d => d.id === C.dest), km = C.plan ? C.plan.len * M_PER_PX / 1000 : null;
  $('#rtName').textContent = dest.name; $('#destTx').textContent = dest.name;
  if (C.arrived) { $('#rtTx').textContent = '도착했습니다 · 다른 목적지를 고르면 계속 주행'; $('#rtKm').textContent = '0km'; $('#rtMin').textContent = ''; $('#destKm').textContent = '도착'; }
  else if (km != null) { const roads = [...new Set(C.plan.steps.map(e => RD[e.road].name))].slice(0, 3).join(' → ');
    $('#rtTx').textContent = roads; $('#rtKm').textContent = km.toFixed(1) + 'km'; $('#rtMin').textContent = Math.max(1, Math.round(km / 25 * 60)) + '분'; $('#destKm').textContent = `${Math.max(1, Math.round(km / 25 * 60))}분 · ${km.toFixed(1)}km`; }
  $('#mstate').textContent = S.gear === 'D' ? `${RD[C.road].name} · ${Math.round(C.v)}km/h${C.v > 0 ? ' · 정차 전용 모드 잠김' : ''}` : `${RD[C.road].name} · 정차 중 · 공간 모드 사용 가능`;
  const nt = !C.arrived && nextTurn(C.plan), m = nt ? Math.round(nt.dist * M_PER_PX / 10) * 10 : 0;
  const tx = C.turn ? `다음 교차로에서 ${C.turn === 'L' ? '좌회전' : '우회전'} (직접 지정)` : nt ? (nt.kind === 'U' ? '경로를 벗어났습니다 · U턴하거나 다음 교차로에서 다시 안내' : `${m}m 앞 ${{ L: '좌회전', R: '우회전', S: '직진' }[nt.kind]} · ${RD[nt.road].name}`) : C.plan && !C.arrived ? `${dest.short}까지 직진` : '';
  $('#sig').classList.toggle('on', S.gear === 'D' && !!tx); $('#sigTx').textContent = tx;
  $$('#drive [data-k]').forEach(b => b.classList.toggle('on', (b.dataset.k === 'gas' && C.gas) || (b.dataset.k === 'brake' && C.brake) || b.dataset.k === C.turn));
  requestAnimationFrame(drive);
}
function setTurn(k) { if (S.gear !== 'D') return; C.turn = C.turn === k ? null : k; if (C.turn) log('주행', `방향지시등 ${k === 'L' ? '왼쪽' : '오른쪽'} (직접 지정)`); }
function uTurn() { if (S.gear !== 'D') return; if (C.v > 8) { toast('속도를 8km/h 아래로 줄인 뒤 U턴하세요'); return; } C.dir *= -1; C.endWarn = false; C.lastX = null; C.arrived = false; log('주행', 'U턴'); C.plan = plan(); drawRoute(C.plan); }
C.plan = plan(); drawRoute(C.plan); drawPois();

''')
# press(): 막다른 길 대신 순환로라 자동 방향 전환은 지도 끝에서 처리. 도착 후 가속하면 그대로 계속 주행
rep("    if (stuck) { C.dir *= -1; C.arrived = false; C.endWarn = false; C.lastX = null; toast('방향을 돌려 다시 출발합니다'); log('주행', '길 끝에서 방향 전환'); }",
    "    if (stuck) { C.dir *= -1; C.endWarn = false; C.lastX = null; toast('방향을 돌려 다시 출발합니다'); log('주행', '길 끝에서 방향 전환'); }\n    if (C.arrived) { C.arrived = false; }")
p.write_text(s)
print('patched')
