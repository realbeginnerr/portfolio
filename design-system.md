# Portfolio — 디자인 가이드 및 통합 토큰

> 적용 대상: React + Vite + TypeScript 기반 개인 UX/UI·UI 디자인 포트폴리오. GitHub Pages 정적 배포 예정.
>
> 공통 디자인 문서를 먼저 적용하고, 이 문서는 포트폴리오 전용 값과 승인 예외만 담는다.

## 1. 문서 운영 원칙

- 공통 기준(모든 프로젝트 공용 원본): [공통 디자인 규칙](../.claude/references/design-common.md), [디자인 원칙](../.claude/references/design-principles.md), [검수표](../.claude/references/design-checklist.md). 여기에 있는 규칙은 다시 적지 않으며, 둘이 다르면 이 문서의 승인 예외를 따른다.
- 이 Markdown 파일 하나가 사이트의 디자인 기준이다. 설명과 하단 YAML 토큰을 함께 사용한다. 별도 토큰 YAML은 필요하지 않다.
- Carbon Design System을 컴포넌트 정의·접근성·일반 UX 패턴의 기본 기준으로 삼고, 이 문서에 명시된 사이트별 커스텀 정책을 우선한다. Carbon 전체 내용을 중복 기록하지 않는다.
- `{colors.primary}` 등의 참조는 이 문서 내 YAML을 가리키며 화면에 문자열로 출력하지 않는다. `extends`는 원본 토큰을 상속한 뒤 지정된 속성만 덮어쓴다.
- 모든 컴포넌트를 화면마다 사용하는 것은 아니다. 사용자 과업과 콘텐츠에 필요한 패턴만 사용한다.
- 이 문서는 시각·상호작용 규칙이며 실제 콘텐츠 원본이나 프로젝트 데이터 저장소를 대체하지 않는다.

## 2. 사이트 목적과 시각적 방향

