"""src.html에 브랜드별 실제 화면 구성(현대 ccNC · 테슬라 · 지커)을 넣는다. 한 번만 실행."""
import pathlib
p = pathlib.Path(__file__).resolve().parent.parent / "site/src.html"
s = p.read_text()
def R(a, b, cnt=1):
    global s
    assert s.count(a) == cnt, (s.count(a), a[:80]); s = s.replace(a, b)

# ── CSS ──
R("/* ── HMI scene parts ── */", r"""/* ── 브랜드별 실제 화면 구성 ── */
.dash[data-skin=ts] .cid .sb,.dash[data-skin=ts] .clim,.dash[data-skin=zk] .cid .sb,.dash[data-skin=zk] .clim,.dash[data-skin=hy] .cid .sb{display:none}
.dash[data-skin=ts] .stage,.dash[data-skin=zk] .stage{inset:0}
.dash[data-skin=hy] .stage{inset:0 0 13%}
.cluOv{position:absolute;inset:0;z-index:3;opacity:0;pointer-events:none;transition:opacity .7s}
.cluOv.on{opacity:1}
.cluImg img,.real{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cluOff{background:#000;display:grid;place-items:center;text-align:center;color:#6b737c;font-size:clamp(10px,1vw,13px)}
.cluOff b{display:block;color:#aeb7c1;font-weight:500;letter-spacing:.2em;font-size:clamp(10px,1vw,12px);margin-bottom:6px}
.cluZk{background:#000;display:grid;align-items:center}
.cluZk .strip{margin:0 6%;height:46%;border-radius:10px;background:linear-gradient(180deg,#0b1626,#060b13);border:1px solid #16263b;display:grid;grid-template-columns:1fr 1.2fr 1fr;align-items:center;padding:0 5%;color:#dbe6f2;font-family:Inter,sans-serif}
.cluZk .sp{font-size:clamp(26px,3.6vw,52px);font-weight:200;line-height:1}.cluZk small{display:block;color:#7f93a8;font-size:clamp(8px,.8vw,11px)}
.cluZk .tp{display:grid;grid-template-columns:1fr auto 1fr;gap:2px 8px;align-items:center;font-size:clamp(8px,.85vw,11px);color:#9fb3c8;text-align:center}
.pin{position:absolute;z-index:6;display:flex;align-items:center;gap:6px;transform:translate(-11px,-11px);opacity:0;transition:opacity .4s;pointer-events:none}
.pin.on{opacity:1}
.pin i{width:22px;height:22px;border-radius:50%;background:#fff;color:#000;display:grid;place-items:center;font:700 11px Inter,sans-serif;font-style:normal;box-shadow:0 0 0 4px #ffffff40,0 0 18px #fff}
.pin span{background:#000000c8;border:1px solid #ffffff40;color:#fff;font-size:clamp(9px,.9vw,12px);padding:3px 8px;border-radius:6px;white-space:nowrap;backdrop-filter:blur(4px)}
/* 현대 ccNC 홈 */
.hy{position:absolute;inset:0;background:#0d1426;color:#e9eef7;font-family:"Noto Sans KR",Inter,sans-serif}
.hy .top{position:absolute;inset:0 0 auto;height:15%;display:flex;align-items:center;justify-content:space-between;padding:0 3%;font-size:clamp(10px,1.15vw,15px)}
.hy .top .tm{font:300 clamp(14px,1.9vw,26px) Inter,sans-serif}
.hy .cards{position:absolute;inset:16% 2% 4%;display:grid;grid-template-columns:repeat(6,1fr);gap:1.4%}
.hy .c{position:relative;border-radius:10px;background:linear-gradient(180deg,#1a2541,#121a30);border:1px solid #ffffff0f;overflow:hidden;padding:8% 9%;display:flex;flex-direction:column;justify-content:flex-end;font-size:clamp(9px,1vw,13px)}
.hy .c svg.i{position:absolute;left:9%;top:6%;width:22%;height:auto;color:#cfd8ea}
.hy .c .art{position:absolute;inset:16% 0 34%;display:grid;place-items:center}
.hy .c .art svg{height:100%;width:auto}
.hy .c small{color:#8f9bb3;font-size:.8em;margin-top:4px}
/* 테슬라 */
.ts{position:absolute;inset:0;display:grid;grid-template-columns:35% 1fr;grid-template-rows:1fr 10.5%;background:#121314;color:#e8e9eb;font-family:Inter,"Noto Sans KR",sans-serif}
.ts .veh{position:relative;background:#18191b;overflow:hidden}
.ts .veh .hd{position:absolute;left:5%;top:4%;right:5%;display:flex;justify-content:space-between;font-size:clamp(9px,.95vw,13px);color:#9a9ca1}
.ts .veh .hd b{color:#fff;letter-spacing:.1em;font-weight:600}
.ts .veh .car{position:absolute;left:4%;right:4%;top:24%;height:42%}
.ts .veh .lab{position:absolute;font-size:clamp(8px,.8vw,11px);color:#c9cbcf;text-align:center;line-height:1.2}
.ts .veh .belt{position:absolute;left:6%;right:6%;bottom:4%;height:15%;border-radius:8px;background:#222326;display:flex;align-items:center;gap:8px;padding:0 5%;font-size:clamp(8px,.8vw,11px);color:#d0d2d6}
.ts .app{position:relative;padding:2.6% 2.6% 0;display:grid;grid-template-rows:1fr auto;gap:3%}
.ts .panel{background:#222326;border-radius:10px;padding:3% 3.4%;position:relative;overflow:hidden}
.ts .tiles{display:grid;grid-template-columns:repeat(6,1fr);gap:1.4%;padding-bottom:2.4%}
.ts .tile{position:relative;aspect-ratio:1.15;border-radius:8px;overflow:hidden;display:flex;align-items:flex-end;padding:6%;font-size:clamp(8px,.78vw,11px);color:#fff;font-weight:500;transition:transform .3s,box-shadow .3s}
.ts .tile.sel{transform:translateY(-3px);box-shadow:0 0 0 2px #fff}
.ts .dock{grid-column:1/3;display:flex;align-items:center;gap:2.2%;padding:0 2.2%;background:#0b0b0c;color:#d7d9dc;font-size:clamp(10px,1.05vw,14px)}
.ts .dock svg{width:clamp(14px,1.5vw,20px);height:clamp(14px,1.5vw,20px)}
.ts .dock .t{font:300 clamp(14px,1.6vw,22px) Inter,sans-serif;color:#fff}
.ts .dock .ap{width:clamp(18px,1.9vw,26px);height:clamp(18px,1.9vw,26px);border-radius:6px}
.ts .modal{position:absolute;left:12%;right:12%;top:10%;bottom:8%;background:#2b2c2f;border-radius:12px;padding:3% 4%;box-shadow:0 20px 60px #000c;display:grid;grid-template-rows:auto auto 1fr auto;gap:5%;font-size:clamp(9px,.95vw,13px);animation:in .35s both;z-index:5}
.ts .sel2{background:#1b1c1e;border:1px solid #3a3b3f;border-radius:6px;padding:6px 10px;display:flex;justify-content:space-between}
.ts .chips{display:flex;gap:6px;flex-wrap:wrap}.ts .chips span{padding:5px 9px;border-radius:6px;background:#1b1c1e;color:#c9cbcf}.ts .chips span.on{background:#e8e9eb;color:#111}
.ts .btns{display:grid;grid-template-columns:1fr 1fr;gap:3%}.ts .btns span{text-align:center;padding:8px;border-radius:8px;background:#3a3b3f}.ts .btns span.p{background:#3e6ae1;color:#fff}
.ts .full{position:absolute;inset:0 0 10.5% 0;z-index:4;background:#0b0c0d;display:grid;place-items:center;text-align:center;animation:in .4s both}
/* 지커 */
.zk{position:absolute;inset:0;display:grid;grid-template-rows:7% 1fr 12%;background:linear-gradient(180deg,#f3f6fa,#e2e8ef);color:#1e2632;font-family:Inter,"Noto Sans KR",sans-serif}
.zk .st{display:flex;align-items:center;gap:10px;padding:0 3%;font-size:clamp(8px,.8vw,11px);color:#6a7686}
.zk .main{position:relative;display:grid;grid-template-columns:1.25fr 1fr;gap:3%;padding:1% 3% 2%}
.zk .scene3d{position:relative;border-radius:14px;overflow:hidden;background:radial-gradient(90% 70% at 50% 80%,#ffffff,#dfe7f0 60%,#cfd9e4)}
.zk .scene3d svg{position:absolute;inset:auto 0 6%;width:100%;height:70%}
.zk .mc{display:grid;gap:3.2%;align-content:start}
.zk .m{display:flex;align-items:center;gap:10px;padding:5% 6%;border-radius:12px;background:#fff;box-shadow:0 2px 8px #1e263212;font-size:clamp(10px,1.05vw,14px);transition:all .35s}
.zk .m svg{width:clamp(16px,1.6vw,22px);height:clamp(16px,1.6vw,22px);color:#5a6779}
.zk .m small{display:block;color:#7c8796;font-size:.8em}
.zk .m.on{background:#1e2632;color:#fff;box-shadow:0 8px 22px #1e263233}.zk .m.on svg,.zk .m.on small{color:#c7d2e0}
.zk .dk{display:flex;align-items:center;justify-content:space-between;padding:0 3%;background:#fbfcfd;border-top:1px solid #dde3ea;color:#4c5868;font-size:clamp(10px,1vw,13px)}
.zk .dk svg{width:clamp(14px,1.4vw,19px);height:clamp(14px,1.4vw,19px)}
.zk .dk b{font:400 clamp(13px,1.4vw,19px) Inter,sans-serif;color:#1e2632}
.zk .pill{position:absolute;left:4%;top:5%;background:#ffffffd0;border-radius:999px;padding:4px 10px;font-size:clamp(8px,.85vw,11px);color:#3a4656}
/* ── HMI scene parts ── */""")

