# 개인 포트폴리오

React + Vite + TypeScript로 구성한 초기 프로젝트입니다.

## 실행

```powershell
npm install --include=dev
npm run dev
```

개발 서버가 출력하는 로컬 URL을 엽니다.

```powershell
npm run build
npm run preview
```

`build`는 TypeScript 검사 후 `dist/`에 정적 파일을 생성합니다.
`preview`는 빌드 결과를 로컬에서 확인합니다.

## 구조

- `src/main.tsx`: React 진입점 및 HashRouter
- `src/App.tsx`: 메뉴와 기본 라우팅, 404 처리
- `src/pages/`: Home, Work, 프로젝트 상세, About, Contact
- `src/index.css`: 공통 레이아웃과 컴포넌트 스타일
- `public/`: 정적 파일 위치
- `design-system.md`: 디자인 기준과 통합 토큰
- `vite.config.ts`: React 플러그인 및 선택적 base 설정

HashRouter 경로는 `/#/`, `/#/work`, `/#/about`, `/#/contact`입니다.
GitHub Pages에서 직접 방문 또는 새로고침 시 서버 경로 처리가 필요하지 않습니다.

## GitHub Pages 배포

저장소: https://github.com/realbeginnerr/portfolio
배포 주소: https://realbeginnerr.github.io/portfolio/

프로덕션 base는 /portfolio/이며 로컬 개발은 /입니다.
VITE_BASE_PATH 환경변수로 덮어쓸 수 있습니다.
.github/workflows/deploy.yml이 main 브랜치 push 시 빌드와 Pages 배포를 실행합니다.
UI 라이브러리는 설치하지 않았습니다.

## 홈 페이지

참고 사이트의 홈 콘텐츠와 CSS를 React로 옮겼습니다.
한국어/영어 전환은 브라우저에 저장되며, 콘텐츠는 `src/data/portfolio.json`에서 관리합니다.
서비스 카드의 링크는 유형을 쿼리로 전달해 Work 필터를 선택합니다.
실제 연락처가 제공되지 않아 푸터의 예시 이메일은 표시하지 않습니다.
방문 분석은 아래 Amplitude 항목을 참고하세요.
참고: https://uxui-portfolio-jungmin.hijmjo.chatgpt.site/

## 디자인 토큰 동기화

`design-system.md`가 디자인 기준입니다. 문서의 색상·타이포그래피·간격·모서리·레이아웃
토큰을 수정한 뒤 다음 명령으로 `src/design-tokens.css`를 갱신하세요.

```powershell
node scripts/sync-design-tokens.mjs
```

Markdown 저장만으로 스타일이 자동 변경되지는 않습니다. 컴포넌트 정책이나 구조 변경은
`src/index.css`와 React 컴포넌트에 별도로 반영해야 합니다.
Inter·Pretendard는 외부 웹폰트로 로드합니다.
StyreneB 파일은 제공되지 않아 문서에 지정된 Inter 폴백을 사용합니다.

## About 콘텐츠 관리

`src/data/about.ts`에서 한국어와 영어 콘텐츠를 각각 수정합니다.
경력, 기업 프로젝트 경험, 전문 역량, 접근 방식, 진행 단계, 협업, 교육 정보와 CTA를 관리합니다.
기업별 `projectName`, `overview`, `role`, `scope`, `period`, `portfolioUrl`은 선택 필드이며,
값이 없으면 공개 페이지에 표시하지 않습니다.
실제 이메일이 준비되면 `email`, 이력서가 준비되면 `resumes: [{ label, url }]`을 추가합니다.
문의 이메일은 Contact에서 관리합니다. 이력서 파일은 아직 없어 링크를 표시하지 않습니다.
About의 이름은 조정민(Jungmin Jo), 경력은 홈과 같은 디자인 실무 9년으로 표기합니다(LinkedIn 기간 기준, 강의·연구 제외).
언어별 페이지 제목과 description은 클라이언트에서 갱신합니다.
HashRouter 기반 SPA이므로 검색 엔진이나 공유 서비스별 메타데이터 수집에는 차이가 있을 수 있습니다.

## Contact 콘텐츠 관리

