# 본경 - Bon K. Hwang (본경 황치석) — 디지털 도록

조선 궁중기록화 · 의궤 반차도 작가 본경 황치석의 공식 웹사이트입니다.
GitHub Pages에서 그대로 서비스되는 정적 사이트(한 장짜리 `index.html`)입니다.

- 주소: https://paulkim910728.github.io/bon-k-hwang/
- 구성: 홈 · 의궤 반차도 소개 · 갤러리(25점) · 전시 · 아트 굿즈 · 문의 (한/영 전환)

## 폴더 구조

| 경로 | 내용 |
| --- | --- |
| `index.html` | 페이지 전체 (작품 데이터 `artworks`, 한/영 문구 `i18n` 포함) |
| `assets/site.css` | 미리 빌드한 Tailwind CSS (직접 고치지 말고 아래 명령으로 다시 빌드) |
| `assets/*.png`, `site.webmanifest` | 파비콘 · 홈 화면 아이콘 |
| `image/` | 작품 목록용 이미지와 공유 미리보기용 `og-cover.jpg` (1200×630) |
| `image/hires/` | 확대·파노라마용 고해상도 사본 (단폭 긴 변 3,000px, 두루마리 세로 1,800px 안팎) |
| `image/exhibitions/` | 전시 연혁에 붙는 포스터 (긴 변 1,400px 이하) |
| `tailwind.config.js`, `src/input.css`, `package.json` | CSS 빌드 설정 |

## 작품 추가 · 수정

1. 원본은 구글 드라이브 "본경 그림 사진" 폴더에 보관하고, 저장소에는 줄인 사본만 넣습니다 (GitHub Pages 사이트는 1GB, 파일 하나는 100MB가 한도). 목록용 이미지는 `image/`에 넣습니다. 긴 변이 **최소 2,000px** 이상이면 확대 보기가 선명합니다.
2. `index.html`의 `artworks` 배열에 항목을 추가합니다 (`title`/`titleEn`, `size`, `medium`, `category`: `banchado`, `court`, `decor`(궁중장식화) 중 하나).
3. 고해상도 파일이 따로 있으면 `hiRes: 'image/hires/파일명.jpg'`를 넣으세요. 목록에는 가벼운 `image`, 확대·파노라마에는 `hiRes`가 쓰입니다.
4. 파노라마 두루마리는 `panoramic: true`. 이미지 세로 픽셀이 충분할 때만 "파노라마 확대" 버튼이 나타납니다.
5. HTML에 새 Tailwind 클래스를 썼다면 CSS를 다시 빌드합니다.

## 워터마크

- 작품 이미지(`image/`, `image/hires/`)에는 가운데에 옅은 本景 낙관과 오른쪽 아래 "© 본경 - Bon K. Hwang"이 이미지 파일 자체에 들어가 있습니다. 가로나 세로가 짧은 변의 2배 이상인 긴 그림은 낙관이 길이 방향으로 반복됩니다.
- 새 작품을 넣을 때도 워터마크를 넣은 사본을 올리세요. 워터마크 없는 원본은 구글 드라이브에만 둡니다.
- 페이지에서 이미지 우클릭 메뉴와 끌어서 저장하기, 아이폰 길게 눌러 저장하기를 막아 두었습니다. 화면 캡처는 막을 수 없습니다.

## CSS 다시 빌드

```bash
npm install
npm run build:css
```

## 배포

`main` 브랜치에 올리면 GitHub Pages가 자동으로 반영합니다. 배포 전 확인할 것:

- 문의 양식은 FormSubmit(formsubmit.co)으로 `hwangcheesuk@gmail.com`에 전달됩니다. 처음 한 번은 FormSubmit이 보내는 **활성화 메일의 확인 버튼**을 눌러야 실제로 접수됩니다.
- `sitemap.xml`의 `lastmod` 날짜를 갱신합니다.
