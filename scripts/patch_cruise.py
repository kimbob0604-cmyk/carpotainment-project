"""주행 조작 개선(1회 실행): 가속·브레이크를 한 번 눌러도 목표 속도가 바뀌는 크루즈 방식, 길 끝·주차장에서 가속하면 자동으로 돌아 나감."""
import pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'demo' / 'src.html'
s = p.read_text()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


rep("const C = { road: 'inchon', s: 0, dir: 1, v: 0, gas: false, brake: false,",
    "const C = { road: 'inchon', s: 0, dir: 1, v: 0, tgt: 0, gas: false, brake: false,")
# 물리: 목표 속도(tgt)를 따라가고, 누르고 있으면 목표가 계속 오르내림
rep("""    if (C.gas) C.v += 14 * dt; else C.v -= 3 * dt;
    if (C.brake) C.v -= 30 * dt;
    C.v = Math.max(0, Math.min(60, C.v));""",
    """    if (C.gas) C.tgt += 14 * dt; if (C.brake) C.tgt -= 30 * dt;
    C.tgt = Math.max(0, Math.min(50, C.tgt));
    C.v = C.v < C.tgt ? Math.min(C.tgt, C.v + 14 * dt) : Math.max(C.tgt, C.v - 30 * dt);""")
rep("""        C.v = 0;
        if (RD[C.road].dest && C.dir > 0) {""", """        C.v = 0; C.tgt = 0;
        if (RD[C.road].dest && C.dir > 0) {""")
rep("toast('길 끝입니다 · 방향(← →)을 정하거나 U턴하세요');", "toast('길 끝입니다 · 가속을 누르면 돌아 나갑니다');")
rep("} else C.v = 0;\n  // 지도 위 차 위치·방향", "} else { C.v = 0; C.tgt = 0; }\n  // 지도 위 차 위치·방향")
# 누를 때: 한 번 누르면 목표 속도 ±, 길 끝을 향해 서 있으면 자동으로 방향 전환
rep("""['gas', 'brake'].forEach(k => { const b = $(`#drive [data-k="${k}"]`); const on = v => e => { e.preventDefault(); C[k] = v && S.gear === 'D'; };
  b.addEventListener('pointerdown', on(true)); ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, on(false))); });""",
    """function press(k) {
  if (S.gear !== 'D') { toast('기어를 D로 바꾸면 운전할 수 있습니다'); return; }
  if (k === 'gas') { const L = RD[C.road].L, stuck = C.v < 1 && ((C.dir > 0 && C.s >= L - 1) || (C.dir < 0 && C.s <= 1));
    if (stuck) { C.dir *= -1; C.arrived = false; C.endWarn = false; C.lastX = null; toast('방향을 돌려 다시 출발합니다'); log('주행', '길 끝에서 방향 전환'); }
    C.tgt = Math.min(50, Math.max(C.tgt, C.v) + 10); }
  else C.tgt = Math.max(0, Math.min(C.tgt, C.v) - 15);
  C[k] = true;
}
['gas', 'brake'].forEach(k => { const b = $(`#drive [data-k="${k}"]`);
  b.addEventListener('pointerdown', e => { e.preventDefault(); press(k); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => b.addEventListener(ev, () => { C[k] = false; })); });""")
rep("if (e.key === 'ArrowUp') C.gas = true; else if (e.key === 'ArrowDown') C.brake = true; else",
    "if (e.key === 'ArrowUp') { if (!e.repeat) press('gas'); } else if (e.key === 'ArrowDown') { if (!e.repeat) press('brake'); } else")
rep('<button data-k="brake" class="pd brk">브레이크<small>↓</small></button>', '<button data-k="brake" class="pd brk">브레이크<small>누르면 −15 · ↓</small></button>')
rep('<button data-k="gas" class="pd gas">가속<small>↑</small></button>', '<button data-k="gas" class="pd gas">가속<small>누르면 +10 · ↑</small></button>')
rep("toast('가속(↑) · 브레이크(↓) · 방향(← →)으로 운전해 보세요')", "toast('가속을 누를 때마다 10km/h씩 빨라집니다 · 방향(← →)은 미리 예약')")
p.write_text(s)
print('patched')
