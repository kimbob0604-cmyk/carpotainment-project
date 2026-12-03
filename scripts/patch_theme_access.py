"""테마 팩을 찾기 쉽게(상단 '테마' 버튼 상시 표시, 주소 #pika로 바로 적용) 하는 1회 패치."""
import pathlib
p = pathlib.Path(__file__).resolve().parent.parent / 'demo' / 'src.html'
s = p.read_text()


def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (s.count(a), a[:80])
    s = s.replace(a, b)


rep('<span class="tbadge" id="tbadge"></span>', '<button class="tbadge" id="tbadge" aria-label="테마 팩 열기"></button>')
rep('.tbadge{display:none;', '.tbadge{display:flex;cursor:pointer;color:#eef1f4;')
rep(".tbadge.on{display:flex}", ".tbadge:hover{filter:brightness(1.25)}")
rep("$('#tbadge').classList.toggle('on', S.pack !== 'base'); $('#tbadge').textContent = `테마 · ${pk.name}`;",
    "$('#tbadge').textContent = `테마 · ${pk.name} ›`;")
rep("$('#ppacks').addEventListener('click',",
    "$('#tbadge').addEventListener('click', () => { if (S.broken) return; S.view = 'packs'; render(); });\n$('#ppacks').addEventListener('click',")
# 주소 뒤 #family-cinema, #pika, #family-cinema-pika 처럼 조합해 시작 상태 지정
rep("{ const [t, m] = location.hash.slice(1).split('-'); if (CFG.themes.some(x => x.id === t)) { S.theme = t; S.zone = theme().zone; } render(); if (m && mode(m)) applyMode(m); }",
    "{ const tk = location.hash.slice(1).split('-'), t = tk.find(k => CFG.themes.some(x => x.id === k)), m = tk.find(k => mode(k)), pk = tk.find(k => PACKS.some(x => x.id === k));\n"
    "  if (t) { S.theme = t; S.zone = theme().zone; } if (pk) { owned.add(pk); S.pack = pk; } render(); if (m) applyMode(m); }")
p.write_text(s)
print('patched')
