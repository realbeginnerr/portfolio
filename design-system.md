# Portfolio — 디자인 가이드 및 통합 토큰

> 적용 대상: React + Vite + TypeScript 기반 개인 UX/UI·UI 디자인 포트폴리오. GitHub Pages 정적 배포 예정.
>
> 이 문서는 첨부된 T's Recipe 디자인 시스템을 포트폴리오 용도로 개정한 초안이다. 기존 컬러·타이포그래피·간격·기본 UI 토큰은 유지한다. 디자인 방향 및 콘텐츠 정책은 새로운 목적에 맞게 변경한다.

## 1. 문서 운영 원칙

- 이 Markdown 파일 하나가 사이트의 디자인 기준이다. 설명과 하단 YAML 토큰을 함께 사용한다. 별도 토큰 YAML은 필요하지 않다.
- Carbon Design System을 컴포넌트 정의·접근성·일반 UX 패턴의 기본 기준으로 삼고, 이 문서에 명시된 사이트별 커스텀 정책을 우선한다. Carbon 전체 내용을 중복 기록하지 않는다.
- `{colors.primary}` 등의 참조는 이 문서 내 YAML을 가리키며 화면에 문자열로 출력하지 않는다. `extends`는 원본 토큰을 상속한 뒤 지정된 속성만 덮어쓴다.
- 모든 컴포넌트를 화면마다 사용하는 것은 아니다. 사용자 과업과 콘텐츠에 필요한 패턴만 사용한다.
- 이미 승인된 콘텐츠, 프로젝트 성과 수치, 이미지, 링크 및 섹션 순서는 디자인 수정만을 이유로 임의 변경하지 않는다. 실제로 확인되지 않은 성과·고객사·테스트 결과를 만들어내지 않는다.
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
- **Work (`/work`):** 프로젝트 목록. UX/UI와 UI 디자인 유형을 명확하게 구분한다. 프로젝트 수가 적은 초기에는 검색·복잡한 정렬·무한 스크롤을 만들지 않는다.
- **Project Detail (`/work/:slug`):** 프로젝트별 상세. 모든 프로젝트는 고유 URL을 가진다.
- **About (`/about`):** 소개, 전문 분야, 경력, 업무 방식, 이력서 다운로드 또는 열람(실제 파일이 제공된 경우에만).
- **Contact (`/contact`):** 문의 방법과 프로젝트 상담 유도. 실제 연락처·이메일·링크가 제공된 경우에만 노출한다.
- 메뉴는 Home / Work / About / Contact를 기본으로 하며 한국어/영어 표시 전환을 지원한다. 이 구조는 초기 기본안이며 실제 디자인 확정 시 변경 가능하다.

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
- 섹션 간격은 `spacing.section`을 한 번만 적용하고 인접 섹션의 패딩으로 중복 계산하지 않는다.
- Home의 제공 서비스·대표 프로젝트·업무 접근 방식·경력과 전문성 영역은 제목을 위에, 설명 카피를 아래에 배치하고 두 요소 모두 가운데 정렬한다. 제목과 카피 사이 간격은 `spacing.md`(16px), 카피 최대 너비는 `layout.reading-content-max`(760px)를 사용하며 모든 화면 크기에서 동일한 정렬을 유지한다.
- 헤더는 기본 64px, 데스크톱에서 메뉴와 언어 전환을 표시하고 모바일에서는 접이식 메뉴를 제공한다. Escape로 닫을 경우 메뉴 버튼으로 포커스를 복귀시킨다.
- 대표 프로젝트 그리드는 모바일(768px 미만) 1열, 태블릿(768px 이상 1024px 미만) 2열, PC(1024px 이상) 3열로 표시한다. PC에서는 대표 프로젝트 카드 3개가 한 줄에 들어가 한눈에 비교할 수 있도록 한다.
- 업무 접근 방식 카드는 모바일 1열, 태블릿 2열, PC(1024px 이상) 4열로 표시해 네 단계를 한 줄에서 비교할 수 있도록 한다. 카드 배경은 기존 연한 녹색 `colors.surface-sage`(#DEE3E1), 패딩은 `spacing.lg`, 모서리는 `rounded.lg`를 사용한다.
- 제공 서비스 및 경력과 전문성 카드도 업무 접근 방식 카드와 동일한 `colors.surface-sage`(#DEE3E1) 배경, `spacing.lg` 패딩, `rounded.lg` 모서리를 사용한다. 기존 열 배치는 유지한다.
- 이미지는 원본 종횡비를 보존한다. 화면이 잘려 중요한 정보가 사라지지 않도록 프로젝트 썸네일과 상세 이미지에 서로 다른 `object-fit` 정책을 적용할 수 있다.
- 이미지 위 텍스트를 배치할 때는 실제 대비를 확인한다. 일반 텍스트 최소 4.5:1, 큰 텍스트 최소 3:1을 목표로 한다.
- 고해상도 이미지에 적절한 포맷·반응형 크기·지연 로딩을 적용한다. 첫 화면의 핵심 이미지는 우선 로딩한다.

## 5. 컬러·타이포그래피·언어

- 색상값은 YAML `colors`를 단일 기준으로 사용한다. `primary`는 주요 CTA와 선택 상태에 제한적으로 사용한다.
- 한글과 영문은 독립된 타이포그래피 체계다. `ko`는 `typography-kr`, `en`은 `typography`에서 동일 역할의 토큰 전체를 선택한다. 글꼴만 교체하지 않고 크기·굵기·행간·자간을 함께 교체한다.
- 디스플레이 제목은 두 언어 모두 Pretendard(굵기 400), 한국어 본문/메뉴는 Pretendard, 영어 본문/메뉴는 StyreneB → Inter 폴백을 사용한다. 웹폰트 로딩을 확인한다. StyreneB는 사용권과 파일이 준비되지 않으면 Inter를 사용한다.
- 텍스트 최소 크기는 14px이다. 작은 화면에서는 글자를 더 줄이기보다 줄바꿈·여백·배치를 조정한다.
- 하나의 텍스트 요소에 숫자와 영문이 섞여 있어도 해당 요소의 주 언어 토큰을 사용한다. 독립된 언어별 문구에는 명시적인 `lang`을 지정한다.
- 숫자 비교 표나 프로젝트 성과 지표에는 필요한 경우 `typography.numeric`과 `tabular-nums`를 적용한다. 모든 숫자를 별도 폰트로 바꾸지 않는다.
- 한국어·영어 콘텐츠는 각각 관리하고 전환 시 동일 프로젝트와 가능하면 동일 페이지 맥락을 유지한다. 미번역 문구를 번역된 것처럼 표시하지 않는다.
- UI 카피의 기본 Voice/Tone은 Carbon Content Guidelines를 따른다. 한국어 설명형 UI 카피는 해요체를 기본으로 하되 프로젝트 본문과 이력서는 편집 목적에 맞는 일관된 문체를 사용할 수 있다. 짧은 버튼·메뉴·라벨은 간결한 명사나 동사형으로 쓴다.
- 목록과 표의 짧은 구에는 온점을 쓰지 않고 완전한 문장에는 온점을 쓴다. 같은 목록에서는 가능한 한 통일한다.

## 6. 컴포넌트·인터랙션

### 공통

- 기본 UI 패턴과 접근성은 Carbon을 따르고 이 문서의 토큰 및 커스텀 규칙을 우선한다.
- 버튼·입력의 `box-sizing: border-box`를 적용하고 지정 높이에는 테두리를 포함한다. 여러 줄 콘텐츠는 잘라내지 않고 높이가 늘어나도록 한다.
- 기본·활성·비활성·포커스 상태를 제공한다. 기존 정책대로 hover 시 색·크기·그림자를 임의로 변경하지 않는다.
- 키보드 포커스에는 `interaction.focus-ring`을 사용한다. 링크는 기본적으로 밑줄로 구분하되, 내비게이션·프로젝트 카드 전체 링크처럼 별도 시각적 단서가 있는 경우 예외를 적용한다.
- 클릭 가능한 프로젝트 카드는 전체 카드 링크를 사용할 수 있다. 키보드 접근과 명확한 포커스 상태를 제공하며 중첩 링크를 만들지 않는다.
- 모션은 의미 있는 피드백과 전환에만 사용하고 `prefers-reduced-motion`을 존중한다. 불필요한 자동 재생이나 시차 스크롤을 기본값으로 설정하지 않는다.

### 프로젝트 카드와 미디어

- 카드에는 대표 이미지, 프로젝트명, 유형(UX/UI 또는 UI Design), 필요한 범위에서 역할·설명·기간을 표시한다. 없는 정보는 채우지 않는다.
- 대표 이미지는 프로젝트의 실제 산출물을 중심으로 구성한다. 썸네일에 지나치게 많은 텍스트를 겹치지 않는다.
- 상세 페이지의 긴 이미지, 리서치 도표, 전후 비교 화면은 작은 카드보다 충분히 넓게 표시한다.
- 이미지 누락 시 레이아웃을 유지하면서 적절한 대체 설명을 표시한다. 허위 이미지나 임의 프로젝트 결과물을 삽입하지 않는다.

### Data Table

- 구조·기본 동작은 Carbon Data Table을 따른다. 기존 사이트 커스텀 정책을 유지한다.
- Table은 가용 너비 전체를 채우며 모든 Column은 기본 **Fill**, 즉 별도 너비가 없는 열끼리 남은 공간을 균등 분배한다. 특정 열만 명시적으로 커스텀 너비를 지정할 수 있다.
- Column Header·Text·Name·Status·Category·Number는 기본 왼쪽 정렬, Icon·Checkbox·Controls는 가운데 정렬한다. 숫자 오른쪽 정렬은 명시된 경우에만 적용한다.
- 긴 텍스트는 기본 줄바꿈하며 말줄임표는 별도 지정한 경우에만 사용한다. 숫자는 읽기 전용 표시에서 천 단위 쉼표를 사용한다.
- Table이 가용 폭을 넘는 경우 페이지 전체가 아닌 Table 영역 내부에서 가로 스크롤한다.
- 기본 헤더는 `surface-soft`, 본문은 `canvas`, 교대 행은 `table-row-alternate`; 행 최소 높이 56px, 셀 패딩 10px 14px을 사용한다. 합계행은 필요한 경우에만 사용한다.

### Input / Select / Dropdown / Menu

- Input·Select·Dropdown의 텍스트·숫자 정렬과 줄바꿈은 Data Table의 Text & Number 규칙을 준용한다.
- 한 줄 Input의 긴 값은 내부 가로 탐색을 허용하고 Select·Dropdown의 긴 항목은 줄바꿈한다.
- 숫자 `type=number` 입력에는 천 단위 쉼표를 삽입하지 않는다.
- Select·Dropdown·Menu의 정의와 기본 열림 위치는 Carbon을 따른다. 서로 다른 목적에 맞게 구분한다.
- 열린 Dropdown·Menu의 기본 너비는 해당 trigger와 동일하게 한다. 단, 좁은 화면에서는 뷰포트를 넘지 않도록 한다.

### Filter Chip / Content Switcher

- 프로젝트 유형 필터가 실제로 필요할 때만 Filter Chip을 사용한다. 선택 상태를 명확히 표시한다.
- 필터가 가로 영역을 넘으면 한 줄 가로 스크롤을 유지하고, 숨겨진 방향에만 탐색 버튼을 표시한다. 모바일 스와이프를 지원하며 오른쪽 숨김 영역에는 fade를 적용한다.
- Content Switcher의 구조·상태·동작·접근성은 Carbon을 따르되 컬러·글꼴·패딩·높이·모서리는 이 사이트 토큰을 사용한다. 단순 프로젝트 수가 적을 때는 불필요한 그리드/리스트 전환을 만들지 않는다.

### 상태·오류·폼

- Empty State와 Error State를 구분한다. 예: '표시할 프로젝트가 없어요.' / '프로젝트를 불러오지 못했어요.'
- 입력 오류는 해당 필드 가까이 표시하고, 문의 전송 실패는 기존 입력값을 보존한 채 재시도 가능하도록 한다.
- GitHub Pages는 정적 호스팅이므로 문의 폼을 구현하려면 별도 처리 서비스가 필요하다. 서비스가 정해지기 전에는 전송 성공 기능을 가정하지 않는다. 이메일 링크 방식도 가능하다.
- 전송 결과, 로딩, 이미지 실패, 네트워크 실패 상태를 구현한 기능 범위 안에서 정의한다.

## 7. 구현 및 QA

- React 컴포넌트는 역할 단위로 분리하고 공통 토큰은 CSS 변수 등으로 일관되게 반영한다. 이 문서에 없는 규칙을 Carbon에서 참조하되 임의로 컴포넌트 UI를 복제하지 않는다.
- `design-system.md`를 VS Code에서 직접 열어 확인·수정할 수 있어야 한다. 수정한 Markdown이 자동으로 CSS를 변경하는 것은 아니므로 구현 코드에 토큰을 반영하고 변경 시 동기화 여부를 확인한다.
- GitHub Pages에서 직접 URL 접근·새로고침 시 SPA 라우팅 오류가 발생하지 않도록 배포 방식을 결정한다. HashRouter 또는 정적 호스팅용 fallback 설정 중 하나를 선택한다.
- 실제 저장소 이름이 확정되면 Vite `base`와 이미지·내부 링크 경로를 설정한다.
- 배포 전 모바일·태블릿·데스크톱, 한영 전환, 키보드 탐색, WCAG 대비, 이미지 대체 텍스트, 문의 링크, 내부 링크 및 배포 경로를 검사한다.
- 자동화 시 Playwright 주요 흐름/시각적 회귀, axe-core 접근성 검사, 토큰·CSS 규칙 검사 등을 PR 및 정기 점검에 적용할 수 있다.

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
  surface-card: "#E9EBE8"
  table-row-alternate: "#FAFAF8"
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
  section: 96px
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
  data-table:
    headerBackgroundColor: "{colors.surface-soft}"
    headerTextColor: "{colors.body}"
    rowBackgroundColor: "{colors.canvas}"
    alternateRowBackgroundColor: "{colors.table-row-alternate}"
    borderColor: "{colors.hairline-soft}"
    borderWidth: 1px
    rowMinHeight: 56px
    cellPadding: 10px 14px
    fontSize: 14px
    headerFontWeight: 500
    totalBackgroundColor: "{colors.surface-soft}"
    totalTextColor: "{colors.ink}"
    totalFontSize: 15px
    totalFontWeight: 700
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
  button-icon-circular:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    size: 40px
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
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.display-xl}"
      ko: "{typography-kr.display-xl}"
    paddingBlock: "{spacing.section}"
  callout-card-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography:
      en: "{typography.title-md}"
      ko: "{typography-kr.title-md}"
    rounded: "{rounded.lg}"
    padding: 32px
  text-input:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.body-md}"
      ko: "{typography-kr.body-md}"
    rounded: "{rounded.md}"
    padding: 0 14px
    height: 40px
  text-input-focused:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  badge-pill:
    backgroundColor: "{colors.surface-card}"
    textColor: "{colors.ink}"
    typography:
      en: "{typography.caption}"
      ko: "{typography-kr.caption}"
    rounded: "{rounded.pill}"
    padding: 4px 12px
  badge-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography:
      en: "{typography.caption-uppercase}"
      ko: "{typography-kr.caption-uppercase}"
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
  cta-band-dark:
    backgroundColor: "{colors.surface-dark}"
    textColor: "{colors.on-dark}"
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
