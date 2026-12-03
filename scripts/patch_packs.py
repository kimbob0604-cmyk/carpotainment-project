"""서비스 시연(demo/src.html)에 테마 팩 추가 (1회 실행). 실제 이미지는 build_demo.py가 로컬판에만 넣는다."""
import pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'demo' / 'src.html'
s = p.read_text()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


# CSS
rep('.screen[data-view=climate] .p-climate,.screen[data-view=vehicle] .p-vehicle,.screen[data-view=modes] .p-modes{display:grid}',
    '''.screen[data-view=climate] .p-climate,.screen[data-view=vehicle] .p-vehicle,.screen[data-view=modes] .p-modes,.screen[data-view=packs] .p-packs{display:grid}
/* 테마 팩: 실제 테마 이미지(현대차그룹 보도 사진)를 그대로 쓴다. 공개판에는 이미지가 없다 */
.tile.art{background:#10131a center top/cover no-repeat;background-image:var(--art);min-height:7.6cqw;justify-content:flex-end;overflow:hidden}
.tile.art::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 30%,#0b0d10e6 88%);pointer-events:none}
.tile.art>*{position:relative}.tile.art svg{display:none}.tile.art b{color:#fff}.tile.art small{color:#d7dde4}
.tile.art.on{outline:.25cqw solid var(--ac);outline-offset:-.25cqw}.tile.art.on b,.tile.art.on small{color:#fff}
.p-packs{grid-template-columns:repeat(3,1fr);grid-template-rows:auto 1fr;gap:1.2cqw;align-content:start}
.p-packs .ph{grid-column:1/-1;display:flex;justify-content:space-between;align-items:baseline;font-size:1.1cqw;color:var(--mute)}.p-packs .ph b{font-size:1.5cqw;color:#fff}
.pack{display:flex;flex-direction:column;border-radius:1.2cqw;background:#141920;border:1px solid #ffffff14;overflow:hidden}
.pack.cur{border-color:var(--ac);box-shadow:0 0 0 .15cqw var(--ac)}
.pack .pv{aspect-ratio:1500/560;background:#0b0d10 center/cover no-repeat;display:grid;place-items:center;text-align:center;font-size:.95cqw;color:var(--dim);padding:0 1cqw}
.pack .pb{padding:1cqw 1.2cqw 1.2cqw;display:flex;flex-direction:column;gap:.3cqw;flex:1}
.pack .pb b{font-size:1.3cqw}.pack .pb span{font-size:.95cqw;color:var(--mute)}
.pack .pb .row{margin-top:auto;display:flex;gap:.6cqw;align-items:center;padding-top:.8cqw}
.pack .bar{flex:1;height:.4cqw;border-radius:9cqw;background:#ffffff14;overflow:hidden}.pack .bar i{display:block;height:100%;width:0;background:var(--ac);transition:width 1.1s linear}
.pnote{grid-column:1/-1;font-size:.9cqw;color:var(--dim)}
.boot{position:absolute;inset:0;z-index:12;display:none;place-items:center;background:#000;animation:fin .3s ease both}
.boot.on{display:grid}.boot .bi{height:58%;aspect-ratio:240/290;border-radius:1.2cqw;background:center/cover no-repeat;box-shadow:0 0 6cqw color-mix(in srgb,var(--ac) 45%,transparent);animation:rise .9s cubic-bezier(.2,.8,.2,1) both}
.boot .bn{position:absolute;bottom:12%;left:0;right:0;text-align:center;font:500 1.2cqw Inter,Pretendard,sans-serif;letter-spacing:.4em;color:#dfe5ec}
@keyframes rise{from{opacity:0;transform:translateY(6%) scale(.94)}}
.tbadge{display:none;align-items:center;gap:.5cqw;padding:.35cqw .9cqw;border-radius:99cqw;background:color-mix(in srgb,var(--ac) 22%,#0b0e12);border:1px solid color-mix(in srgb,var(--ac) 55%,transparent);font-size:1cqw}.tbadge.on{display:flex}
.mv-vis{display:flex;align-items:flex-end;gap:1.4cqw}.mv-art{height:15cqw;aspect-ratio:230/288;border-radius:1cqw;background:center/cover no-repeat;display:none;box-shadow:0 1cqw 2cqw #0008}.mv-art.on{display:block}''')

# HTML: 상단 배지, 모드 화면 카드, 테마 팩 패널, 시동 화면
rep('<span class="sp"></span>\n    <span class="st">', '<span class="sp"></span>\n    <span class="tbadge" id="tbadge"></span>\n    <span class="st">')
rep('<div class="mv-car" id="mvCar"></div>', '<div class="mv-vis"><div class="mv-car" id="mvCar"></div><div class="mv-art" id="mvArt"></div></div>')
rep('<div class="panel p-vehicle">', '<div class="panel p-packs" id="ppacks"></div>\n    <div class="panel p-vehicle">')
rep('<div class="toast" id="toast"></div>', '<div class="toast" id="toast"></div>\n  <div class="boot" id="boot"><div class="bi" id="bootImg"></div><div class="bn" id="bootName"></div></div>')

