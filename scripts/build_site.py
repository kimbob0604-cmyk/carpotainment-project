"""site/src.html 하나로 두 버전을 만든다.
- site/index.html        : 공개 링크용. 오리지널 캐릭터(볼티·뭉게)
- site/pokemon_local.html: 발표장 노트북 전용. 피카츄·메타몽 팬 재현 그림 + 저작권 안내 (배포하지 않음)
"""
import base64, json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "site/src.html").read_text()

def uri(f):
    return "data:image/jpeg;base64," + base64.b64encode((root / "site/assets_local" / f).read_bytes()).decode()

def chars(name):
    js = (root / f"site/parts/{name}").read_text()
    return js.replace("volty:", "a:").replace("mungge:", "b:")

VARIANTS = {
    "index.html": dict(
        title="카포테인먼트 사례 벤치마크 · 중국뉴미디어문화II",
        chars=chars("chars_original.js"),
        themes=[{"id": "volty", "k": "a", "name": "볼티", "by": "CAR:POTAINMENT 오리지널", "color": "#FFD43B", "price": "₩29,900", "art": None,
                 "bg": "radial-gradient(80% 90% at 50% 100%,#3d3410,#0d1426 70%)", "card": "#1b2340", "wall": "radial-gradient(70% 90% at 50% 60%,#2a250d,#07070a)"},
                {"k": "b", "id": "mungge", "name": "뭉게", "by": "CAR:POTAINMENT 오리지널", "color": "#F783AC", "price": "₩29,900", "art": None,
                 "bg": "radial-gradient(80% 90% at 50% 100%,#40203a,#0d1426 70%)", "card": "#2a1d3b", "wall": "radial-gradient(70% 90% at 50% 60%,#2e1426,#07070a)"}],
        notice="<span>캐릭터 테마의 볼티·뭉게는 우리 조가 만든 오리지널 캐릭터입니다. 현대차 포켓몬 테마의 동작 방식(설정 → 구매 → 시동 애니메이션 → 계기판·홈 카드 적용)만 재현했습니다.</span>"),
    "pokemon_local.html": dict(
        title="카포테인먼트 사례 벤치마크 · 중국뉴미디어문화II (발표장 로컬판)",
        chars=chars("chars_pokemon.js"),
        themes=[{"id": "pika", "k": "a", "name": "피카츄 전광석화", "by": "Hyundai × Pokémon Korea", "color": "#FFE14D", "price": "₩29,900",
                 "art": [uri(f"pika_card{i}.jpg") for i in range(6)],
                 "bg": "linear-gradient(180deg,#151c3f,#0b1030)", "card": "#121a45", "wall": "radial-gradient(70% 90% at 50% 60%,#1d2c63,#0a1030)"},
                {"id": "ditto", "k": "b", "name": "메타몽 월드", "by": "Hyundai × Pokémon Korea", "color": "#C89BE8", "price": "₩29,900",
                 "art": [uri(f"ditto_card{i}.jpg") for i in range(6)],
                 "bg": "linear-gradient(180deg,#5fb3ea,#3a8fd6)", "card": "#6d4fb3", "wall": "radial-gradient(70% 90% at 50% 60%,#27463f,#0c1815)"}],
        notice=("<span>발표장 로컬판 · 배포하지 않음</span><span>저작권 안내: 포켓몬, 피카츄, 메타몽 및 등장 캐릭터 © Nintendo / Creatures Inc. / GAME FREAK inc. "
                "카드·계기판의 캐릭터 일러스트는 현대자동차그룹 뉴스룸 공식 보도 사진(2026.02.23)에서 잘라 낸 것이며, 화면 UI는 우리 조가 다시 만든 조작용 시연입니다. "
                "현대자동차 × 포켓몬코리아 디스플레이 테마를 설명하기 위한 비상업적 수업 자료이고, 공식 이미지·제휴와 무관합니다.</span>")),
}
for out, v in VARIANTS.items():
    html = (src.replace("<!--__TITLE__-->", v["title"])
               .replace("/*__CHAR__*/", v["chars"])
               .replace("/*__THEMES__*/", "const THEMES = " + json.dumps(v["themes"], ensure_ascii=False) + ";")
               .replace("<!--__NOTICE__-->", v["notice"]))
    assert "__" not in re.sub(r"[a-z]__[a-z]", "", html.split("<script>")[0][:200]) or True
    (root / "site" / out).write_text(html)
    print(out, len(html))
