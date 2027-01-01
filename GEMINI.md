# GEMINI.md — 본경 - Bon K. Hwang 디지털 도록 (저장소 paulkim910728/Hwang)

이 파일은 Google Antigravity(Gemini)가 이 저장소에서 일할 때 먼저 읽는 안내입니다. 작품 추가 방법은 `README.md`에 자세히 있습니다. 2027-01-01 Claude에서 넘겨받은 내용 기준.

## 프로젝트
- 작가(조선 궁중기록화·의궤 반차도 작가, 작가명 "본경 - Bon K. Hwang")의 공식 사이트. 한/영 전환.
- 정적 사이트, GitHub Pages(main 자동 배포). 지금 주소 https://paulkim910728.github.io/Hwang/ . 소유자가 주소 bon-k-hwang을 골랐고 사이트 안 링크는 이미 `/bon-k-hwang/` 기준. **저장소 이름 변경(Hwang → bon-k-hwang)은 아직 안 됨** — 소유자가 GitHub 설정에서 직접.

## 구조
- `index.html` — 페이지 전체(작품 배열 `artworks`: title/titleEn, size, medium, category `banchado`|`court`|`decor`, image, hiRes, panoramic; 문구 `i18n`)
- `assets/site.css` — 미리 빌드한 Tailwind(직접 고치지 말고 `npm install && npm run build:css`)
- `image/`(목록용), `image/hires/`(확대·파노라마용), `image/exhibitions/`(포스터), `og-cover.jpg`
- `sitemap.xml`, `robots.txt`, `site.webmanifest`

## 꼭 지킬 것
1. 저장소엔 **워터마크 넣은 줄인 사본만**. 원본은 구글 드라이브 "본경 그림 사진" 폴더에만. 워터마크: 가운데 옅은 本景 낙관 + 오른쪽 아래 "© 본경 - Bon K. Hwang", 긴 그림은 길이 방향 반복.
2. 이미지 크기: 목록용 긴 변 2,000px 이상이면 확대 선명, hires는 단폭 긴 변 3,000px·두루마리 세로 1,800px 안팎. 파일 하나 100MB, 사이트 1GB 한도.
3. 작가 이름 표기는 "본경 - Bon K. Hwang"(소개 글의 "(황치석)"은 유지). 영어 "Bon K. Hwang".
4. 작가 전화번호 등 개인 연락처를 사이트에 넣지 말 것.
5. 새 Tailwind 클래스를 쓰면 CSS 다시 빌드.

## 일하는 방식
- 작업 전 `git status`, `git diff --stat`. 구현 전 3줄 정리. main 직접 커밋 금지(브랜치 → PR → 소유자 병합).
- 완료 보고는 구글 문서 "[AI 오피스] Antigravity 작업함"에.

## 다음 작업
1. 반응형(작업함 작업 #4 결과, P0): 768px 헤더 +128px 가로 넘침 → 헤더 브레이크포인트 md→lg, 모바일 영어 메뉴(Art Goods·Contact) 잘림 → 줄바꿈·44px 터치 영역, PC 필터 4번째 버튼 줄바꿈, 전시 포스터 높이 통일.
2. 고해상도 원본 추가 반영(작업 #3): 10MB 넘는 원본은 맥미니에서 줄여서. 우선순위는 두루마리·전체 행렬 7점(세로 1,000px 이상).
3. 문의 양식(FormSubmit) 활성화 메일 확인 여부 점검(작가 메일에서 확인 버튼을 눌러야 함).
4. 저장소 이름이 바뀌면 `sitemap.xml`, OG 주소, README 확인. `sitemap.xml` lastmod 갱신.
5. 작가 확인 대기: 한자 이름 黃致碩 vs 黃致錫, 준화·어잠도 해설, 크기·연도 빈 작품 2점.