# ── 계기판 위 오버레이 3종 + 주석 핀 ──
R('''        <svg class="g" id="cluster" viewBox="0 0 720 378" aria-hidden="true"></svg>
      </section>''', '''        <svg class="g" id="cluster" viewBox="0 0 720 378" aria-hidden="true"></svg>
        <div class="cluOv cluImg" id="cluImg"></div>
        <div class="cluOv cluOff" id="cluOff"><div><b>NO INSTRUMENT CLUSTER</b>별도 계기판 없음 · 속도·기어는 중앙 화면 왼쪽에 표시<br><span style="color:#8b939c">답사 불만: 중앙 화면으로 시선 이동</span></div></div>
        <div class="cluOv cluZk" id="cluZk"><div class="strip"><div><div class="sp" id="zkSp">0</div><small>km/h · <b style="color:#fff">P</b> R N D</small></div>
          <div class="tp"><span>37.6 psi<br>19°C</span><svg viewBox="0 0 40 70" width="26" height="46"><rect x="8" y="4" width="24" height="62" rx="10" fill="none" stroke="#5f7a96"/><rect x="11" y="18" width="18" height="16" rx="4" fill="#1d2f45"/></svg><span>38.0 psi<br>21°C</span><span>37.9 psi</span><span></span><span>38.1 psi</span></div>
          <div style="text-align:right"><div class="sp" style="font-size:clamp(18px,2.2vw,32px)">78<span style="font-size:.5em">%</span></div><small>412 km</small></div></div></div>
        <div class="pin" id="pin1" style="left:14%;top:30%"><i>1</i><span>바늘·눈금이 테마 색으로</span></div>
        <div class="pin" id="pin2" style="left:45%;top:66%"><i>2</i><span>차량 아이콘도 캐릭터 테마</span></div>
      </section>''')
