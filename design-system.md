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
- **스타일:** 미니멀하고 세련된 에디토리얼. 과도한 카드형 대시보드, 장식용 차트, 의미 없는 통계 수치, 무분별한 애니메이션을 피한다.
- **핵심 시각 자료:** 실제 프로젝트의 화면, 프로토타입, 디자인 산출물, 리서치 증거 및 비교 이미지. 원본이 없는 결과물을 실제 수행 사례처럼 생성하지 않는다.
- **정보 위계:** 프로젝트의 맥락·문제·역할·접근법·결과가 먼저 이해되도록 한다. 프로젝트 이미지와 설명은 서로 보완하며, 모든 프로젝트를 같은 틀에 억지로 맞추지 않는다.
- **두 가지 프로젝트 유형:** UX/UI 케이스 스터디는 사고 과정과 검증을, UI 디자인 쇼케이스는 시각적 결과물과 디자인 의도를 우선한다.
- 배경은 기존 `canvas`·`surface-*` 토큰과 여백으로 구분한다. 기존 포레스트 그린은 행동 유도와 제한된 강조에 사용한다. 베이지·크림 위주의 새 테마로 임의 변경하지 않는다.
- 그림자는 기본적으로 사용하지 않으며, 필요하면 명시적으로 예외를 승인한다.

## 3. 정보 구조 및 페이지