# JS: 데이터·상태
rep("const S = { theme: 'family',", "const PACKS = /*__PACKS__*/null;   // build_demo.py가 채움. 공개판은 이미지 없음\nconst S = { pack: 'base', theme: 'family',")
rep("const hist = []; let pending = null,",
    "const owned = new Set(['base']); let buying = null;\nconst pack = () => PACKS.find(x => x.id === S.pack);\n"
    "const ART_OF = { sleep: 0, cinema: 1, camp: 3, wash: 4, mood: 2 };   // 실제 홈 카드 순서: 폰 프로젝션·시네마·엔터테인먼트·게임·앱 센터·설정\n"
    "const hist = []; let pending = null,")
rep("  $$('#tiles .tile').forEach(b => b.classList.toggle('on', b.dataset.m === S.mode));",
    """  $$('#tiles .tile').forEach(b => b.classList.toggle('on', b.dataset.m === S.mode));
  { const pk = pack(), art = pk && pk.cards; $('#scr').style.setProperty('--ac', pk.color);
    $$('#tiles .tile').forEach(b => { const u = art && art[ART_OF[b.dataset.m]]; b.classList.toggle('art', !!u); b.style.setProperty('--art', u ? `url(${u})` : 'none'); });
    $('#tbadge').classList.toggle('on', S.pack !== 'base'); $('#tbadge').textContent = `테마 · ${pk.name}`;
    const mu = art && S.mode && art[ART_OF[S.mode]]; $('#mvArt').classList.toggle('on', !!mu); $('#mvArt').style.backgroundImage = mu ? `url(${mu})` : 'none'; }
  renderPacks();""")
rep("const TABS = [['home', '홈', '<path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/>'],",
    "const TABS = [['home', '홈', '<path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/>'], ['packs', '테마', "
    "'<circle cx=\"12\" cy=\"12\" r=\"9\"/><circle cx=\"8\" cy=\"10\" r=\"1.3\"/><circle cx=\"12\" cy=\"7.5\" r=\"1.3\"/><circle cx=\"16\" cy=\"10\" r=\"1.3\"/><path d=\"M12 21c-1.5-2 0-4 2-4h2a3 3 0 0 0 3-3\"/>'],")
rep("/* ── 화면 구성 ── */", r'''/* ── 테마 팩: 구매 → 적용(시동 화면) → 모드 타일·모드 화면에 실제 카드 그림 ── */
function renderPacks() {
  const art = PACKS.some(x => x.preview);
  $('#ppacks').innerHTML = `<div class="ph"><b>테마 팩</b><span>공간 모드 타일·시동 화면·강조 색이 함께 바뀝니다 · 적용도 UNDO로 되돌릴 수 있음</span></div>` + PACKS.map(x => {
    const cur = S.pack === x.id, has = owned.has(x.id), busy = buying === x.id;
    const pv = x.preview ? `style="background-image:url(${x.preview})"` : `style="background:linear-gradient(135deg,${x.color}33,#0b0d10)"`;
    const pvTx = x.id === 'base' ? 'CAR:POTAINMENT 기본 화면' : x.preview ? '' : '실제 테마 이미지는 발표장 로컬판에서 표시(저작권)';
    return `<div class="pack ${cur ? 'cur' : ''}"><div class="pv" ${pv}>${pvTx}</div><div class="pb"><b>${x.name}</b><span>${x.by}</span><span>${x.price}</span>
      <div class="row">${cur ? '<span>적용 중</span>' : has ? `<button class="btn" data-apply="${x.id}">적용</button>` : busy ? '<div class="bar"><i id="pbar"></i></div><span>구매 중</span>' : `<button class="btn g" data-buy="${x.id}">구매</button>`}</div></div></div>`; }).join('') +
    `<div class="pnote">${art ? '캐릭터 이미지는 현대자동차그룹 뉴스룸 보도 사진(2026.02.23) 속 실제 테마 화면을 잘라 그대로 쓴 것입니다. © Nintendo / Creatures Inc. / GAME FREAK inc. · 비상업 수업 자료.' : '공개판에는 저작권 때문에 캐릭터 이미지를 넣지 않았습니다. 발표장에서는 로컬 파일(demo/service_local.html)로 실제 테마 화면을 보여 줍니다.'} 가격은 보도 기준이며 구매는 시연용입니다.</div>`;
}
function buyPack(id) {
  if (buying) return; buying = id; render(); requestAnimationFrame(() => { const b = $('#pbar'); if (b) b.style.width = '100%'; });
  setTimeout(() => { owned.add(id); buying = null; log('테마', `${PACKS.find(x => x.id === id).name} 구매(시연)`); render(); }, 1200);
}
function applyPack(id, src = '화면') {
  const x = PACKS.find(y => y.id === id); hist.push(snap());
  $('#scr').style.setProperty('--ac', x.color); $('#bootImg').style.backgroundImage = x.boot ? `url(${x.boot})` : 'none'; $('#bootImg').style.display = x.boot ? '' : 'none';
  $('#bootName').textContent = x.id === 'base' ? 'CAR:POTAINMENT' : x.name; $('#boot').classList.add('on');
  setTimeout(() => { S.pack = id; $('#boot').classList.remove('on'); log(src, `테마 적용 · ${x.name}`); toast(`${x.name} 테마를 적용했습니다`); render(); }, 1700);
}
$('#ppacks').addEventListener('click', e => { if (S.broken) return; const b = e.target.closest('[data-buy],[data-apply]'); if (!b) return; if (b.dataset.buy) buyPack(b.dataset.buy); else applyPack(b.dataset.apply); });

/* ── 화면 구성 ── */''')
p.write_text(s)
print('patched')