R('''        <div class="note" id="note"></div>''', '''        <div class="note" id="note"></div>
        <div class="pin" id="pin3" style="left:6%;top:30%"><i>3</i><span>홈 카드 6종이 캐릭터 일러스트로</span></div>''')

# ── 테마 모드: 현대 ccNC 실제 구성 ──
a = s.index("{ id:'theme', name:'캐릭터 테마'"); b = s.index("{ id:'pet', name:'펫 모드'")
s = s[:a] + r"""{ id:'theme', name:'캐릭터 테마', color:'#FFD43B', parked:false, skin:'hy', icon:I('<path d="M12 3l2.4 5.3 5.6.6-4.2 3.8 1.2 5.6L12 15.6 7 18.3l1.2-5.6L4 8.9l5.6-.6z"/>'),
  credit:['현대차 × 포켓몬코리아 디스플레이 테마','2026.02 출시 · ccNC 듀얼 12.3″ · 계기판·홈 카드·시동 애니메이션 교체 · 블루링크 스토어 유료(보도 기준 2만9,900원)','https://www.hyundaimotorgroup.com/ko/news/CONT0000000000203675'],
  bp:{ parts:['cl','cd','tc'] }, ecn:[['A1','계기판','바늘·눈금·배경·차량 아이콘 테마'],['A2','홈 화면','카드 6종 캐릭터 일러스트'],['A2','시동 애니메이션','캐릭터 등장'],['T1','구매·설치','블루링크 스토어 → OTA']],
  scene:()=>hyHome(null),
  steps:[[400,()=>note('ccNC 홈 · 기본 테마')],
         [1200,()=>store(0)],[1900,()=>buy()],
         [3100,()=>bootAll(THEMES[0],()=>themed(THEMES[0]))],
         [5600,()=>{pins(true);note('실차 적용 화면 · 계기판과 홈 화면이 한 번에');}],
         [8200,()=>{pins(false);bootAll(THEMES[1],()=>themed(THEMES[1]));}],
         [10600,()=>{pins(true);note('메타몽 월드 · 색·배경·아이콘 교체');}]] },

""" + s[b:]

