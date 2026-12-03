"""현대차 공식 보도 사진(포켓몬 테마)에서 계기판·중앙 화면을 원근 보정해 잘라낸다. 발표장 로컬판 전용."""
import sys, numpy as np
from PIL import Image
def coeffs(dst, src):
    A, B = [], []
    for (x, y), (u, v) in zip(dst, src):
        A += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; B += [u, v]
    return np.linalg.solve(np.array(A, float), np.array(B, float)).tolist()
def rect(img, quad, W, H):
    return img.transform((W, H), Image.PERSPECTIVE, coeffs([(0, 0), (W, 0), (W, H), (0, H)], quad), Image.BICUBIC)
# 사진 속 화면 네 모서리(좌상, 우상, 우하, 좌하) — 두 사진은 같은 구도
CLU = [(185, 262), (655, 300), (648, 605), (165, 560)]
CEN = [(818, 318), (1662, 405), (1655, 880), (785, 640)]
out = sys.argv[1]
for k, f in [("pika", "hyundai_pokemon_2.jpg"), ("ditto", "hyundai_pokemon_3.jpg")]:
    im = Image.open(f"site/assets_local/{f}").convert("RGB")
    rect(im, CLU, 1200, 480).save(f"{out}/{k}_cluster.jpg", quality=86)
    rect(im, CEN, 1500, 560).save(f"{out}/{k}_center.jpg", quality=86)
print("ok")
# 시동 애니메이션용: 홈 카드 한 장의 캐릭터 부분
Image.open(f"{out}/pika_center.jpg").crop((722, 80, 962, 372)).save(f"{out}/pika_boot.jpg", quality=88)
Image.open(f"{out}/ditto_center.jpg").crop((952, 96, 1192, 372)).save(f"{out}/ditto_boot.jpg", quality=88)
