# 카포테인먼트 발표 프로젝트 (중국뉴미디어문화II)

발표 PPT, 대본, 사례 벤치마크 사이트, 공간 모드 서비스 시연의 원본과 빌드 스크립트입니다.

- 공개 시연 링크: https://kimbob0604-cmyk.github.io/carpotainment-benchmark/ (배포본은 별도 저장소 `carpotainment-benchmark`)
- `카포테인먼트_최종발표.pptx`, `발표대본.docx`: 발표 자료(빌드 결과물)

## 폴더

| 폴더 | 내용 |
|---|---|
| `data/` | 숫자 출처 등록부(`data_register.json`), 사례 근거(`cases.json`), 공간 모드 정의(`demo_modes.json`), 대본(`script.json`) |
| `build/` | PPT 빌드(`build_deck.js` + KUVIC 양식 헬퍼) |
| `site/` | 사례 벤치마크 사이트 원본(`src.html`, `parts/`)과 공개 빌드(`index.html`) |
| `demo/` | 공간 모드 서비스 시연 원본(`src.html`)과 공개 빌드(`index.html`) |
| `scripts/` | 빌드·변환 스크립트 |
| `plan/`, `src/` | 기획안, 중간 발표·노션 자료, PPT 양식 |

## 다시 만들기

```bash
cd build && npm install && node build_deck.js ../카포테인먼트_최종발표.pptx && python3 helper/postfix.py ../카포테인먼트_최종발표.pptx
python3 scripts/build_site.py      # 사이트
python3 scripts/build_demo.py      # 서비스 시연
python3 scripts/build_script_doc.py  # 대본(python-docx 필요)
```

## 저장소에 없는 것

실제 포켓몬 테마 이미지가 들어간 발표장 로컬판(`site/pokemon_local.html`, `demo/service_local.html`)과 그 원본 이미지(`site/assets_local/`)는 저작권 때문에 올리지 않았습니다. 이 파일들이 없으면 `build_site.py`·`build_demo.py`의 로컬판 생성 단계는 실패하고 공개판만 만들 수 있습니다.