# ── 펫 모드: 테슬라 실제 구성 ──
a = s.index("{ id:'pet', name:'펫 모드'"); b = s.index("{ id:'show', name:'라이트 쇼'")
s = s[:a] + r"""{ id:'pet', name:'펫 모드', color:'#66D9E8', parked:true, skin:'ts', clu:'cluOff', icon:I('<circle cx="8" cy="6" r="1.8"/><circle cx="16" cy="6" r="1.8"/><circle cx="4.5" cy="11" r="1.8"/><circle cx="19.5" cy="11" r="1.8"/><path d="M8 17c0-2.8 1.8-5 4-5s4 2.2 4 5c0 2-1.8 3-4 3s-4-1-4-3z"/>'),
  credit:['Tesla 펫(도그) 모드 · 캠프 모드','주차 중 실내 온도 유지 · 캠프 모드는 USB·저전압 전원 유지, 감시 모드·경보 꺼짐 · 화면 구성은 모델Y 시승 영상 참고','https://www.tesla.com/ownersmanual/modely/en_us/GUID-4F3599A1-20D9-4A49-B4A0-5261F957C096.html'],
  bp:{ parts:['ac','cd','bt'] }, ecn:[['V1','공조','설정 온도 유지'],['A2','중앙 디스플레이','차 밖에서 보이는 큰 안내 화면'],['E1','배터리','정차 중 공조 전력 공급'],['—','캠프 모드','USB·12V 전원 유지, 감시 모드 꺼짐']],
  scene:()=>tsUI(`<div class="panel"><div class="h6" style="color:#9a9ca1">공조</div>
      <div style="display:grid;grid-template-columns:1fr auto;align-items:center;margin-top:3%"><div class="num" style="font-size:clamp(34px,5vw,72px)" id="tIn">27°</div>
        <div style="text-align:right;color:#9a9ca1;font-size:.85em">실내 온도<br>외부 31°C</div></div>
      <div class="seg" style="margin-top:6%;background:#1b1c1e"><span class="on" id="k0">유지 끔</span><span id="k1">유지</span><span id="k2">펫</span><span id="k3">캠프</span></div>
      <div class="rows" style="margin-top:4%" id="campR"></div></div>
    <div class="tiles" style="grid-template-columns:repeat(4,1fr)">${['선루프','시트 열선','성에 제거','통풍'].map((t,i)=>`<div class="tile" style="background:#2a2b2e;aspect-ratio:2.2">${t}</div>`).join('')}</div>`),
  steps:[[700,()=>{q('#k0').classList.remove('on');q('#k2').classList.add('on');note('공조 → 펫 모드');}],
         [1500,()=>{q('.ts').insertAdjacentHTML('beforeend',`<div class="full" id="petF"><div><div class="h6" style="color:#8ce9f5">PET MODE</div><div class="num" id="tmp" style="margin:6px 0">27°</div><div style="font-size:clamp(12px,1.5vw,19px)">주인이 곧 돌아옵니다. 에어컨이 켜져 있어요.</div><div style="margin-top:8px;color:#7b8590;font-size:.8em">배터리 78% · 실내 온도 유지 중</div></div></div>`);
           let t=27;const iv=setInterval(()=>{const e=q('#tmp');if(!e){clearInterval(iv);return;}e.textContent=--t+'°';if(t<=20)clearInterval(iv)},170);}],
         [3500,()=>note('차 밖에서도 보이는 큰 안내 화면')],
         [4700,()=>{q('#petF')?.remove();q('#k2').classList.remove('on');q('#k3').classList.add('on');txt('#tIn','21°');
           q('#campR').innerHTML=[['USB · 12V 전원','유지'],['실내 조명','무드'],['감시 모드 · 경보','캠프 모드 중 꺼짐']].map(([a,b])=>`<div class="row" style="border-color:#ffffff10"><span>${a}</span><span class="v">${b}</span></div>`).join('');
           setBP({parts:['ac','bt','am','sp']});note('캠프 모드: 전원·온도 유지, 감시 모드 꺼짐');}]] },

""" + s[b:]