`src/data/contact.ts`의 `contactDetails`에서 이메일과 Instagram 계정·프로필 URL을 수정합니다.
같은 파일의 `contactContent`에서 한국어·영어 안내와 복사 피드백 문구를 관리합니다.
Contact는 이메일 링크, 클립보드 복사, 새 탭 Instagram 프로필 링크만 제공합니다.
클립보드 사용이 제한되거나 실패하면 주소를 직접 복사하도록 안내합니다.
페이지 전용 CSS나 외부 라이브러리는 추가하지 않았습니다.

## 프로젝트 탐색과 스크롤

프로젝트 카드 전체가 `/work/:slug`로 연결됩니다. 상세 본문은 콘텐츠 확정 전까지 비어 있습니다.
`src/hooks/usePageScrollRestoration.ts`가 방문 기록의 key별로 스크롤을 메모리에 보관합니다.
브라우저 뒤로가기·앞으로가기에서는 기존 위치를 복원하고 새 링크 이동은 맨 위에서 시작합니다.
언어 전환 시 방문 기록이 바뀌지 않으므로 스크롤을 초기화하지 않습니다.

## Work 상세 콘텐츠

`src/data/portfolio.json`은 목록의 제목·소개·공개 상태·순서를 관리하고,
`src/data/projects.ts`의 `projectDetails`는 실제 상세 정보와 `contentBlocks`를 관리합니다.
Home·Work·상세·이전/다음 탐색은 동일한 공개 프로젝트 레지스트리를 사용합니다.

- `startDate`, `endDate`: YYYY-MM. 양 끝 월을 포함한 기간을 계산합니다.
- `teamMembers`: 언어별 role과 실제 count
- `contributions`: 언어별 role과 0~100 percentage (평균을 계산하지 않음)
- `tools`: 실제 사용한 도구명 배열
- `contentBlocks`: id/type/order 기준 image, imageGroup, text를 자유롭게 구성
- 이미지: imageUrl, 언어별 altText, originalWidth/originalHeight, 선택 caption/srcSet/sizes
- 텍스트: 언어별 문자열 또는 paragraph/strong/link/list 구조. HTML 문자열은 실행하지 않습니다.
- `seo`: 선택 title/description/image. 없는 경우 실제 제목·소개를 사용합니다.

미제공 메타데이터·본문은 숨깁니다. 누락 번역을 임의로 생성하지 않으며,
정보 전달 이미지에 해당 언어의 altText가 없으면 표시하지 않습니다.
로컬 이미지 파일은 public/images에 넣고 imageUrl을 /images/... 형식으로 지정하면 됩니다.
공개 상세 페이지는 이전/Work 목록/다음 탐색과 Contact CTA를 제공합니다.

검증: `node scripts/test-project-details.mjs`

SEO는 클라이언트에서 프로젝트별 title, description, OG, canonical을 갱신합니다.
HashRouter URL을 직접 방문하거나 새로고침할 수 있지만, 서버 응답은 하나의 HTML입니다.
따라서 JS를 실행하지 않는 공유 크롤러의 프로젝트별 OG와 독립 검색 색인은 보장되지 않습니다.
빌드 시 sitemap.xml에는 해시 조각을 제외한 실제 호스팅 문서만 기록합니다.
프로젝트별 sitemap/서버 메타데이터가 필요하면 정적 사전 렌더링과 URL 구조 전환이 필요합니다.
비공개 프로젝트는 렌더링·탐색에서 제외됩니다. 클라이언트 데이터에는 비밀 자료를 넣지 마세요.

## Work 필터와 정렬

주소 쿼리로 상태를 보관합니다: `/#/work?type=detail|web|app&sort=newest|oldest`. 기본값(전체, 최신순)은 생략합니다.
최신순·오래된순은 `endDate`(없으면 `year`) 기준입니다. 로직은 `src/utils/workList.ts`에 있습니다.

## Amplitude

`src/analytics.ts`에서 지정한 이벤트만 보냅니다: page_viewed, project_opened, work_filtered, work_sorted,
contact_clicked, language_changed. 클릭 자동 수집, 화면 녹화, IP 수집은 끕니다.
`VITE_AMPLITUDE_API_KEY`가 없거나 localhost에서는 보내지 않습니다.
배포에는 GitHub 저장소 Settings → Secrets and variables → Actions → Variables에 같은 이름의 변수를 추가하세요.

검증: `node scripts/test-work-and-analytics.mjs`
