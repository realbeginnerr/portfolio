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
- `src/pages/`: Home, Work, About, Contact 플레이스홀더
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
Amplitude와 UI 라이브러리는 설치하지 않았습니다.

## 홈 페이지

참고 사이트의 홈 콘텐츠와 CSS를 React로 옮겼습니다.
한국어/영어 전환은 브라우저에 저장되며, 콘텐츠는 `src/data/portfolio.json`에서 관리합니다.
Home 외 페이지는 초기 플레이스홀더입니다. 서비스 및 프로젝트 링크는 Work로 연결되며,
유형/프로젝트 식별자를 쿼리로 전달합니다. 상세 화면과 필터는 추후 구현 대상입니다.
실제 연락처가 제공되지 않아 푸터의 예시 이메일은 표시하지 않습니다.
Amplitude는 전문 도구 소개 문구에만 등장하며 SDK 또는 추적 기능을 설치하지 않았습니다.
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