# ── 라이트 쇼: 테슬라 토이박스 실제 구성 ──
a = s.index("{ id:'show', name:'라이트 쇼'"); b = s.index("{ id:'cinema', name:'영화관'")
s = s[:a] + r"""{ id:'show', name:'라이트 쇼', color:'#FF6B6B', parked:true, skin:'ts', clu:'cluOff', icon:I('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>'),
  credit:['Tesla 토이박스 · 라이트 쇼 · Grok','토이박스(컬러라이저·붐박스·라이트 쇼) → 쇼·볼륨·예약 시간 선택 후 확인 · 화면 구성은 모델Y 토이박스 시승 영상 참고 · Grok은 2025.07 미국부터','https://www.tesla.com/ownersmanual/models/en_us/GUID-F6E2CD5E-F226-4167-AC48-BD021D1FFDAB.html'],
  bp:{ parts:['hl','mr','sp','gl'] }, ecn:[['L1','헤드램프·주간등','음악 박자에 맞춰 점멸'],['M1','사이드미러','접힘·펼침 동작'],['S1','스피커','외부 재생'],['—','컬러라이저','화면 속 차량 색 변경']],
  scene:()=>tsUI(`<div class="panel" id="tbP"><div class="h6" style="color:#9a9ca1">토이박스</div><div class="ttl" style="margin-top:3%" id="tbT">정차 중에 즐기는 기능</div>
      <div style="color:#9a9ca1;font-size:.82em;margin-top:2%;max-width:80%" id="tbD">타일을 눌러 실행합니다. 주행 중에는 일부 기능이 잠깁니다.</div></div>
    <div class="tiles">${[['레인보우 로드','#7048e8,#e64980'],['배기가스 테스트','#f783ac,#ffd8a8'],['컬러라이저','#0ca678,#3bc9db'],['붐박스','#495057,#adb5bd'],['라이트 쇼','#1c7ed6,#e03131'],['스케치패드','#f59f00,#ffe066']].map(([t,g],i)=>`<div class="tile" id="tl${i}" style="background:linear-gradient(140deg,${g})">${t}</div>`).join('')}</div>`),
  steps:[[500,()=>{q('#tl2').classList.add('sel');txt('#tbT','컬러라이저');txt('#tbD','화면 속 차량 색을 바꿉니다.');}],
         [1000,()=>{q('#tsCar').style.color='#3bc9db';note('컬러라이저: 차량 색 변경');}],
         [2200,()=>{q('#tl2').classList.remove('sel');q('#tl4').classList.add('sel');
           q('.ts').insertAdjacentHTML('beforeend',`<div class="modal" id="lsM"><div style="text-align:center;font-weight:600">라이트 쇼</div>
             <div style="color:#b5b7bb">쇼를 시작하려면 확인을 누른 뒤 차에서 내려 문을 닫아 주세요. 공공도로 근처에서는 사용하지 마세요.</div>
             <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:5%;align-content:start"><div><div class="h6" style="margin-bottom:4px">라이트 쇼</div><div class="sel2"><span>Holiday Show</span><span>⌄</span></div>
               <div class="h6" style="margin:10px 0 4px">예약 시간</div><div class="chips">${['지금','11:38','11:39','11:40','11:41'].map((t,i)=>`<span class="${i?'':'on'}">${t}</span>`).join('')}</div></div>
               <div><div class="h6" style="margin-bottom:6px">볼륨</div><div class="bar" style="height:4px"><i style="width:70%;background:#fff"></i></div></div></div>
             <div class="btns"><span>취소</span><span class="p" id="lsOk">확인</span></div></div>`);}],
         [3600,()=>{q('#lsOk').style.filter='brightness(1.3)';}],
         [3900,()=>{q('#lsM')?.remove();q('.ts').insertAdjacentHTML('beforeend',`<div class="full" style="background:#050506"><div><div class="h6">LIGHT SHOW</div><div style="font:200 clamp(24px,3.4vw,46px) Inter;margin-top:6px" id="lsT">0:00</div><div style="color:#7b8590;font-size:.8em">Holiday Show · 차량 외부에서 재생 중</div></div></div>`);
           setBP({parts:['hl','mr','sp','gl'],beam:true});const t0=performance.now();const iv=setInterval(()=>{const e=q('#lsT');if(!e){clearInterval(iv);return;}const k=Math.floor((performance.now()-t0)/230)%4;const b=document.getElementById('beam');if(b)b.setAttribute('opacity',k%2?.32:.04);e.textContent='0:'+String(Math.floor((performance.now()-t0)/1000)).padStart(2,'0');},115);note('라이트 쇼 · 헤드램프·미러·스피커 연동');}],
         [6300,()=>note('AI 비서 Grok: 대화에서 차량 기능 명령까지')]] },

""" + s[b:]

