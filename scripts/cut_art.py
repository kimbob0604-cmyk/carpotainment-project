"""보정한 테마 화면에서 캐릭터 일러스트만 잘라 낸다(카드 6장 + 계기판 장식 2개). 발표장 로컬판 전용."""
from PIL import Image
D = "site/assets_local"
CARDS = [(28, 84, 248, 372), (258, 84, 478, 372), (488, 84, 712, 372), (720, 84, 950, 372), (952, 84, 1188, 372), (1190, 84, 1430, 372)]
KL = {"pika": [(40, 200, 300, 380), (780, 230, 1010, 420)], "ditto": [(180, 170, 360, 360), (980, 100, 1180, 300)]}
for k in ("pika", "ditto"):
    c = Image.open(f"{D}/{k}_center.jpg")
    for i, box in enumerate(CARDS): c.crop(box).save(f"{D}/{k}_card{i}.jpg", quality=86)
    cl = Image.open(f"{D}/{k}_cluster.jpg")
    for i, box in enumerate(KL[k]): cl.crop(box).save(f"{D}/{k}_deco{i}.jpg", quality=86)
# 미리보기 시트
sheet = Image.new("RGB", (6 * 230 + 2 * 260, 2 * 300), "white")
for r, k in enumerate(("pika", "ditto")):
    for i in range(6): sheet.paste(Image.open(f"{D}/{k}_card{i}.jpg").resize((220, 288)), (i * 230, r * 300))
    for j in range(2): sheet.paste(Image.open(f"{D}/{k}_deco{j}.jpg").resize((250, 180)), (6 * 230 + j * 260, r * 300))
import sys; sheet.save(sys.argv[1])
print("ok")