- **목적:** 기업 대표 및 의사결정자에게 UX/UI 문제 해결 능력과 디자인 완성도를 전달하고 프로젝트 문의로 연결한다.
- **스타일:** 아주 어두운 남색 바탕(`canvas` #020A13)에 흰 글자·흰 요소를 쓰는 글래시(유리 질감) 스타일. 별도 포인트 색은 없다(2026-12-13(일) 대표님). 미니멀한 에디토리얼 구성은 유지한다. 과도한 카드형 대시보드, 장식용 차트, 의미 없는 통계 수치, 무분별한 애니메이션을 피한다.
- **핵심 시각 자료:** 실제 프로젝트의 화면, 프로토타입, 디자인 산출물, 리서치 증거 및 비교 이미지. 원본이 없는 결과물을 실제 수행 사례처럼 생성하지 않는다.
- **정보 위계:** 프로젝트의 맥락·문제·역할·접근법·결과가 먼저 이해되도록 한다. 프로젝트 이미지와 설명은 서로 보완하며, 모든 프로젝트를 같은 틀에 억지로 맞추지 않는다.
- **두 가지 프로젝트 유형:** UX/UI 케이스 스터디는 사고 과정과 검증을, UI 디자인 쇼케이스는 시각적 결과물과 디자인 의도를 우선한다.
- 배경은 메인 색 남색 계열(`canvas`·`surface-*`)이고 어두운 배경에는 흰 요소, 흰 배경에는 검정(남색) 요소를 둔다(2026-12-13(일) 대표님). 버튼(`primary`)은 흰색 바탕에 남색 글자다. 다른 색은 작업물 이미지에만 둔다(성공·오류 아이콘 제외).
- **회색 규칙(2026-12-13(일) 대표님):** 검정·회색·실버는 모두 파랑이 살짝 섞인 값을 쓴다. 무채색 회색(R·G·B가 거의 같은 값)은 새로 넣지 않는다. 타이틀(`ink`, `on-dark-tint`)은 순백(#FFFFFF)이고(2026-12-13(일) 대표님), 본문·설명은 푸른 회색(`body`·`body-strong`·`on-dark-soft`)이다.
- **글래시 규칙:** 유리 면은 `glass-surface` 채움, `glass-border` 1px 테두리, 위쪽 `glass-highlight` 1px 안쪽 빛(그림자 승인 예외, 2026-12-13(일) 대표님 글래시 지시), `layout.glass-blur`(16px) 흐림을 함께 쓴다. 대상은 헤더와 휴대폰 아래 메뉴(채움은 `glass-header`), 서비스·소개·작업물 정보·가격 카드, 문의 띠, 보조 버튼이다. 유리가 보이도록 페이지 뒤에 `glow` 빛 두 덩이를 둔다.
- 바깥 그림자는 사용하지 않으며, 필요하면 명시적으로 예외를 승인한다.

## 3. 정보 구조 및 페이지

- **Home (`/`):** 전문성 소개, 대표 프로젝트, 일하는 방식/핵심 역량, 문의 CTA. 확정되지 않은 카피나 프로젝트 성과를 임의로 기입하지 않는다.
- **Work (`/work`):** 프로젝트 목록. UX/UI와 UI 디자인 유형을 명확하게 구분한다. 유형 필터(전체 / 사용성 개선 / 웹/앱 디자인 / 상세페이지 디자인 / 브랜딩 디자인, 순서는 2026-12-17(목) 대표님, 2026-12-01·12-02 대표님, "UXUI 개선"은 2026-12-13(일)에 더 쉬운 말 "사용성 개선"으로 바꿈. 칩 이름은 길어도 정확하고 구체적으로 쓴다. 브랜딩은 작업물 없이 먼저 추가해 빈 안내 문구가 보임)와 정렬(최신순 / 오래된순, 기본 최신순)을 제공한다. 검색·무한 스크롤은 만들지 않는다. 작업물 제목에는 종류(상세페이지 디자인·웹사이트 디자인 등)를 넣지 않는다. 종류는 칩으로만 보여 중복을 피한다(예: "온풍기", 2026-12-02 대표님).
- **Project Detail (`/work/:slug`):** 프로젝트별 상세. 모든 프로젝트는 고유 URL을 가진다. 작업물 상세 화면에만 오른쪽 아래에 둥근 유리 "맨 위로" 버튼(FAB, 흰 글 쪽으로 약 10% 밝힌 `glass-header` 채움)을 둔다(2026-12-15(화) 대표님: 내용이 길어서, 다른 페이지에는 두지 않음). 한 화면 높이만큼 내려가면 나타나고 누르면 맨 위로 올라가며, 휴대폰에서는 아래 메뉴 위에 놓는다. 왼쪽 정보 패널은 고정하지 않고 본문과 함께 스크롤한다(2026-12-15(화) 대표님: 패널 자체 스크롤바가 보기 싫어서 임시로 뺌, 나중에 다시 검토). 한 작업물에 여러 별도 페이지가 있으면 패널에 "함께 진행한 작업" 링크를 두고 새 창으로 연다(`/work/:slug/:sub`, 같은 템플릿). 목록에서 따로 찾아야 하는 별도 페이지는 목록 카드를 따로 만들 수 있고(`portfolio.json`의 `path`), 이 카드는 자기 상세 화면 없이 그 별도 페이지로 바로 연결된다(2026-12-15(화) 대표님: 사용성 개선 카드 추가). 왼쪽 정보는 네모 상자(유리 카드) 없이 글줄로만 두고 구분선도 넣지 않는다(2026-12-15(화) 대표님: 상자 안에 넣으면 많은 내용을 보여주기에 좁아 보임, 구분선은 넣어 보고 뺌). 제목 ~ 정보 사이는 `spacing.lg`의 1.5배(36px), 정보 ~ 소개 사이는 글 모양이 같아 보이도록 그보다 1.5배 더 넓은 `spacing.lg`의 2.25배(54px)다(2026-12-15(화) 대표님: 간격을 1.5배로 넓힘). 정보의 "작업 시간" 줄은 작업 기간 바로 아래에 두며, Skill로 시간이 줄어든 작업물(온풍기·수분크림)에만 넣는다(`workTime`, 2026-12-06 대표님: "Skill 사용 후 작업 시간 평균 80% 단축됨"). 글 중심 작업물(브랜딩 분석 등)은 본문 블록에 문단·목록·표를 쓸 수 있고, 글과 이미지가 함께 있는 작업물에서는 이미지의 너비를 글 영역(`layout.write-up-content-max`, 724px)과 똑같이 맞춘다(2026-12-15(화) 대표님, 너비는 2026-12-17(목)에 760px에서 36px 좁힘). 이미지만 있는 작업물도 같은 724px을 쓴다. 작업물 목록에서 들어가는 모든 상세 페이지의 너비는 같다(2026-12-17(목) 대표님). 왼쪽 패널의 작업물 제목도 본문 안 제목과 같은 `write-up-title`(28px, 줄 높이 36px)이다. 글 제목이 2개 이상인 페이지는 왼쪽 패널의 작업물 정보 아래, 소개 글 위에 "목차"(글 제목 목록)를 자동으로 두며(2026-12-17(목) 대표님), 누르면 그 위치로 이동한다(2026-12-16(수) 대표님). 여러 글을 묶을 때는 그룹 제목(`display-md`, 36px)을 앞에 두고, 묶인 글은 번호 없이 적으며 목차에서는 `spacing.md`만큼 들여 쓴다. 그룹 제목 바로 뒤 첫 글에는 구분선을 다시 넣지 않는다(2026-12-17(목) 대표님: "모든 프로젝트 공통"). 글 안의 소제목(1. 배경 등)은 `title-lg`(22px, 굵기 600)를 쓰고, 글 맨 위의 글 제목(제목만 있는 블록)과 왼쪽 패널 제목은 `write-up-title`(28px, 줄 높이 36px)이다. 소제목은 일반 h2(`display-md`)에서 한 단계씩 두 번 줄인 것이다(2026-12-15(화) 대표님), 표는 좁은 화면에서 표 안에서만 옆으로 스크롤한다(2026-12-06).
- **Pricing (`/pricing`, 2026-12-01 대표님):** 서비스마다 한 섹션(보이는 페이지 제목·요약 카드 없음). `surface-band`부터 시작해 흰색과 번갈아 쓰고(구성 카드는 연한 섹션에서 흰색, 흰 섹션에서 `surface-band`), 각 섹션 맨 아래 가운데에 "관련 작업물 보기"(새 탭)를 둔다. 마지막 섹션은 그 위에 안내 문장 → 구성 카드(상세페이지·웹사이트·앱은 3개이며 추천 구성 하나를 "추천" 배지와 `primary` 2px 테두리로 강조. 상세페이지·웹사이트는 가운데, 앱은 간단형(MVP로 시장 반응을 먼저 확인하라는 권장). UXUI 개선은 성격이 다른 2개라 강조 없음. 판 적 없는 정가의 취소선·할인율은 표시하지 않는다(2026-12-01 대표님))("항목 | 값" 행, 모든 행에 값을 적고 해당 없으면 "해당 없음". 각 서비스 섹션의 "관련 작업물 보기" 왼쪽에 "수정·무상 수정 예시 보기"를 두어 맨 아래 수정 안내로 이동) → 서비스 뒤에 "수정 안내" 섹션(수정 1회·무상 수정 카드 2개, 설명 문장 아래 예시 목록. PC·태블릿 2열, 휴대폰 1열, 원본은 `pricing.ts`의 `policies`. 한 섹션에서 좌우로 나란한 카드는 같은 항목의 행 높이를 맞추고(CSS subgrid), 세로로 쌓이면 맞추지 않는다. 수정 안내 카드는 내용이 서로 달라 행 높이를 맞추지 않는다(2026-12-01 대표님). 2026-12-01 대표님) → 문의 섹션(문의하기만). 금액은 "○○만원부터"와 부가세 별도 금액을 함께 적고, 협의 항목은 "협의"와 참고 금액을 적는다. 영어 화면은 달러(1만원 = 10달러). 원본은 `src/data/pricing.ts`.
- **About (`/about`):** 소개, 전문 분야, 경력, 업무 방식, 이력서 다운로드 또는 열람(실제 파일이 제공된 경우에만). 이력 항목(소개·경력 등)은 PC(1024px 이상)에서 제목 열 120px + 간격 48px의 2열, 그 아래는 1열이다(2026-12-02 대표님).
- **Contact (`/contact`):** 문의 방법과 프로젝트 상담 유도. 실제 연락처·이메일·링크가 제공된 경우에만 노출한다.
- 한국어 메뉴는 작업물 / 비용안내 / 디자이너 / 문의하기(Instagram 새 탭), 영어 메뉴는 Work / Pricing / About / Contact로 한다. "홈" 메뉴는 두지 않고 이름(로고)을 누르면 홈으로 가며, 처음 열리는 화면은 홈이다(2026-12-17(목) 대표님). 한국어 화면에서는 '프로젝트' 대신 '작업물'(행위를 뜻하면 '작업')을 쓴다.
- 상세 이미지를 누르면 전체화면 뷰어를 연다(2026-11-30 대표님). 위에 "원본 새 탭"·"닫기", 아래 가운데에 이전 화살표 버튼 · 순번 · 다음 화살표 버튼을 한 줄로 두고(버튼에는 화살표만 표시하고 이름은 보조 기술용으로 둔다) 좌우 화살표 키와 Escape를 지원한다. 이미지가 한 장이면 순번과 이전·다음 버튼을 숨긴다. 처음과 끝에서는 해당 버튼을 비활성으로 표시한다. 가로형 이미지는 화면에 맞추고 세로로 긴 이미지는 너비를 유지해 스크롤한다. 모든 작업물 상세 이미지에는 `image-border` 1px 테두리를 두고(2026-11-30 대표님), 투명한 이미지가 검정에 묻히지 않게 이미지 뒤는 흰색으로 둔다.

### UX/UI 케이스 스터디

권장 정보 순서: 프로젝트 개요 → 비즈니스/사용자 맥락 → 문제 정의 → 리서치 및 근거 → 가설·설계 방향 → 솔루션 → 테스트/검증 → 결과 및 회고.

- 문제 정의와 솔루션 사이의 인과관계를 명확히 보여준다.
- 조사 방법, 표본, 측정 기준, 실험 결과는 실제 자료가 있을 때만 표시한다.
- 전환율·리텐션·사용성 개선 등의 수치는 기준 기간·비교 대상·측정 방식과 함께 제시한다. 수치가 없다면 정성적 관찰과 한계를 분명히 구분한다.
- 리서치·솔루션·검증 이미지는 충분한 크기로 보여주고, 필요한 캡션·설명·대체 텍스트를 제공한다.

### UI 디자인 쇼케이스

권장 정보 순서: 프로젝트 개요 → 목표/디자인 방향 → 대표 시각 결과물 → 핵심 디자인 결정 → 추가 화면/반응형 예시 → 기여 범위.

- 웹사이트·상세페이지 등 작업물의 완성된 시각 결과를 우선한다.
- 리서치나 성과가 없는 프로젝트에 UX 케이스 스터디 구조를 강제로 적용하지 않는다.
- 화면 목업과 실제 서비스 스크린샷을 혼동시키지 않는다.

## 4. 레이아웃·반응형

- 본문 컨테이너는 수정 전과 동일하게 최대 1120px로 제한하고 가운데 정렬한다. 실제 너비는 `min(1120px, calc(100% - 32px))`로, 좁은 화면에서 좌우 16px 여백을 유지한다. 본문 컨테이너에 가로 패딩을 추가해 콘텐츠 너비를 중복 축소하지 않는다. 헤더·푸터의 gutter는 모바일 16px, 태블릿 24px, 데스크톱 32px을 유지한다.
- 브레이크포인트는 YAML `layout`에 따른다: 모바일 768px 미만, 데스크톱 1024px 이상, 와이드 1440px 초과.
- 긴 본문은 `reading-content-max`를, 상세 페이지는 `project-detail-content-max`를 사용할 수 있다. 이미지나 갤러리는 필요에 따라 더 넓게 배치한다.
- 히어로의 라벨·제목·설명·버튼은 큰 유리 카드 한 장에 담는다(2026-12-13(일) 대표님): 너비는 아래 섹션의 본문 영역과 같게 `layout.content-max`(1120px, 2026-12-13(일) 대표님 "일관성"), 모서리 `rounded.xxl`(24px), 뒤 흐림 `layout.hero-card-blur`(16px), 위아래 여백 `layout.hero-card-padding-block`(123px, 휴대폰 69px), 좌우 여백 PC `spacing.xxl`, 휴대폰 `spacing.md`.
- 히어로의 제목·설명·버튼은 가운데 정렬한다. 높이는 최소 `layout.hero-height`(725px), 휴대폰은 `layout.hero-height-mobile`(517px)이고 내용은 세로 가운데에 둔다(2026-12-13(일) 대표님: 1.5배로 키운 뒤 약 50px 줄임). 카드 안 여백을 바꿔도 히어로 높이는 늘리지 않고 카드 바깥 여백으로 맞춘다(2026-12-13(일) 대표님): PC·태블릿 `spacing.cta`, 휴대폰 `spacing.xxl`.
- 히어로는 좌우 슬라이드다(2026-12-07 대표님 지시). 2026-12-13(일)부터 새 문구 1장만 보이고 2장은 `hidden`으로 숨긴다. 보이는 장이 1장이면 화살표·점도 숨긴다. 제목·설명만 슬라이드마다 바뀌고, 영문 라벨과 버튼 1개("작업물 보기", 문의하기 버튼은 두지 않음, 2026-12-15(화) 대표님)는 고정이다. 손가락·트랙패드로 넘기고(CSS scroll-snap), 아래에 이전·다음 화살표와 점 3개(44px 터치 영역)를 둔다. 자동 넘김은 없다. 문구는 `portfolio.json`의 `home.slides`(한·영 각 3개)다.
- 히어로 배경은 화면 전체 너비를 채우고 내용은 1120px 컨테이너를 유지한다. `public/images/hero-background.jpg`를 `cover`로 깔고 `surface-dark` 35% 오버레이를 씌운다(2026-12-13(일), 대표님이 새로 준 검정·파랑 곡면 이미지. 원본은 `_materials/Hero`). 이미지의 검은 부분은 `lighten` 혼합으로 `surface-dark` 색에 맞춘다. 제목 `on-dark-tint`, 설명 `on-dark-soft`, 버튼은 흰색(`primary`), 포커스 테두리 `on-dark`. 이미지는 장식이며 경로는 Vite base를 따른다.
- 섹션은 구분선 없이 배경색으로 나눈다. 바탕(`canvas`) → 옅은 유리 띠(`glass-band`, 화면 전체 너비) → 바탕 순서로 번갈아 놓고, 각 섹션의 위아래 여백은 PC·태블릿 `spacing.section`(128px), 모바일 `spacing.cta`(64px)다. 모든 페이지에서 마지막 요소와 푸터 사이는 `spacing.section-end`(160px)다(2026-11-29 대표님).
- Home은 히어로 → 작업물 → 제공 서비스 → 문의 순서다. 작업물 카드도 사용성 개선 → 웹/앱 → 상세페이지 순서다. 제공 서비스는 카드 4개(디자인 AX 컨설팅 → 사용성 개선 → 웹/앱 디자인 → 상세페이지 디자인 순서, 2026-12-19(토) 대표님)이며, 카드에는 이미지 없이 서비스 이름과 그 아래 한 문장 소개(`body-sm`, 간격 `spacing.xs`)를 가로·세로 가운데에 둔다(2026-12-19(토) 대표님). 카드 최소 높이는 `layout.service-card-min-height`(186px)이고, PC 4열·태블릿 2열·휴대폰 1열이다. 작업물·제공 서비스 영역은 제목을 위에, 설명 카피를 아래에 가운데 정렬한다. 제목과 카피 사이 간격은 `spacing.md`(16px), 카피 최대 너비는 `layout.reading-content-max`(760px)다.
- 헤더의 작업물·디자이너 링크와 문의하기 버튼은 아래 알약 규칙을 따른다. 언어 전환 글자는 12px(승인 예외, 누르는 높이 40px 유지)다(2026-11-30 대표님).
- 메뉴는 화면 가장자리에서 떨어져 떠 있는 유리 알약 모양이다(2026-12-15(화) 대표님, 인스타그램 참고). 헤더는 위에서 `spacing.sm` 띄우고 가운데에 두며, 너비는 본문 영역에 맞추지 않고 내용물에 맞춘다(피그마의 hug, 2026-12-15(화) 대표님). PC·태블릿은 이름 → 페이지 링크 → 문의하기 순서로 한 줄에 모은다. 이름과 링크 사이, 링크와 문의하기 사이 간격은 `spacing.xxl`(48px)로 같다(2026-12-17(목) 대표님). 언어 전환(KO/EN)은 처음 한 번만 쓰는 설정이라 메뉴에 넣지 않고, 화면 맨 오른쪽 위 모서리(헤더 알약과 같은 높이)에 따로 두며 스크롤하면 페이지와 함께 올라간다(2026-12-15(화) 대표님). 높이 64px, 모서리 `rounded.pill`이다. 현재 페이지는 밑줄 대신 옅은 알약(`glass-highlight`)으로 표시한다. 히어로 배경은 헤더 뒤까지 이어진다.
- 휴대폰(768px 미만)은 위 알약에 이름과 언어 전환만 두고, 작업물·디자이너·문의하기는 아래에 떠 있는 알약 메뉴(높이 64px, 내용물에 맞춘 너비의 같은 칸 3개, 글자 표시)에 둔다. 햄버거 메뉴는 없다. 선택 알약은 0.3초 동안 미끄러지며(`prefers-reduced-motion`이면 바로 이동), 스크롤해도 메뉴 크기는 줄이지 않는다. 푸터 아래에는 메뉴에 가리지 않을 여백을 둔다.
- "문의하기"(영어 "Contact") 버튼은 "작업물 보기"와 같은 흰 `button-primary`다(2026-12-15(화) 대표님: 고스트 스타일로 맞췄다가 생각을 바꿈). 헤더(PC 맨 오른쪽, 휴대폰은 아래 메뉴의 마지막 칸)와 하단 문의 섹션에 두고, 히어로에는 두지 않는다(히어로는 "작업물 보기" 한 개, 섹션당 버튼 하나). 언어 전환은 테두리·배경 없는 텍스트 버튼이며 글자 굵기는 다른 메뉴와 같고, 선택된 언어는 `ink` 색과 2px 밑줄로 표시한다(2026-11-29 대표님).
- 대표 프로젝트 그리드는 모바일(768px 미만) 1열, 태블릿(768px 이상 1024px 미만) 2열, PC(1024px 이상) 3열로 표시한다. PC에서는 대표 프로젝트 카드 3개가 한 줄에 들어가 한눈에 비교할 수 있도록 한다.
- 배경이 있는 카드(내소개)의 안쪽 여백은 PC·태블릿 `spacing.xxl`(48px), 모바일 `spacing.xl`(32px)이다. 작업물 정보는 항목을 하나의 카드에 목록으로 담고 안쪽 여백은 `spacing.lg`(24px), 항목 사이는 `spacing.xxs`(4px)다. 각 항목은 "제목: 설명"을 한 줄에 쓰고 둘 다 본문 글꼴이며 제목만 굵게(700) 쓴다(2026-11-30 대표님). 배경은 유리 면, 모서리는 `rounded.lg`다. 제공 서비스 카드는 글자만 담고 여백은 `spacing.md`(16px), 글자는 카드 가운데에 둔다(2026-12-19(토) 대표님). 카드 사이 간격은 `spacing.md`(16px), 배경 상자가 없는 작업물 카드 목록은 좌우 `spacing.lg`(24px), 행 사이 `spacing.xxl`(48px)다.
- Home을 제외한 페이지에는 보이는 페이지 제목 영역을 두지 않고 헤더 아래 `spacing.section` 뒤에 바로 내용이 시작한다(페이지 이름은 화면에 숨긴 h1로 둔다). 작업물 상세의 작업물 제목은 내용이라 유지한다. About은 경력 및 학력(링크드인 내용: 소개·경력·학력·자격증·논문·언어·업무 서비스·보유기술. PC는 왼쪽에 항목 이름 200px, 오른쪽에 내용의 목록이고 1024px 미만은 1열) → 작업 진행 프로세스 → 문의 섹션으로 구성한다(2026-12-01 대표님). 본문 섹션은 공통 1120px 컨테이너와 가운데 정렬된 제목·설명, 번갈아 놓는 배경색을 사용한다. 카드는 데스크톱·태블릿 2열, 모바일 1열이며 위의 카드 여백을 따른다. 작업 진행 프로세스는 번호가 있는 진행 다이어그램으로 1024px 이상은 가로 한 줄(단계 간격 184px, 가운데 정렬, 설명 문장과의 간격 20px 추가, 마지막 단계는 원 크기는 같게 두고 옅은 실버 테두리·굵은 `primary` 글자로 강조), 그 아래는 세로로 놓는다. 하단 문의는 홈과 같은 문의 섹션(`CtaBand`: 같은 문구, 전체 폭)을 쓴다(2026-11-30 대표님). 이 문의 섹션은 문의하기(흰 버튼) 왼쪽에 `비용안내`(흰 테두리 버튼, 현재 창)를 둔다(2026-12-01 대표님).
- 하단 문의 CTA 카드(어떤 도움이 필요하신지 편하게 알려주세요.)의 제목·카피·버튼도 가운데 정렬한다. Home과 작업물 상세에서는 박스 없이 섹션 전체 폭을 유리 띠(은은한 푸른 빛)로 채우고 위아래 `spacing.section`, 바깥 여백 없이 푸터에 붙인다(2026-11-30 대표님).
- 이미지는 원본 종횡비를 보존한다. 화면이 잘려 중요한 정보가 사라지지 않도록 프로젝트 썸네일과 상세 이미지에 서로 다른 `object-fit` 정책을 적용할 수 있다.
- 고해상도 이미지에 적절한 포맷·반응형 크기·지연 로딩을 적용한다. 첫 화면의 핵심 이미지는 우선 로딩한다.

## 5. 컬러·타이포그래피·언어

- 색상값은 YAML `colors`를 단일 기준으로 사용한다. `primary`는 주요 CTA와 선택 상태에 제한적으로 사용한다. 각 색의 역할·사용 규칙·글자 대비는 이 장 끝의 「컬러 역할표」를 따른다.
- 한글과 영문은 독립된 타이포그래피 체계다. `ko`는 `typography-kr`, `en`은 `typography`에서 동일 역할의 토큰 전체를 선택한다. 글꼴만 교체하지 않고 크기·굵기·행간·자간을 함께 교체한다.
- 제목(`display-*`는 굵기 400, `title-*`는 600)은 두 언어 모두 고딕체 Pretendard다(2026-12-13(일) 대표님, 같은 날 정했던 명조체를 바꿈). 본문도 고딕체로, 한국어 본문/메뉴는 Pretendard, 영어 본문/메뉴는 StyreneB → Inter 폴백을 사용한다. 웹폰트 로딩을 확인한다. StyreneB는 사용권과 파일이 준비되지 않으면 Inter를 사용한다.
- 텍스트 최소 크기는 14px이다. 작은 화면에서는 글자를 더 줄이기보다 줄바꿈·여백·배치를 조정한다.
- 하나의 텍스트 요소에 숫자와 영문이 섞여 있어도 해당 요소의 주 언어 토큰을 사용한다. 독립된 언어별 문구에는 명시적인 `lang`을 지정한다.
- 숫자 비교 표나 프로젝트 성과 지표에는 필요한 경우 `typography.numeric`과 `tabular-nums`를 적용한다. 모든 숫자를 별도 폰트로 바꾸지 않는다.
- 한국어·영어 콘텐츠는 각각 관리하고 전환 시 동일 프로젝트와 가능하면 동일 페이지 맥락을 유지한다. 미번역 문구를 번역된 것처럼 표시하지 않는다.
- Home 히어로 제목도 Pretendard다(2026-12-13(일)). 두 줄로 쓰고 두 줄 모두 600이다(2026-12-13(일) 대표님). 제목 색은 `on-dark-tint`(설명글 색보다 흰색에 가까움)다(승인 예외, 2026-11-30 대표님).
- 작업물 상세 글의 간격은 Carbon을 기준으로 한다(2026-12-16(수) 대표님). 글 제목(본문 큰 제목과 왼쪽 패널 제목)은 `typography.write-up-title`(28px, 줄 높이 36px, Carbon heading-04)이고, 본문 불릿 항목 사이는 0이다(Carbon 목록). 다음은 대표님이 정한 예외라 Carbon에 맞추지 않는다: 자간 -0.04em(일부러 좁힘), 큰 제목 구분선 위아래 144px, 왼쪽 패널 묶음 사이 36·54px, 글꼴 Pretendard.
- 작업물 상세 글의 열이 4개 이상인 표는 최소 너비 `layout.wide-table-min-width`(640px)를 두고, 좁은 화면에서는 표 안에서 좌우로 밀어 본다(2026-12-19(토) 대표님: 모바일에서 표가 깨지지 않게).
- 소제목 구실을 하는 본문 문장("챌린지 1 (성공시): …")은 크기·굵기는 그대로 두고 색만 흰색(`ink`)으로 한다(`subhead`)(2026-12-19(토) 대표님).
- 성공 아이디어 표(열 6개)만 예외로 PC에서도 좌우로 밀어 본다(`slide`, 최소 너비 `layout.slide-table-min-width` 1224px, 항목 열을 뺀 열 너비 약 220px). 첫 열 고정, 마우스로 끌어서 이동(커서 grab), 키보드 초점 후 화살표로 이동, 스크롤바는 얇고 옅게(`hairline`)(2026-12-19(토) 대표님).
- 좌우로 밀어 보는 표는 오른쪽 위에 반투명 둥근 버튼(`chip-height` 28px, 아이콘 16px, 가장자리에서 `spacing.xs` 띄움, `ink` 12%)을 두고, 누르면 같은 표만 담은 페이지(`/#/table/...`)를 새 창(1280×860)으로 연다(헤더·푸터 없음, 768px부터 열이 창 너비를 나눠 갖고 드래그 없음·머리줄 고정, 그보다 좁으면 밀어 봄). 표 제목의 번호는 동그라미 숫자 대신 "1." 형식(2026-12-19(토) 대표님).
- 흐름 다이어그램(`flow`)은 단계마다 상자 하나를 위에서 아래로 쌓고 화살표로 잇는다. 상자 `rounded.lg`·`surface-soft`·`hairline`, 세부 항목은 알약 모양, 상자 간격 `spacing.xl`(2026-12-19(토)).
- 작업물 상세 글의 **본문**에서 중요한 부분은 굵은 글자 대신 하이라이트(연한 파란색 배경 `highlight` + 진한 글자 `on-highlight`, `<mark>`)로 표시한다. 연하게 투명하게 해 봤지만 안 보이는 것보다 눈에 띄는 편이 낫다고 정했다(2026-12-16(수) 대표님). 본문에 이미 굵은 글자(번호 제목 등)가 있어 헷갈리지 않게 하려는 것이다. 왼쪽 패널·제목·소제목에는 쓰지 않는다. "1.", "2."처럼 번호로 나눈 단위(큰 제목 하나)마다 한 군데만 하이라이트하고, 번호 구분이 없는 글은 글 전체에서 한 군데만 한다. 데이터에서는 글 조각 종류 `highlight`를 쓴다(2026-12-15(화) 대표님).
- 작업물 상세 글(왼쪽 패널 소개·본문)은 "~했다"체로 쓴다(2026-12-15(화) 대표님). 그 밖의 문장은 해요체로 쓴다. 승인 예외: Home 히어로 슬라이드 제목·설명은 합니다체다. 슬라이드 3번 제목 "우리의 공통 목표는 \"당신의 사업성공\"입니다."(2026-12-08 대표님, "디자인은 수단입니다" 줄 삭제). 히어로 설명 "대표님의 가족을 제외하고, 대표님의 사업 성공을 진심으로 바라는 파트너는 우리입니다."도 합니다체 예외다(2026-12-07 대표님). Home 작업물 카드는 사용성 개선 → 웹/앱 → 상세페이지 순서다(2026-12-17(목) 대표님). Home 히어로 제목과 설명의 행간은 한·영 모두 글자 크기의 1.5배(한글 기준, 2026-12-01 대표님)다. Home 히어로 제목은 PC·태블릿 `display-lg`(48px), 휴대폰 `display-sm`(28px, 좁은 화면은 화면 폭의 6.3%(영어 5.4%)까지 축소)다. 슬라이드 제목은 한 줄 문장이며 굵게 쓴다. 줄바꿈(\n)을 넣으면 마지막 줄만 굵다. 영어 휴대폰에서 둘째 줄이 두 줄로 넘어가면 줄 길이를 균형 있게 나눈다. 짧은 버튼·메뉴·라벨은 간결한 명사나 동사형으로 쓴다.
- 목록과 표의 짧은 구에는 온점을 쓰지 않고 완전한 문장에는 온점을 쓴다. 같은 목록에서는 가능한 한 통일한다.

### 컬러 역할표 (2026-12-09(수) 대표님 지시, 1단계)

2026-12-13(일) 남색 바탕·화이트·실버로 값을 바꿨고 토큰 이름은 그대로다. 아래 코드 횟수는 `src`에서 `var(--colors-…)`로 쓰는 곳의 수다(2026-12-09(수) 확인). Carbon의 Token·Role·Value 구분을 따라 토큰은 역할 이름이고 값은 HEX다. 화면과 컴포넌트에는 HEX를 직접 쓰지 않고 토큰만 쓴다.

| 토큰 | 값 | 역할 | 쓰는 곳 / 쓰지 않는 곳 | 코드 횟수 |
|---|---|---|---|---:|
| `primary` | #FFFFFF | 브랜드·행동 유도 | 흰색(어두운 배경 위 흰 요소, 포인트 색은 두지 않음). 주요 CTA 배경, 선택 테두리, 링크, 포커스 | - |
| `primary-active` | #CFDAE8 | 눌린 상태 | `primary` 버튼을 누르는 동안 | 3 |
| `primary-disabled` | #212C39 | 비활성 버튼 배경 | 비활성 `primary` 버튼 배경만 | 2 |
| `ink` | #FFFFFF | 글자 1순위 | 제목·메뉴·버튼 글자, 선택 언어 | 23 |
| `body` | #BECADA | 글자 2순위 | 일반 본문, 보조 설명 | 6 |
| `body-strong` | #CFDAE8 | 글자 2순위 강화 | `surface-sage` 위 본문(작업물 정보 카드 등) | 4 |
| `muted` | #75859A | 비활성 글자 | 비활성 버튼 글자 / 필수 안내·작업물 메타 글자에는 쓰지 않는다(메타는 `body`) | 1 |
| `hairline` | #364456 | 강한 테두리 | 버튼·칩·선택 상자·표 테두리와 구분선 | 6 |
| `hairline-soft` | #1C2836 | 약한 테두리 | 카드 위쪽 선, 가격 카드 테두리, 목록 구분선 | 7 |
| `image-border` | #253243 | 이미지 테두리 | 작업물 상세 이미지 1px 테두리 | 1 |
| `canvas` | #020A13 | 페이지 기본 배경 | 메인 색(2026-12-13(일) 대표님 지정). 기본 섹션 | 12 |
| `surface-soft` | #101C2A | 표 머리 배경 | 표 머리 등 가벼운 구분 / 새 섹션 배경으로 늘리지 않는다 | 1 |
| `surface-band` | #0A131F | 띠 섹션 배경 | `canvas`와 번갈아 놓는 전체 너비 띠, 가격 카드 | 3 |
| `surface-card` | #16222F | 카드·칩 배경 | 이미지 자리, 배지, 눌린 칩 | 4 |
| `surface-sage` | #111C29 | 정보 카드 배경 | 작업물 정보 카드, 내소개 카드. 위 글자는 `body-strong` | 5 |
| `surface-dark` | #020A13 | 어두운 면 | 히어로, 푸터 | 4 |
| `surface-dark-elevated` | #0C1724 | 어두운 면 위 한 단계 위 | 히어로 보조 버튼 배경 | 1 |
| `on-primary` | #020A13 | `primary` 위 글자·버튼·아이콘 | `primary`·`primary-active` 배경 위(흰색 위 남색 글자) | 13 |
| `on-dark` | #FFFFFF | 어두운 면 위 글자 1순위 | `surface-dark`·`surface-dark-elevated` 위 | 11 |
| `on-dark-soft` | #BECADA | 어두운 면 위 글자 2순위 | 히어로 설명, 푸터, 보조 버튼 테두리 | 4 |
| `on-dark-tint` | #FFFFFF | 어두운 면 위 제목 | 히어로 제목 | 1 |
| `success` | #4AA660 | 성공 상태 | 성공 안내의 **아이콘과 왼쪽 4px 막대**만(이메일 복사 성공). 글자색으로는 쓰지 않는다 | 2 |
| `warning` | #F8C166 | 주의 상태(현재 해당 UI 없음) | 주의 안내가 생기면 아이콘·막대에만. 글자색 금지 | 0 |
| `error` | #EC4E20 | 오류 상태 | 오류 안내의 **아이콘과 왼쪽 4px 막대**만(이메일 복사 실패, 작업물 이미지 불러오기 실패). 글자색으로는 쓰지 않는다 | 2 |
| `glass-surface`·`glass-band` | 푸른 흰색 7%·4% | 유리 면과 띠 | 카드·보조 버튼·문의 띠 / 띠 섹션 | - |
| `glass-border`·`glass-highlight` | 푸른 흰색 18%·14% | 유리 테두리와 윗빛 | 유리 면, 헤더·푸터 경계선 | - |
| `glass-header`·`glass-menu` | 남색 62%·`#0C1724` | 헤더와 휴대폰 메뉴 | 헤더는 흐림과 함께, 펼침 메뉴는 불투명 | - |
| `glow` | 파랑 18% | 배경 빛 | 페이지 뒤 빛, 문의 띠 / 글자에는 쓰지 않는다 | - |

**상태 안내 규칙(2026-12-09(수) 대표님 승인, 안 A):** 성공·오류 안내는 색만으로 전달하지 않는다. 같은 모양의 아이콘(성공 ✓, 오류 !)을 먼저 두고, 글자는 `ink`로 유지하며, 왼쪽 4px 막대와 아이콘에만 `success`·`error`를 쓴다(비글자 대비 3:1 이상이라 통과). 구현은 `.status-message`와 `StatusIcon`이고 안내는 `role="status"`로 읽힌다. 적용 위치는 Contact의 이메일 복사 결과, 작업물 카드와 상세의 이미지 불러오기 실패다. 빈 상태 안내(결과 없음)는 오류가 아니라 중립색을 그대로 쓴다.

**같은 값이어도 합치지 않는다.** 값이 같아도 역할이 다르면 이름을 나눠 둔다. 한쪽 색만 바꿔야 할 때 나머지가 따라 바뀌지 않게 하기 위해서다. 안 쓰던 `muted-soft`, `surface-dark-soft`, `accent-green`, `accent-amber`는 2026-12-11(금) 대표님 지시로 삭제했다. 토큰 이름에는 특정 색 이름을 넣지 않는다.

**글자와 배경 짝(대비율, WCAG 기준 일반 글자 4.5:1 이상, 큰 글자 3:1 이상)**

| 글자 | 배경 | 대비 | 판정 |
|---|---|---:|---|
| `ink` | `canvas` | 19.90 | 통과 |
| `ink` | `surface-band` | 18.65 | 통과 |
| `ink` | `surface-card` | 16.10 | 통과 |
| `ink` | `surface-sage` | 17.19 | 통과 |
| `body` | `canvas` | 11.99 | 통과 |
| `body` | `surface-band` | 11.24 | 통과 |
| `body` | `surface-card` | 9.70 | 통과 |
| `body` | `surface-sage` | 10.35 | 통과 |
| `body-strong` | `surface-sage` | 12.15 | 통과 |
| `primary` | `canvas` | 19.90 | 통과 |
| `primary` | `surface-sage` | 17.19 | 통과 |
| `on-primary` | `primary` | 19.90 | 통과 |
| `on-primary` | `primary-active` | 14.07 | 통과 |
| `primary` | `on-primary` | 19.90 | 통과 |
| `on-dark` | `surface-dark` | 19.90 | 통과 |
| `on-dark-soft` | `surface-dark` | 11.99 | 통과 |
| `on-dark-tint` | `surface-dark` | 19.90 | 통과 |
| `on-dark` | `surface-dark-elevated` | 18.05 | 통과 |
| `on-dark-soft` | `surface-dark-elevated` | 10.87 | 통과 |
| `muted` | `canvas` | 5.29 | 통과하지만 비활성 전용이라 필수 글자에는 쓰지 않는다 |
| `muted` | `primary-disabled` | 3.76 | 비활성 요소는 WCAG 대비 기준 면제 |
| `error` | `canvas` | 5.38 | 통과(아이콘·막대에만 사용) |

테두리와 아이콘은 3:1이 권장이다. `hairline`(1.99)과 `image-border`(1.52)는 장식·구분용이라 의미를 전달하는 유일한 수단으로 쓰지 않는다.

## 6. 컴포넌트·인터랙션

### 공통

- 기본 UI 패턴과 접근성은 Carbon을 따르고 이 문서의 토큰 및 커스텀 규칙을 우선한다.
- 버튼(`.button`)의 모서리는 완전히 둥근 알약 모양 `rounded.pill`이다(2026-12-15(화) 대표님: 알약 메뉴와 어울리게). 입력·선택 상자는 `rounded.md`를 유지한다.
- 버튼·입력의 `box-sizing: border-box`를 적용하고 지정 높이에는 테두리를 포함한다. 여러 줄 콘텐츠는 잘라내지 않고 높이가 늘어나도록 한다.
- 메뉴·브랜드·푸터 링크를 포함한 독립 링크와 컨트롤의 클릭 영역 높이는 40px 이상으로 한다.
- `surface-sage` 배경 위의 본문은 대비 4.5:1을 위해 `body-strong`을 사용한다.
- 기본·활성·비활성·포커스 상태를 제공한다. hover 시 색·그림자는 바꾸지 않는다. 크기는 대표님 승인 예외(2026-11-30)만 허용한다: PC(1024px 이상, 마우스)에서 버튼과 필터 칩은 1.05배("더보기"와 비활성 버튼 제외), 0.2초 전환. `prefers-reduced-motion`이면 움직이지 않는다. 작업물 카드 썸네일은 확대하지 않는다. 두 번째 이미지(`coverHover`, 1600×1000px, `cover-hover.jpg`)가 있는 작업물만 마우스를 올리면 0.2초 동안 그 이미지로 바뀌고(`prefers-reduced-motion`이면 전환 없이 바뀜), 없거나 터치 화면이면 첫 이미지를 그대로 둔다(2026-12-19(토) 대표님).
- 키보드 포커스에는 `interaction.focus-ring`을 사용한다. 링크는 기본적으로 밑줄로 구분하되, 내비게이션·프로젝트 카드 전체 링크처럼 별도 시각적 단서가 있는 경우 예외를 적용한다.
- 실제로 접속할 수 있는 작업물(`siteUrl`)은 카드와 상세의 카테고리 칩 바로 오른쪽에 칩과 같은 높이(28px)의 원형 링크 아이콘(누르는 영역 40px)을 두고 새 탭으로 연다(2026-12-01 대표님). 카드는 썸네일과 글이 각각 상세 화면 링크이고 아이콘은 링크 안에 중첩하지 않는다.
- 프로젝트 카드는 전체 카드 링크로 상세 화면을 연다. 작업물 카드에는 "상세 보기" 문구를 두지 않는다. Home은 목록 아래 가운데에 작업물 페이지로 가는 "더보기"(`button-secondary`)를 둔다(2026-11-29 대표님). 키보드 접근과 명확한 포커스 상태를 제공하며 중첩 링크를 만들지 않는다. 상세 정보가 없는 항목은 숨긴다. 공통 상세 템플릿은 프로젝트 제목·소개, 실제 메타데이터, 순서별 이미지·이미지 그룹·텍스트 블록, 이전/Work 목록/다음 탐색, 문의 CTA로 구성한다. 첫 프로젝트의 이전 링크와 마지막 프로젝트의 다음 링크는 숨기고 공개 프로젝트만 탐색한다. 상세 이미지의 원본 비율과 전체 영역을 보존하며 작은 이미지는 확대하지 않는다. 브라우저 뒤로가기·앞으로가기에서는 방문 기록별 스크롤 위치를 복원하며, 새 페이지로 이동할 때는 맨 위에서 시작한다.
- 모션은 의미 있는 피드백과 전환에만 사용하고 `prefers-reduced-motion`을 존중한다. 불필요한 자동 재생이나 시차 스크롤을 기본값으로 설정하지 않는다.
- Home 등장 모션(2026-12-13(일) 대표님): 첫 화면은 유리 카드 → 라벨 → 제목 → 설명 → 버튼 순서로, 아래 섹션 제목·카드·CTA는 화면에 들어올 때 한 번만 아래에서 올라오며 나타난다. 길이 `layout.motion-duration`(700ms), 이동 `layout.motion-distance`(24px), 순서 간격 `layout.motion-step`(120ms). `prefers-reduced-motion`이면 모션 없이 처음부터 보인다. 작업물(도구줄·카드)과 디자이너(섹션 제목·사진·프로필 줄·흐름·CTA)에도 같은 등장 모션을 쓰고, 작업물 상세는 읽기를 방해하지 않도록 넣지 않는다.

### 프로젝트 카드와 미디어

- 카드에는 대표 이미지, 프로젝트명, 유형(UX/UI 또는 UI Design), 필요한 범위에서 역할·설명·기간을 표시한다. 없는 정보는 채우지 않는다.
- 대표 이미지는 프로젝트의 실제 산출물을 중심으로 구성한다. 썸네일에 지나치게 많은 텍스트를 겹치지 않는다.
- 상세 페이지의 긴 이미지, 리서치 도표, 전후 비교 화면은 작은 카드보다 충분히 넓게 표시한다.
- 작업물 카드 썸네일은 검정 3%를 덮어(`brightness(0.97)`) 흰 작업물도 배경과 구분한다. 상세 이미지에는 적용하지 않는다(2026-11-29 대표님).
- 이미지를 불러오지 못하면 레이아웃을 유지하고 안내 문구를 표시한다.

### Filter Chip / 정렬
- 작업한 달이 같은 작업물은 사용성 개선 → 웹/앱 디자인 → 상세페이지 디자인 순서로 나열한다(최신순·오래된순 모두, 2026-12-17(목) 대표님).
- "브랜드 성공요인 분석 케이스스터디 - 조선미녀"는 최신순·오래된순·모든 칩에서 항상 맨 뒤에 둔다(2026-12-08 대표님 지시). `portfolio.json`의 `pinLast: true`(+ `order: 999`)이며, 이전·다음 작업물 순서에서도 마지막이다. 비슷한 글을 더 올리면 같은 값을 쓴다.

- Work의 프로젝트 유형 필터는 Filter Chip(하나만 선택), 정렬은 Select를 사용한다. 두 컨트롤의 높이는 40px로 맞춘다. 선택 칩은 `primary`(흰색) 2px 두께로 보이는 테두리로 표시한다.
- 필터·정렬 값은 주소에 남기며, 바꿀 때 스크롤 위치를 유지한다. 결과가 없으면 안내 문구와 '전체 보기'를 표시한다.
- 필터가 가로 영역을 넘으면 한 줄 가로 스크롤한다.

### 상태·페이지별 배치

- Empty State와 Error State를 구분한다. 예: '표시할 프로젝트가 없어요.' / '프로젝트를 불러오지 못했어요.'
- 사이트 이름은 "Needesignlab"이다(메뉴·푸터·탭 제목). 개인 이름은 디자이너 페이지에만 둔다(2026-12-13(일) 대표님).
- 푸터(2026-11-30 대표님): 가운데 정렬. 한국어 이메일, 저작권 표기를 줄바꿈 없이 한 줄에 둔다(앞의 "Needesignlab" 이름은 저작권 표기와 겹쳐 2026-12-19(토) 대표님 요청으로 뺐다)(간격 `spacing.md`, 휴대폰은 `spacing.xs`와 `label-sm` 글자 크기). 대표 문구와 디자이너 설명은 2026-12-17(목) 대표님 요청으로 삭제했다. 이메일 링크는 보이는 높이는 글자만큼, 누르는 영역은 40px다. 메뉴 링크는 넣지 않는다.
- 작업물 상세(2026-11-30 대표님): PC(1024px 이상)는 2열로, 왼쪽 `project-detail-side`(320px) 패널에 칩·제목·정보 카드·보충 설명·이미지 확대 안내 문구를 이 순서로 담고(긴 소개 글이 있는 작업물은 보충 설명 자리에 그 글을 넣고 목록 카드에는 한 줄 요약을 쓴다) 오른쪽에 본문(이미지)을 표시한다. 정보 카드의 위아래 바깥 여백은 같은 `spacing.lg`(24px)다. 글자는 왼쪽, 이미지는 오른쪽에 모은다. 패널은 스크롤해도 헤더 아래에 고정하고, 화면이 낮으면 패널 안에서 스크롤한다. 1024px 미만은 1열이며 고정하지 않는다. 문의 영역과 푸터는 2열 밖의 전체 폭이다. 본문과 문의 영역 사이(작업물 목록은 목록과 푸터 사이도 같은 값)는 PC `spacing.detail-end`(300px), 태블릿 `spacing.detail-end-tablet`(200px), 휴대폰 `spacing.detail-end-mobile`(144px)다(2026-11-30 대표님).
- Contact의 연락 방법은 가운데 정렬한다. Contact 이메일 복사 버튼은 `button-secondary`, 연락 링크는 `text-link`, 연락 방법 제목은 언어별 `title-md` 토큰을 적용한다. 복사 중 비활성 상태와 성공·실패 안내를 제공한다.

## 7. 구현 및 확인

- 토큰을 고치면 `node scripts/sync-design-tokens.mjs`를 실행해 CSS에 반영한다.
- 반복해 쓰는 치수는 토큰을 쓴다(2026-12-13(일) 대표님 지시로 적용): 헤더 높이 `layout.header-height`(64px), 컨트롤 높이·클릭 영역 `layout.control-height`(40px), 칩 높이 `layout.chip-height`(28px), 언어 전환 글자 `label-sm`(12px). 작업물 본문 표 글자는 `body-sm`(14px)이다.
- 토큰을 쓰지 않는 값: 1~4px 선, 아이콘·점·번호 원 크기, 진행 단계 연결선 위치, 한 곳에서만 쓰는 너비(사진 560px, 이력 왼쪽 열 120px, 가격 라벨 열 112px 등), 전환 시간, 투명도, 화면 분기점(미디어 쿼리는 CSS 변수를 못 쓴다), 히어로 버튼의 터치 영역 44px.
- 주소는 HashRouter를 쓴다.
- 자동 검사: `npm run build`, `node scripts/test-work-and-analytics.mjs`, `node scripts/test-project-details.mjs`. 화면 검수는 공통 검수표를 따른다.

## 8. 통합 디자인 토큰

아래 YAML은 이 Markdown 안에 포함된 토큰 정의다. 기존 레시피 파일의 공통 값은 그대로 유지하고, 레시피 전용 항목은 제거했으며 프로젝트 관련 토큰을 추가했다. 새 디자인이 확정되기 전에는 색상·폰트·간격의 수치를 임의로 변경하지 않는다.

```yaml
version: 1
name: portfolio-design-system
description:
  Editorial bilingual UX/UI and visual design portfolio. Business problem-solving and project evidence
  lead. All rules and tokens live in this Markdown file.
colors:
  primary: "#FFFFFF"
  primary-active: "#CFDAE8"
  primary-disabled: "#212C39"
  ink: "#FFFFFF"
  body: "#BECADA"
  body-strong: "#CFDAE8"
  muted: "#75859A"
  hairline: "#364456"
  hairline-soft: "#1C2836"
  highlight: "#BCD6F5"
  on-highlight: "#020A13"
  image-border: "#253243"
  canvas: "#020A13"
  surface-soft: "#101C2A"
  surface-band: "#0A131F"
  surface-card: "#16222F"
  surface-sage: "#111C29"
  surface-dark: "#020A13"
  surface-dark-elevated: "#0C1724"
  on-primary: "#020A13"
  on-dark: "#FFFFFF"
  on-dark-soft: "#BECADA"
  on-dark-tint: "#FFFFFF"
  success: "#4AA660"
  warning: "#F8C166"
  error: "#EC4E20"
  glass-surface: "rgba(160, 195, 240, 0.07)"
  glass-band: "rgba(160, 195, 240, 0.04)"
  glass-border: "rgba(160, 195, 240, 0.18)"
  glass-highlight: "rgba(160, 195, 240, 0.14)"
  glass-header: "rgba(2, 10, 19, 0.62)"
  glass-menu: "#0C1724"
  glow: "rgba(90, 125, 175, 0.16)"
typography:
  display-xl-mobile:
    extends: "{typography.display-xl}"
    fontSize: 32px
  display-xl:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: -1.5px
  display-lg:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -1px
  display-md:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: -0.5px
  display-sm:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.3px
  write-up-title:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0
  title-md:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  title-sm:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-md:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  body-sm:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0
  caption:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  caption-uppercase:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 1.5px
  numeric:
    fontFamily: Inter, sans-serif
    fontVariantNumeric: tabular-nums
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  button:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
  nav-link:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  label-sm:
    fontSize: 12px
typography-kr:
  display-xl-mobile:
    extends: "{typography-kr.display-xl}"
    fontSize: 32px
  display-xl:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 64px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.04em
  display-lg:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 48px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.04em
  display-md:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.04em
  display-sm:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.04em
  write-up-title:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 28px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.04em
  title-lg:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.04em
  title-md:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 18px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.04em
  title-sm:
    fontFamily: Pretendard, Inter, sans-serif
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: -0.04em
  body-md:
    fontFamily: Pretendard, sans-serif
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.04em
  body-sm:
    fontFamily: Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: -0.04em
  caption:
    fontFamily: Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.04em
  caption-uppercase:
    fontFamily: Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.04em
  button:
    fontFamily: Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.04em
  nav-link:
    fontFamily: Pretendard, sans-serif
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.04em
  label-sm:
    fontSize: 12px
rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
  xxl: 24px
  pill: 9999px
  full: 9999px
spacing:
  xxs: 4px
  xs: 8px
  sm: 12px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  section: 128px
  section-end: 160px
  detail-end: 300px
  detail-end-tablet: 200px
  detail-end-mobile: 144px
  cta: 64px
font-substitutions:
  display:
    languages:
      - en
      - ko
    applies-to:
      - typography.display-*
      - typography-kr.display-*
    preferred: Pretendard
    fallback: Inter / sans-serif
    font-weight: 400
    font-synthesis: none
    webfont-url: https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard-dynamic-subset.min.css
    source: https://github.com/orioncactus/pretendard
layout:
  content-max: 1120px
  gutter-mobile: 16px
  gutter-tablet: 24px
  gutter-desktop: 32px
  mobile-below: 768px
  desktop-from: 1024px
  wide-above: 1440px
  project-columns-mobile: 1
  project-columns-tablet: 2
  project-columns-desktop: 3
  process-columns-desktop: 4
  project-detail-content-max: 1200px
  project-detail-side: 320px
  reading-content-max: 760px
  write-up-content-max: 724px
  service-card-min-height: 186px
  wide-table-min-width: 640px
  slide-table-min-width: 1224px
  header-height: 64px
  control-height: 40px
  chip-height: 28px
  glass-blur: 16px
  hero-height: 725px
  hero-height-mobile: 517px
  hero-card-blur: 16px
  motion-duration: 700ms
  motion-distance: 24px
  motion-step: 120ms
  hero-card-padding-block: 123px
  hero-card-padding-block-mobile: 69px
interaction:
  border-width: 1px
  focus-ring: 0 0 0 3px color-mix(in srgb, {colors.primary} 15%, transparent)
  focus-border: "{colors.primary}"
  hover: unchanged
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography:
      en: "{typography.button}"
      ko: "{typography-kr.button}"
    rounded: "{rounded.pill}"
    padding: 0 20px
    height: 40px
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.pill}"
  button-primary-disabled:
    backgroundColor: "{colors.primary-disabled}"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.button}"
      ko: "{typography-kr.button}"
    rounded: "{rounded.pill}"
    padding: 0 20px
    height: 40px
  button-primary-on-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: 40px
  button-secondary-on-dark:
    backgroundColor: "{colors.surface-dark-elevated}"
    textColor: "{colors.on-dark}"
    typography:
      en: "{typography.button}"
      ko: "{typography-kr.button}"
    rounded: "{rounded.pill}"
    padding: 0 20px
    height: 40px
  button-text-link:
    backgroundColor: transparent
    textColor: "{colors.ink}"
    typography:
      en: "{typography.button}"
      ko: "{typography-kr.button}"
  text-link:
    backgroundColor: transparent
    textColor: "{colors.primary}"
    typography:
      en: "{typography.body-md}"
      ko: "{typography-kr.body-md}"
  top-nav:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.nav-link}"
      ko: "{typography-kr.nav-link}"
    height: 64px
  hero-band:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
    typography:
      en: "{typography.display-xl}"
      ko: "{typography-kr.display-xl}"
    paddingBlock: "{spacing.section}"
  badge-pill:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.caption}"
      ko: "{typography-kr.caption}"
    rounded: "{rounded.pill}"
    padding: 4px 12px
  cta-band-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography:
      en: "{typography.display-sm}"
      ko: "{typography-kr.display-sm}"
    rounded: "{rounded.lg}"
    paddingBlock: "{spacing.cta}"
    paddingInline: "{layout.gutter-desktop}"
  footer:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark-soft}"
    typography:
      en: "{typography.body-sm}"
      ko: "{typography-kr.body-sm}"
    paddingBlock: "{spacing.cta}"
    paddingInline: "{layout.gutter-desktop}"
  project-card:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.title-md}"
      ko: "{typography-kr.title-md}"
    rounded: "{rounded.lg}"
    padding: "0"
  project-media:
    backgroundColor: "{colors.surface-card}"
    rounded: "{rounded.lg}"
  project-meta:
    textColor: "{colors.body}"
    typography:
      en: "{typography.caption}"
      ko: "{typography-kr.caption}"
  category-filter:
    backgroundColor: transparent
    textColor: "{colors.body}"
    typography:
      en: "{typography.nav-link}"
      ko: "{typography-kr.nav-link}"
    selectedTextColor: "{colors.primary}"
```