# ── 휴식 모드: 지커 실제 구성 ──
a = s.index("{ id:'rest', name:'휴식 모드'"); b = s.index("];\nconst REST = [")
s = s[:a] + r"""{ id:'rest', name:'휴식 모드', color:'#B197FC', parked:true, skin:'zk', clu:'cluZk', icon:I('<path d="M20 13.5A8 8 0 1 1 10.5 4a6.5 6.5 0 0 0 9.5 9.5z"/>'),
  credit:['지커(ZEEKR) 7X · 캠핑·웰니스·세차 모드','밝은 테마 중앙 화면 · 하단 공조 독 · 2열 다리 받침 휴식 · 11/22 매장 답사 + 지커 7X 시승 영상 참고 · 답사 불만: 메뉴가 깊고 경로가 많음','https://www.zeekrlife.com/en-nz/posts/inner-beauty-how-the-zeekr-009-is-redefining-luxury-travel-in-the-electric-age'],
  bp:{ parts:['fs','ac','am'], fRec:14 }, ecn:[['B1','1열 시트','14° → 38° 리클라이닝'],['B2','2열 시트','라운지: 34° · 다리 받침'],['D1','매직글라스','불투명 70%'],['E2','앰비언트','2,700K 10%'],['M1','세차','미러 접힘 · 창문 닫힘']],
  scene:()=>`<div class="zk"><div class="st"><span>휴식</span><span style="flex:1"></span><span>5G</span><span>78%</span><span id="zkT">12:00</span></div>
    <div class="main"><div class="scene3d"><span class="pill" id="zkPill">대기</span>
      <svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMax meet"><ellipse cx="200" cy="182" rx="150" ry="12" fill="#1e2632" opacity=".12"/>
        <path d="M60 160 Q58 132 82 124 L132 112 Q170 76 214 72 L286 72 Q318 76 336 106 L352 118 Q364 126 362 160 Z" fill="#c7d2de"/><path d="M146 112 Q176 84 212 80 L278 80 Q306 84 320 110 Z" fill="#8fa1b5" opacity=".7"/>
        <circle cx="122" cy="162" r="22" fill="#2b3440"/><circle cx="122" cy="162" r="11" fill="#9aa8b8"/><circle cx="304" cy="162" r="22" fill="#2b3440"/><circle cx="304" cy="162" r="11" fill="#9aa8b8"/>
        <path id="zkLight" d="M76 132 L104 130" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg></div>
      <div class="mc">${[['캠핑','공조 · 실내등 유지','<path d="M3 20l9-15 9 15z"/><path d="M12 5v15"/>'],['웰니스','조명 낮춤 · 마사지','<path d="M12 21c-4-3-7-6-7-10a7 7 0 0 1 14 0c0 4-3 7-7 10z"/>'],['세차','창문 · 미러 · 와이퍼','<path d="M12 3c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z"/>'],['라운지','2열 눕힘 · 다리 받침','<path d="M4 18h16M6 18V9h5l3 5h4l2 4"/>']].map(([t,s,ic],i)=>`<div class="m" id="r${i}">${I(ic)}<div>${t}<small>${s}</small></div></div>`).join('')}</div></div>
    <div class="dk">${I('<rect x="3" y="9" width="18" height="8" rx="3"/><path d="M6 9l2-4h8l2 4"/>')}${I('<path d="M7 3c0 3 2 3 2 6s-2 3-2 6M12 3c0 3 2 3 2 6s-2 3-2 6"/>')}${I('<path d="M4 10h16M6 14h12M9 18h6"/>')}<span>‹ <b>21.5</b> ›</span>${I('<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 2-6 4-6M14 12c4 0 6 2 6 4M12 14c0 4-2 6-4 6M10 12c-4 0-6-2-6-4"/>')}<span>LOW</span>${I('<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>')}${I('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>')}${I('<path d="M4 9h4l5-4v14l-5-4H4z"/>')}</div></div>`,
  steps:[[300,()=>{txt('#zkT',new Date().toTimeString().slice(0,5));rest(0);}],[1900,()=>rest(1)],[3500,()=>rest(2)],[5100,()=>rest(3)],[6400,()=>note('답사 불만 “메뉴가 깊다” → 1탭으로')]] },
""" + s[b:]

R("""function rest(i) { for (let k = 0; k < 4; k++) q('#r' + k)?.classList.toggle('on', k === i);
  const el = q('#rl'); if (el) el.innerHTML = REST[i].map(([a, b]) => `<div class="row"><span>${a}</span><span class="v">${b}</span></div>`).join('');""",
"""function rest(i) { for (let k = 0; k < 4; k++) q('#r' + k)?.classList.toggle('on', k === i);
  txt('#zkPill', REST[i].map(r => r[1]).slice(0, 2).join(' · '));""")

