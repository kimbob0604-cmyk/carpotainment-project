"""주행 조작을 바로 쓸 수 있게(1회 패치): 조작 버튼 상시 표시, P에서 가속하면 자동으로 D로 바꿔 출발, P에서도 방향 예약 가능."""
import pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'demo' / 'src.html'
s = p.read_text()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


# 조작 버튼을 지도 위에 항상 표시
rep('.driving .drive{display:flex}', '.map .drive{display:flex}')
# P에서 가속 → 자동으로 D로 바꾸고 출발
rep("  if (S.gear !== 'D') { toast('기어를 D로 바꾸면 운전할 수 있습니다'); return; }",
    "  if (S.gear !== 'D') { if (k !== 'gas') { toast('가속(↑)을 누르면 D로 바뀌며 출발합니다'); return; } setGear('D', '가속'); if (S.gear !== 'D') return; }")
# 키보드: P에서도 ↑는 출발, ← →는 방향 예약
rep("  else if (e.key.startsWith('Arrow') && S.gear === 'D') { e.preventDefault();",
    "  else if (e.key.startsWith('Arrow') && (S.gear === 'D' || e.key !== 'ArrowDown')) { e.preventDefault();")
rep("function setTurn(k) { if (S.gear !== 'D') return; C.turn", "function setTurn(k) { C.turn")
# P에서 안내 문구
rep("  $('#sig').classList.toggle('on', S.gear === 'D' && !!tx); $('#sigTx').textContent = tx;",
    "  const hint = S.gear !== 'D' ? (C.arrived ? '가속(↑)을 누르면 다시 출발 · 목적지는 오른쪽 위에서 선택' : '가속(↑)을 누르면 D로 바뀌며 출발합니다') : tx;\n"
    "  $('#sig').classList.toggle('on', !!hint && S.view !== 'mode'); $('#sigTx').textContent = hint;")
p.write_text(s)
print('patched')