- **Home (`/`):** 전문성 소개, 대표 프로젝트, 일하는 방식/핵심 역량, 문의 CTA. 확정되지 않은 카피나 프로젝트 성과를 임의로 기입하지 않는다.
- **Work (`/work`):** 프로젝트 목록. UX/UI와 UI 디자인 유형을 명확하게 구분한다. 유형 필터(전체 / UX/UI / UI Design)와 정렬(추천순 / 최신순 / 오래된순)을 제공한다. 검색·무한 스크롤은 만들지 않는다.
- **Project Detail (`/work/:slug`):** 프로젝트별 상세. 모든 프로젝트는 고유 URL을 가진다.
- **About (`/about`):** 소개, 전문 분야, 경력, 업무 방식, 이력서 다운로드 또는 열람(실제 파일이 제공된 경우에만).
- **Contact (`/contact`):** 문의 방법과 프로젝트 상담 유도. 실제 연락처·이메일·링크가 제공된 경우에만 노출한다.
- 한국어 메뉴는 홈 / 작업물 / 내소개 / 고민 보내기(Instagram 새 탭), 영어 메뉴는 Home / Work / About / Contact로 한다. 한국어 화면에서는 '프로젝트' 대신 '작업물'(행위를 뜻하면 '작업')을 쓴다.
- 상세 이미지를 누르면 원본을 새 탭에서 연다.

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
- 히어로의 제목·설명·버튼은 가운데 정렬한다.
- 히어로 배경은 화면 전체 너비를 채우고 내용은 1120px 컨테이너를 유지한다. `public/images/hero-background.jpg`를 `cover`로 깔고 `surface-dark` 88% 오버레이를 씌운다(2026-11-29 대표님 지시). 제목 `on-dark`, 설명 `on-dark-soft`, 주 버튼 `button-primary-on-dark`(흰색), 보조 버튼 `button-secondary-on-dark`에 `on-dark-soft` 테두리, 포커스 테두리 `on-dark`. 이미지는 장식이며 경로는 Vite base를 따른다.
- 섹션은 구분선 없이 배경색으로 나눈다. 흰색(`canvas`) → 연한 띠(`surface-band`, 화면 전체 너비) → 흰색 순서로 번갈아 놓고, 각 섹션의 위아래 여백은 PC·태블릿 `spacing.section`(128px), 모바일 `spacing.cta`(64px)다. 모든 페이지에서 마지막 요소와 푸터 사이는 `spacing.section-end`(160px)다(2026-11-29 대표님).
- Home은 히어로 → 대표 작업물 → 제공 서비스 → 업무 접근 방식 → 문의 순서다. 제공 서비스 카드는 서비스 이름만 3칸(상세페이지 디자인·웹사이트 제작·모바일 앱 제작)으로 보여준다. 대표 작업물·제공 서비스·업무 접근 방식 영역은 제목을 위에, 설명 카피를 아래에 배치하고 두 요소 모두 가운데 정렬한다. 제목과 카피 사이 간격은 `spacing.md`(16px), 카피 최대 너비는 `layout.reading-content-max`(760px)를 사용하며 모든 화면 크기에서 동일한 정렬을 유지한다.
- 헤더는 기본 64px, 데스크톱에서 메뉴와 언어 전환을 표시하고 모바일에서는 접이식 메뉴를 제공한다. Escape로 닫을 경우 메뉴 버튼으로 포커스를 복귀시킨다.
- 헤더의 "고민 보내기"(영어 "Contact")는 가장 중요한 메뉴라 `button-primary`로 표시한다. 모바일에서는 이 버튼을 "메뉴" 버튼 옆에 항상 보이고 접히는 메뉴 안에는 넣지 않는다. 언어 전환은 테두리·배경 없는 텍스트 버튼이며 글자 굵기는 다른 메뉴와 같고, 선택된 언어는 `ink` 색과 2px 밑줄로 표시한다(2026-11-29 대표님).
- 대표 프로젝트 그리드는 모바일(768px 미만) 1열, 태블릿(768px 이상 1024px 미만) 2열, PC(1024px 이상) 3열로 표시한다. PC에서는 대표 프로젝트 카드 3개가 한 줄에 들어가 한눈에 비교할 수 있도록 한다.
- 업무 접근 방식 카드는 모바일 1열, 태블릿 2열, PC(1024px 이상) 4열로 표시해 네 단계를 한 줄에서 비교할 수 있도록 한다. 카드 배경은 기존 연한 녹색 `colors.surface-sage`(#DEE3E1), 패딩은 `spacing.lg`, 모서리는 `rounded.lg`를 사용한다.
- 배경이 있는 카드(제공 서비스, 내소개, 작업물 정보)의 안쪽 여백은 PC·태블릿 `spacing.xxl`(48px), 모바일 `spacing.xl`(32px)이고 작업물 정보 카드의 좌우는 `spacing.xl`이다. 배경은 `surface-sage`, 모서리는 `rounded.lg`다. 예외: Home "업무 접근 방식" 카드는 `spacing.lg`(24px)를 유지한다(2026-11-29 대표님). 카드 안 텍스트 링크는 글자 높이만 차지하고 누르는 영역은 40px로 넓힌다. 카드 사이 간격은 `spacing.md`(16px), 배경 상자가 없는 작업물 카드 목록은 `spacing.lg`(24px)다.
- About은 소개(가운데 정렬)·경력과 작업 경험·작업 진행 프로세스·교육·문의 섹션으로 구성한다(2026-11-29 대표님). 본문 섹션은 공통 1120px 컨테이너와 가운데 정렬된 제목·설명, 번갈아 놓는 배경색을 사용한다. 카드는 데스크톱·태블릿 2열, 모바일 1열이며 위의 카드 여백을 따른다. 작업 진행 프로세스는 번호가 있는 진행 다이어그램으로 1024px 이상은 가로 한 줄, 그 아래는 세로로 놓는다. 하단 문의는 홈과 같은 가운데 정렬된 `cta-band-primary`로 표시한다.
- 하단 문의 CTA 카드(고민만 적어주세요. 어떻게 개선하면 좋을지 정리해드릴게요.)의 제목·카피·버튼도 가운데 정렬한다.
- 이미지는 원본 종횡비를 보존한다. 화면이 잘려 중요한 정보가 사라지지 않도록 프로젝트 썸네일과 상세 이미지에 서로 다른 `object-fit` 정책을 적용할 수 있다.
- 고해상도 이미지에 적절한 포맷·반응형 크기·지연 로딩을 적용한다. 첫 화면의 핵심 이미지는 우선 로딩한다.

## 5. 컬러·타이포그래피·언어

- 색상값은 YAML `colors`를 단일 기준으로 사용한다. `primary`는 주요 CTA와 선택 상태에 제한적으로 사용한다.
- 한글과 영문은 독립된 타이포그래피 체계다. `ko`는 `typography-kr`, `en`은 `typography`에서 동일 역할의 토큰 전체를 선택한다. 글꼴만 교체하지 않고 크기·굵기·행간·자간을 함께 교체한다.
- 디스플레이 제목은 두 언어 모두 Pretendard(굵기 400), 한국어 본문/메뉴는 Pretendard, 영어 본문/메뉴는 StyreneB → Inter 폴백을 사용한다. 웹폰트 로딩을 확인한다. StyreneB는 사용권과 파일이 준비되지 않으면 Inter를 사용한다.
- 텍스트 최소 크기는 14px이다. 작은 화면에서는 글자를 더 줄이기보다 줄바꿈·여백·배치를 조정한다.
- 하나의 텍스트 요소에 숫자와 영문이 섞여 있어도 해당 요소의 주 언어 토큰을 사용한다. 독립된 언어별 문구에는 명시적인 `lang`을 지정한다.
- 숫자 비교 표나 프로젝트 성과 지표에는 필요한 경우 `typography.numeric`과 `tabular-nums`를 적용한다. 모든 숫자를 별도 폰트로 바꾸지 않는다.
- 한국어·영어 콘텐츠는 각각 관리하고 전환 시 동일 프로젝트와 가능하면 동일 페이지 맥락을 유지한다. 미번역 문구를 번역된 것처럼 표시하지 않는다.
- 문장은 해요체로 쓴다. 승인 예외: Home 히어로 제목 "손님이 왜 그냥 나가는지 살펴봅니다"(2026-11-29 대표님). 짧은 버튼·메뉴·라벨은 간결한 명사나 동사형으로 쓴다.
- 목록과 표의 짧은 구에는 온점을 쓰지 않고 완전한 문장에는 온점을 쓴다. 같은 목록에서는 가능한 한 통일한다.

## 6. 컴포넌트·인터랙션

### 공통

- 기본 UI 패턴과 접근성은 Carbon을 따르고 이 문서의 토큰 및 커스텀 규칙을 우선한다.
- 버튼·입력의 `box-sizing: border-box`를 적용하고 지정 높이에는 테두리를 포함한다. 여러 줄 콘텐츠는 잘라내지 않고 높이가 늘어나도록 한다.
- 메뉴·브랜드·푸터 링크를 포함한 독립 링크와 컨트롤의 클릭 영역 높이는 40px 이상으로 한다.
- `surface-sage` 배경 위의 본문은 대비 4.5:1을 위해 `body-strong`을 사용한다.
- 기본·활성·비활성·포커스 상태를 제공한다. 기존 정책대로 hover 시 색·크기·그림자를 임의로 변경하지 않는다.
- 키보드 포커스에는 `interaction.focus-ring`을 사용한다. 링크는 기본적으로 밑줄로 구분하되, 내비게이션·프로젝트 카드 전체 링크처럼 별도 시각적 단서가 있는 경우 예외를 적용한다.
- 프로젝트 카드는 전체 카드 링크로 상세 화면을 연다. 키보드 접근과 명확한 포커스 상태를 제공하며 중첩 링크를 만들지 않는다. 상세 정보가 없는 항목은 숨긴다. 공통 상세 템플릿은 프로젝트 제목·소개, 실제 메타데이터, 순서별 이미지·이미지 그룹·텍스트 블록, 이전/Work 목록/다음 탐색, 문의 CTA로 구성한다. 첫 프로젝트의 이전 링크와 마지막 프로젝트의 다음 링크는 숨기고 공개 프로젝트만 탐색한다. 상세 이미지의 원본 비율과 전체 영역을 보존하며 작은 이미지는 확대하지 않는다. 브라우저 뒤로가기·앞으로가기에서는 방문 기록별 스크롤 위치를 복원하며, 새 페이지로 이동할 때는 맨 위에서 시작한다.
- 모션은 의미 있는 피드백과 전환에만 사용하고 `prefers-reduced-motion`을 존중한다. 불필요한 자동 재생이나 시차 스크롤을 기본값으로 설정하지 않는다.

### 프로젝트 카드와 미디어

- 카드에는 대표 이미지, 프로젝트명, 유형(UX/UI 또는 UI Design), 필요한 범위에서 역할·설명·기간을 표시한다. 없는 정보는 채우지 않는다.
- 대표 이미지는 프로젝트의 실제 산출물을 중심으로 구성한다. 썸네일에 지나치게 많은 텍스트를 겹치지 않는다.
- 상세 페이지의 긴 이미지, 리서치 도표, 전후 비교 화면은 작은 카드보다 충분히 넓게 표시한다.
- 작업물 카드 썸네일은 검정 3%를 덮어(`brightness(0.97)`) 흰 작업물도 배경과 구분한다. 상세 이미지에는 적용하지 않는다(2026-11-29 대표님).
- 이미지를 불러오지 못하면 레이아웃을 유지하고 안내 문구를 표시한다.

### Filter Chip / 정렬

- Work의 프로젝트 유형 필터는 Filter Chip(하나만 선택), 정렬은 Select를 사용한다. 두 컨트롤의 높이는 40px로 맞춘다. 선택 칩은 `primary` 글자색과 2px 두께로 보이는 테두리로 표시한다.
- 필터·정렬 값은 주소에 남기며, 바꿀 때 스크롤 위치를 유지한다. 결과가 없으면 안내 문구와 '전체 보기'를 표시한다.
- 필터가 가로 영역을 넘으면 한 줄 가로 스크롤한다.

### 상태·페이지별 배치

- Empty State와 Error State를 구분한다. 예: '표시할 프로젝트가 없어요.' / '프로젝트를 불러오지 못했어요.'
- 작업물 정보 카드는 PC(1024px 이상)에서 항목 수만큼 같은 너비로 한 줄에, 태블릿은 2열(홀수 마지막 칸은 전체 폭), 모바일은 1열로 놓는다.
- Work와 Contact의 페이지 제목·안내 카피는 위아래로 배치하고 가운데 정렬한다. Contact의 연락 방법도 제목과 같은 가운데 축에 맞춘다. Contact 이메일 복사 버튼은 `button-secondary`, 연락 링크는 `text-link`, 연락 방법 제목은 언어별 `title-md` 토큰을 적용한다. 복사 중 비활성 상태와 성공·실패 안내를 제공한다.

## 7. 구현 및 확인

- 토큰을 고치면 `node scripts/sync-design-tokens.mjs`를 실행해 CSS에 반영한다.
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
  primary: "#255A46"
  primary-active: "#1E4A39"
  primary-disabled: "#CBD4D2"
  ink: "#122B22"
  body: "#596B64"
  body-strong: "#364B43"
  muted: "#899591"
  muted-soft: "#ACB5B2"
  hairline: "#CBD4D2"
  hairline-soft: "#E5EAE9"
  canvas: "#FFFFFF"
  surface-soft: "#F6F5F1"
  surface-band: "#F4F6F5"
  surface-card: "#E9EBE8"
  surface-sage: "#DEE3E1"
  surface-dark: "#0D1F19"
  surface-dark-elevated: "#132D23"
  surface-dark-soft: "#10261D"
  on-primary: "#FFFFFF"
  on-dark: "#FFFFFF"
  on-dark-soft: "#B7DBBF"
  accent-green: "#4AA660"
  accent-amber: "#F8C166"
  success: "#4AA660"
  warning: "#F8C166"
  error: "#EC4E20"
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
  title-lg:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: 0
  title-md:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0
  title-sm:
    fontFamily: StyreneB, Inter, sans-serif
    fontSize: 16px
    fontWeight: 500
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
  title-lg:
    fontFamily: Pretendard, sans-serif
    fontSize: 22px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.04em
  title-md:
    fontFamily: Pretendard, sans-serif
    fontSize: 18px
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: -0.04em
  title-sm:
    fontFamily: Pretendard, sans-serif
    fontSize: 16px
    fontWeight: 500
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
rounded:
  xs: 4px
  sm: 6px
  md: 8px
  lg: 12px
  xl: 16px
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
  reading-content-max: 760px
interaction:
  border-width: 1px
  focus-ring: 0 0 0 3px rgba(37, 90, 70, 0.15)
  focus-border: "{colors.primary}"
  hover: unchanged
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography:
      en: "{typography.button}"
      ko: "{typography-kr.button}"
    rounded: "{rounded.md}"
    padding: 0 20px
    height: 40px
  button-primary-active:
    backgroundColor: "{colors.primary-active}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
  button-primary-disabled:
    backgroundColor: "{colors.primary-disabled}"
    textColor: "{colors.muted}"
    rounded: "{rounded.md}"
  button-secondary:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.button}"
      ko: "{typography-kr.button}"
    rounded: "{rounded.md}"
    padding: 0 20px
    height: 40px
  button-primary-on-dark:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: 40px
  button-secondary-on-dark:
    backgroundColor: "{colors.surface-dark-elevated}"
    textColor: "{colors.on-dark}"
    typography:
      en: "{typography.button}"
      ko: "{typography-kr.button}"
    rounded: "{rounded.md}"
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
    textColor: "{colors.muted}"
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