# ── 헬퍼: 테슬라 화면 · 현대 홈 · 스토어 · 테마 적용 · 핀 ──
R("/* ── 테마 · 시동 · 내비 ── */", r"""/* ── 테슬라 화면 틀: 왼쪽 차량 패널 · 오른쪽 앱 · 하단 독 (모델Y 시승 영상 구성) ── */
const TCAR = `<svg viewBox="0 0 400 170" style="width:100%;height:100%"><defs><linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity="1"/><stop offset="1" stop-color="currentColor" stop-opacity=".55"/></linearGradient></defs>
  <ellipse cx="200" cy="156" rx="170" ry="10" fill="#000" opacity=".5"/><path d="M28 132 Q24 110 44 102 L104 88 Q150 50 214 46 L282 48 Q330 56 356 92 L374 104 Q384 112 382 132 Q380 142 368 142 L44 142 Q30 142 28 132 Z" fill="url(#tb)"/>
  <path d="M120 88 Q160 58 212 54 L280 56 Q318 62 338 92 Z" fill="#0d0e10" opacity=".85"/><path d="M40 112 L84 106" stroke="#fff" stroke-width="3" stroke-linecap="round" id="tsHL"/>
  <circle cx="100" cy="140" r="24" fill="#0d0e10"/><circle cx="100" cy="140" r="13" fill="#6b6e73"/><circle cx="310" cy="140" r="24" fill="#0d0e10"/><circle cx="310" cy="140" r="13" fill="#6b6e73"/></svg>`;
function tsUI(app) {
  return `<div class="ts"><div class="veh"><div class="hd"><span><b>P</b> R N D</span><span>364 km</span></div>
      <div class="lab" style="left:8%;top:16%">열기<br>프렁크</div><div class="lab" style="right:8%;top:16%">열기<br>트렁크</div>
      <div class="car" id="tsCar" style="color:#d63031">${TCAR}</div>
      <div class="belt"><span style="width:8px;height:8px;border-radius:50%;background:#e03131"></span>안전벨트를 매세요</div></div>
    <div class="app">${app}</div>
    <div class="dock">${I('<rect x="3" y="9" width="18" height="8" rx="3"/><path d="M6 9l2-4h8l2 4"/>')}<span style="flex:.4"></span><span>‹</span><span class="t">22.0</span><span>›</span>
      ${I('<path d="M7 3c0 3 2 3 2 6s-2 3-2 6M12 3c0 3 2 3 2 6s-2 3-2 6M17 3c0 3 2 3 2 6s-2 3-2 6"/>')}<span style="flex:1"></span>
      ${['#2f9e44','#e8590c','#7048e8','#1c7ed6','#495057'].map(c => `<span class="ap" style="background:${c}"></span>`).join('')}<span style="flex:1"></span>${I('<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/>')}</div></div>`;
}
/* ── 현대 ccNC 홈: 카드 6종 (폰 프로젝션 · 시네마 · 엔터테인먼트 · 게임 · 애플리케이션 센터 · 설정) ── */
const HYC = [['폰 프로젝션','<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'],['시네마','<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M8 6l2 4M14 6l2 4"/>'],['엔터테인먼트','<circle cx="8" cy="12" r="3"/><circle cx="16" cy="12" r="3"/><path d="M2 12h3M19 12h3"/>'],['게임','<rect x="3" y="8" width="18" height="10" rx="4"/><path d="M8 11v4M6 13h4M15 12h.01M17 14h.01"/>'],['애플리케이션 센터','<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>'],['설정','<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/>']];
function hyHome(t) {
  const d = new Date(), date = `${d.getMonth() + 1}월 ${d.getDate()}일 (${'일월화수목금토'[d.getDay()]})`, tm = d.toTimeString().slice(0, 5);
  if (t && t.img) return `<div class="hy" id="hy"><img class="real" src="${t.img.cd}" alt="${t.name} 테마 홈 화면 (현대차 보도 사진에서 원근 보정)"></div>`;
  return `<div class="hy" id="hy" style="${t ? `background:radial-gradient(80% 90% at 50% 100%,${t.color}40,#0d1426 70%)` : ''}"><div class="top"><span>☰ 프로필 1</span><span>${date}</span><span class="tm">${tm}</span></div>
    <div class="cards">${HYC.map(([n, ic], i) => `<div class="c" style="${t ? `background:linear-gradient(180deg,${t.color}55,#121a30 62%)` : ''}">${I(ic).replace('<svg', '<svg class="i"')}${t ? `<div class="art">${CHAR[t.k]}</div>` : ''}<span>${n}</span>${i === 5 ? '<small>업데이트 확인</small>' : ''}</div>`).join('')}</div></div>`;
}
function store(i) {
  const sc = st(); if (!sc) return;
  sc.insertAdjacentHTML('beforeend', `<div class="ui" id="store" style="background:#0d1426f2;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:3%;animation:in .35s both">
    <div><div class="h6">테마 스토어</div><div class="rows" style="margin-top:6px">${THEMES.map((t, k) => `<div class="row ${k === i ? 'sel' : ''}" style="border-radius:8px;padding-inline:8px"><span style="display:flex;align-items:center;gap:10px"><span style="width:48px;height:30px;border-radius:5px;overflow:hidden;background:${t.color}44;display:grid;place-items:center">${t.img ? `<img src="${t.img.boot}" style="height:100%">` : CHAR[t.k].replace('<svg', '<svg style="height:26px;width:auto"')}</span><span>${t.name}<small>${t.by}</small></span></span><span class="v">${t.price}</span></div>`).join('')}</div></div>
    <div class="pane" style="padding:3%;display:grid;grid-template-rows:1fr auto auto;gap:5%"><div style="border-radius:8px;overflow:hidden;position:relative;background:${THEMES[i].color}33">${THEMES[i].img ? `<img class="real" src="${THEMES[i].img.cd}">` : `<div style="position:absolute;inset:0;display:grid;place-items:center"><span style="height:78%">${CHAR[THEMES[i].k].replace('<svg', '<svg style="height:100%;width:auto"')}</span></div>`}</div>
      <div><div class="ttl">${THEMES[i].name}</div><div style="color:#7b8590;font-size:.85em">${THEMES[i].by} · 계기판 · 홈 · 시동 애니메이션</div></div>
      <div style="display:flex;align-items:center;gap:12px"><span class="btnp ac" id="tBtn">구매 및 적용</span><div class="bar" style="flex:1"><i id="tBar"></i></div><span id="tPct" style="color:#7b8590;font-size:.8em;width:44px">${THEMES[i].price}</span></div></div></div>`);
}
function buy() { const b = q('#tBtn'); if (!b) return; b.textContent = '다운로드 중'; q('#tBar').style.width = '100%'; let p = 0;
  const iv = setInterval(() => { const e = q('#tPct'); if (!e) { clearInterval(iv); return; } p = Math.min(100, p + 8); e.textContent = p + '%'; if (p >= 100) clearInterval(iv); }, 60); }
function themed(t) { const sc = st(); if (!sc) return; sc.innerHTML = hyHome(t); }
function pins(v) { ['pin1', 'pin2', 'pin3'].forEach(id => $('#' + id).classList.toggle('on', v && !!(THEMES[0].img))); }
function cluMode(k) { ['cluImg', 'cluOff', 'cluZk'].forEach(id => $('#' + id).classList.toggle('on', id === k)); }
/* ── 테마 · 시동 · 내비 ── */""")

