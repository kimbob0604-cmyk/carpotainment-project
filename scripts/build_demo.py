"""demo/src.html → 서비스 시연 두 벌.
- demo/index.html: 공개판(GitHub). 테마 팩 기능은 있으나 캐릭터 이미지 없음.
- demo/service_local.html: 발표장 노트북 전용. 현대자동차그룹 보도 사진(2026.02.23)에서 잘라 낸 실제 테마 화면을 그대로 넣음. 배포하지 않음.
모드 정의는 data/demo_modes.json(덱 30쪽과 같은 파일)에서만 읽는다."""
import base64, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
modes = json.loads((root / "data/demo_modes.json").read_text())
src = (root / "demo/src.html").read_text()
A = root / "site/assets_local"
uri = lambda f: "data:image/jpeg;base64," + base64.b64encode((A / f).read_bytes()).decode()

BASE = {"id": "base", "name": "기본", "by": "CAR:POTAINMENT", "price": "기본 제공", "color": "#9db7ff"}
PK = [  # 실제 테마: 현대자동차 × 포켓몬코리아 디스플레이 테마(2026.02 출시, 가격은 1개 매체 보도 기준)
    {"id": "pika", "name": "피카츄 전광석화", "by": "현대자동차 × 포켓몬코리아 · 2026.02", "price": "₩29,900 (보도 기준)", "color": "#FFD43B", "img": "pika"},
    {"id": "ditto", "name": "메타몽 월드", "by": "현대자동차 × 포켓몬코리아 · 2026.02", "price": "₩29,900 (보도 기준)", "color": "#C89BE8", "img": "ditto"},
]


def packs(local):
    out = [BASE]
    for p in PK:
        x = {k: v for k, v in p.items() if k != "img"}
        if local:
            x["preview"] = uri(f"{p['img']}_center.jpg")
            x["boot"] = uri(f"{p['img']}_boot.jpg")
            x["cards"] = [uri(f"{p['img']}_card{i}.jpg") for i in range(6)]
        out.append(x)
    return out


def build(local):
    html = src.replace("/*__MODES__*/null", json.dumps(modes, ensure_ascii=False)).replace("/*__PACKS__*/null", json.dumps(packs(local), ensure_ascii=False))
    if local:
        html = html.replace("<title>CAR:POTAINMENT 공간 모드 · 중국뉴미디어문화II</title>", "<title>CAR:POTAINMENT 공간 모드 · 발표장 로컬판</title>")
    return html


for name, local in (("index.html", False), ("service_local.html", True)):
    out = build(local)
    (root / "demo" / name).write_text(out)
    print("demo/" + name, len(out), "bytes", "(실제 테마 이미지 포함)" if local else "(이미지 없음)")