R("""function applyTheme(t) { themeAc = t ? t.color : null;
  $('#wall').classList.toggle('on', !!t); $('#wallChr').innerHTML = t ? CHAR[t.k] : ''; $('#lane').style.opacity = t ? 0 : 1; paint(); }""",
"""function applyTheme(t) { themeAc = t ? t.color : null;
  if (t && t.img) { $('#cluImg').innerHTML = `<img src="${t.img.cl}" alt="${t.name} 테마 계기판 (현대차 보도 사진에서 원근 보정)">`; cluMode('cluImg'); $('#wall').classList.remove('on'); }
  else { if ($('#cluImg').classList.contains('on')) cluMode(null); $('#wall').classList.toggle('on', !!t); $('#wallChr').innerHTML = t ? CHAR[t.k] : ''; }
  $('#lane').style.opacity = t ? 0 : 1; paint(); }""")

R("""function bootAll(t) {
  const d = $('#dash'); d.querySelector('.bootAll')?.remove();
  d.insertAdjacentHTML('beforeend', `<div class="bootAll" style="--ac:${t.color}"><div class="sweep"></div><div class="hz"></div><div class="who">${CHAR[t.k]}</div><div class="nm">${t.name.toUpperCase()}</div></div>`);
  setTimeout(() => { applyTheme(t); const b = d.querySelector('.bootAll'); if (b) { b.classList.add('out'); setTimeout(() => b.remove(), 600); } }, 1700);
}""", """function bootAll(t, after) {
  const d = $('#dash'); d.querySelector('.bootAll')?.remove();
  const art = t.img ? `<img src="${t.img.boot}" style="height:100%;width:auto;border-radius:12px;mask:radial-gradient(70% 70%,#000 60%,transparent)">` : CHAR[t.k];
  d.insertAdjacentHTML('beforeend', `<div class="bootAll" style="--ac:${t.color}"><div class="sweep"></div><div class="hz"></div><div class="who">${art}</div><div class="nm">${t.name.toUpperCase()}</div></div>`);
  const tk = setTimeout(() => { applyTheme(t); after && after(); const b = d.querySelector('.bootAll'); if (b) { b.classList.add('out'); setTimeout(() => b.remove(), 600); } }, 1700); timers.push(tk);
}""")

# ── 모드 전환 시 화면 구성(skin) · 계기판 오버레이 ──
R("""  if (m.id !== 'theme') applyTheme(null);
  paint();""", """  if (m.id !== 'theme') applyTheme(null);
  $('#dash').dataset.skin = m.skin || 'gen'; cluMode(m.clu || null); pins(false); $('#dash').querySelector('.bootAll')?.remove();
  paint();""")
R("""  stop(); cur = -1; applyTheme(null); setBP({}); ecnList(null); lockCheck();""",
  """  stop(); cur = -1; applyTheme(null); $('#dash').dataset.skin = 'gen'; cluMode(null); pins(false); setBP({}); ecnList(null); lockCheck();""")
# ecnShow 는 rest() 안에서 쓰이므로 유지. 속도 연동: 지커 띠 계기판 숫자
R("""function setGear(g) { gear = g; gearUI(g); setSpeed(g === 'D' ? 42 : 0);""", """function setGear(g) { gear = g; gearUI(g); setSpeed(g === 'D' ? 42 : 0); $('#zkSp').textContent = g === 'D' ? 42 : 0;""")
p.write_text(s)
print("patched")
