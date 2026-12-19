import portfolio from './portfolio.json'
export type Localized = Partial<Record<'ko' | 'en', string>>
export interface ProjectImage {
  imageUrl: string
  altText: Localized
  originalWidth: number
  originalHeight: number
  decorative?: boolean
  caption?: Localized
  srcSet?: string
  sizes?: string
  // Language-specific file, e.g. an English version of a slide. Falls back to imageUrl.
  localized?: Partial<Record<'ko' | 'en', { imageUrl: string; originalWidth: number; originalHeight: number }>>
}
export type TextPart = { type: 'text' | 'strong' | 'highlight'; text: Localized } | { type: 'link'; text: Localized; href: string }
export type TextItem = { type: 'paragraph'; parts: TextPart[] } | { type: 'list'; items: (Localized & { highlight?: Localized })[] }
  | { type: 'table'; head: Localized[]; rows: Localized[][]; alignRight?: number[] }
export type TextBody = string | TextItem[]
// Most text blocks use the same structure in both languages; each Localized value carries the translation.
const both = (items: TextItem[]): { ko: TextItem[]; en: TextItem[] } => ({ ko: items, en: items })
export type ContentBlock =
  | ({ id: string; order: number; type: 'image' } & ProjectImage)
  | { id: string; order: number; type: 'imageGroup'; images: ProjectImage[]; columns?: number }
  // groupTitle: a heading above several write-ups; grouped: a write-up that belongs to the group above it (indented in the contents list).
  | { id: string; order: number; type: 'text'; heading?: Localized; body: Partial<Record<'ko' | 'en', TextBody>>; groupTitle?: boolean; grouped?: boolean }
export interface ProjectDetailData {
  isTemporaryInformation?: boolean
  startDate?: string
  endDate?: string
  // How long the work took ("about 2 weeks"), shown after the month when there is no start month to count from.
  period?: Localized
  device?: Localized
  // Shown under the duration, e.g. how much faster the work was with Skills.
  workTime?: Localized
  teamMembers?: { role: Localized; count?: number }[]
  // Replaces the "Team" label in the info card, e.g. for write-ups where nobody works in a team.
  teamLabel?: Localized
  contributions?: { role: Localized; percentage: number }[]
  tools?: string[]
  // Longer introduction for the detail side panel; the list card keeps the one-line summary.
  description?: Localized
  // Other parts of the same project, each on its own page that opens in a new tab from the side panel.
  // description and contentBlocks are optional: until they are supplied the page shows the main project's text and blocks.
  // title is the short label of the link in the side panel; pageTitle is the full title of the page itself, so it reads as part of the same project.
  // Name of the main project page in the "worked on together" list of a separate page (replaces the page's own entry).
  mainPageLabel?: Localized
  /** Extra "label: value" rows of the work information, after the standard rows. */
  facts?: { label: Localized; value: Localized }[]
  relatedPages?: { slug: string; title: Localized; pageTitle?: Localized; description?: Localized; contentBlocks?: ContentBlock[] }[]
  contentBlocks: ContentBlock[]
  seo?: { title?: Localized; description?: Localized; image?: string }
}
// Placeholder length set for every project on 2026-12-17; the owner will replace them one by one.
const TWO_WEEKS: Localized = { ko: '약 2주', en: 'about 2 weeks' }

// Add startDate, endDate, teamMembers, contributions, and tools only when the real values are known.
export const projectDetails: Record<string, ProjectDetailData> = {
  'airbnb-experience-conversion': {
    endDate: '2026-08',
    period: TWO_WEEKS,
    device: { ko: '모바일', en: 'Mobile' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    tools: ['Figma', 'Excel', 'ChatGPT'],
    contributions: [{ role: { ko: '리서치·기획·디자인', en: 'Research, planning, and design' }, percentage: 100 }],
    contentBlocks: [
      { id: 'slide-01', order: 1, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/01.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/01.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '한 장 요약. 작업물 정보와 개선 전후 지도 화면. 페인포인트는 체험 상품과 내 여행 루트의 적합성 판단 불편, 솔루션은 여행지와 체험 장소의 거리를 지도에 표시하기', en: 'One-page summary with project facts and before/after map screens. Pain point: hard to judge how an experience fits the travel route. Solution: show the distance on the map' } },
      { id: 'slide-02', order: 2, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/02.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/02.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '목차. 한 장 요약, 사용자 조사, 문제정의와 솔루션, 테스트와 결론', en: 'Contents: one-page summary, user research, problem definition and solution, test and conclusion' } },
      { id: 'slide-03', order: 3, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/03.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/03.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '한 장 요약. 체험 메뉴 소개와 개선 전후 비교. 구글맵을 오가야 하는 불편을 여행 루트를 지도에 표시해 해결', en: 'One-page summary: the experiences menu and a before and after comparison. Showing the travel route on the map removes switching to Google Maps' } },
      { id: 'slide-04', order: 4, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/04.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/04.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '사용자 조사. 이해관계자 지도에서 여행객을 핵심 타겟으로 설정', en: 'User research: stakeholder map with travelers chosen as the core target' } },
      { id: 'slide-05', order: 5, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/05.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/05.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '사용자 조사. 체험 메뉴를 둘러보고 예약 없이 이탈한 여행객 퍼소나 세 명과 페인포인트 세 가지. 이번 작업은 거리 파악 불편을 다룸', en: 'Three traveler personas who browsed experiences without booking, and three pain points. This project addresses judging distance' } },
      { id: 'slide-06', order: 6, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/06.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/06.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '사용자 조사. 여행 결정부터 체험 당일까지의 스토리보드와 체험상품 예약 고객여정지도의 페인포인트 세 가지', en: 'User research: storyboard from trip decision to the experience day, and three pain points on the booking customer journey map' } },
      { id: 'slide-07', order: 7, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/07.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/07.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '키파인딩과 인사이트. 구매 전 비교와 적합성 확인을 하며 필요한 정보가 다른 앱에 흩어져 있어, 적합성 확인이 편리해야 함', en: 'Key findings and insight: people compare and check fit using information spread across other apps, so checking fit should be easy' } },
      { id: 'slide-08', order: 8, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/08.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/08.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '문제정의와 솔루션. 상세페이지 지도에 여행지 위치와 이동시간을 표시하는 아이디어와 시나리오, 단점과 보완 방법', en: 'Problem definition and solution: showing my places and travel time on the detail page map, with scenarios, drawbacks, and remedies' } },
      { id: 'slide-09', order: 9, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/09.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/09.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '솔루션 테스트 계획. 현재 디자인과 개선안을 모두 사용해 보고 쉬운 정도를 설문하는 방법과 사용 흐름도', en: 'Test plan: participants use both current and improved designs and rate ease, with a user flow chart' } },
      { id: 'slide-10', order: 10, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/10.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/10.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '솔루션 화면. 체험 상품 목록에서 상세페이지로 이동해 지도에서 내 여행 루트와 이동시간 확인', en: 'Solution screens: from the experience list to a detail map showing my route and travel time' } },
      { id: 'slide-11', order: 11, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/11.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/11.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '솔루션 화면. 여행 루트 목록 바텀시트, 자유 형식 입력, 일정 붙여넣기', en: 'Solution screens: route list bottom sheet, free-form input, and pasted itinerary' } },
      { id: 'slide-12', order: 12, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/12.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/12.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '솔루션 화면. 일정 분석 중 안내, 날짜별로 정리된 여행 루트, 등록 완료', en: 'Solution screens: analysis in progress, route organized by day, and registration complete' } },
      { id: 'slide-13', order: 13, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/13.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/13.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '솔루션 화면. 새 루트가 반영된 상세페이지, 지도 전체화면, 여행 메뉴에 저장된 루트', en: 'Solution screens: updated detail page, full-screen map, and saved routes in the Trips menu' } },
      { id: 'slide-14', order: 14, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/14.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/14.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '테스트 결과. 쉬운 정도 7점 만점 평균이 현재 3.17점, 개선안 6.67점. 참여자 10명, 변동계수는 23.8%와 7.7%. 개선안 채택', en: 'Test result: average ease out of 7 was 3.17 for the current design and 6.67 for the improved one (10 participants, variation 23.8% and 7.7%). Improved design adopted' } },
      { id: 'slide-15', order: 15, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/15.jpg', originalWidth: 1920, originalHeight: 1080,
        localized: { en: { imageUrl: '/images/projects/airbnb-experience-conversion/en/15.jpg', originalWidth: 1920, originalHeight: 1080 } },
        altText: { ko: '마무리 화면. 상품 탐색은 하지만 결제하지 않는 사용자를 위한 구매 전환 UX 개선. 리서치, 기획, 디자인 단독 수행', en: 'Closing slide: conversion UX for users who browse but do not pay. Research, planning, and design done solo' } },
    ],
  },
  'used-car-website': {
    endDate: '2024-05',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '풀스택 개발자', en: 'Full-stack developer' }, count: 1 }, { role: { ko: '디자이너(본인)', en: 'Designer (me)' }, count: 1 }],
    tools: ['Figma'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/used-car-website/full.jpg', originalWidth: 1920, originalHeight: 4186,
      altText: { ko: '중고차 거래 웹사이트 전체 화면. 차량 검색, 인기 차종 순위, 지역별 매물 목록, 리뷰 링크 순서', en: 'Full page of a used car website: vehicle search, ranked models, local listings, and review links' },
    }],
  },
  'marketing-agency-website': {
    endDate: '2024-05',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '풀스택 개발자', en: 'Full-stack developer' }, count: 1 }, { role: { ko: '디자이너(본인)', en: 'Designer (me)' }, count: 1 }],
    tools: ['Figma'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/marketing-agency-website/full.jpg', originalWidth: 1920, originalHeight: 7536,
      altText: { ko: '마케팅 대행사 웹사이트 전체 화면. 소개, 고객 고민, 서비스 안내, 진행 절차, 문의 양식 순서', en: 'Full page of a marketing agency website: introduction, concerns, services, process, and inquiry form' },
    }],
  },
  'loan-consulting-website': {
    endDate: '2024-04',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '풀스택 개발자', en: 'Full-stack developer' }, count: 1 }, { role: { ko: '디자이너(본인)', en: 'Designer (me)' }, count: 1 }],
    tools: ['Figma'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/loan-consulting-website/full.jpg', originalWidth: 1920, originalHeight: 4758,
      altText: { ko: '담보대출 상담 웹사이트 전체 화면. 상담사 소개, 대출 조건 표, 상담 신청 양식, 모집인 정보 순서', en: 'Full page of a loan consultation website: advisor introduction, loan term tables, request form, and broker information' },
    }],
  },
  'detective-office-website': {
    endDate: '2024-04',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '풀스택 개발자', en: 'Full-stack developer' }, count: 1 }, { role: { ko: '디자이너(본인)', en: 'Designer (me)' }, count: 1 }],
    tools: ['Figma'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/detective-office-website/full.jpg', originalWidth: 1920, originalHeight: 5264,
      altText: { ko: '탐정사무소 웹사이트 전체 화면. 전문 분야, 대표 소개, 비교표, 업무 절차, 상담 양식 순서', en: 'Full page of a detective office website: specialties, profile, comparison table, process, and consultation form' },
    }],
  },
  'soymilk-detail-page': {
    endDate: '2024-04',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    tools: ['Figma'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/soymilk-detail-page/full.jpg', originalWidth: 860, originalHeight: 21445,
      altText: { ko: '두유 상품 상세페이지 전체 화면. 고민 제기, 제품 특징, 비교, 후기, 네 가지 맛과 상품 정보 순서', en: 'Full soy milk product page: concerns, features, comparison, reviews, four flavors, and product information' },
    }],
  },
  'moisturizing-cream-detail-page': {
    endDate: '2026-11',
    period: TWO_WEEKS,
    workTime: { ko: 'Skill 사용 후 작업 시간 평균 80% 단축됨', en: 'Working time cut by 80% on average after using Skills' },
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    tools: ['Figma', 'Claude Code'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/moisturizing-cream-detail-page/full.jpg', originalWidth: 780, originalHeight: 11725,
      altText: { ko: '수분크림 상품 상세페이지 전체 화면. 속당김 고민, 히알루론산 성분, 사용감, 사용법, 샘플 신청 안내, 구성과 가격, 자주 묻는 질문, 제품 정보 순서', en: 'Full moisturizing cream product page: dry-skin concern, hyaluronic acid, texture, how to use, sample request, set and price, FAQ, and product information' },
    }],
  },
  'beauty-of-joseon-brand-analysis': {
    endDate: '2026-12',
    period: TWO_WEEKS,
    teamLabel: { ko: '분석·정리', en: 'Analysis & write-up' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    contentBlocks: [
      { id: 'text-01', order: 1, type: 'text', heading: { ko: '조선미녀(Beauty of Joseon)는 어떻게 글로벌 시장을 사로잡았을까?', en: 'How Did Beauty of Joseon Win the Global Market?' },
        body: both([] as TextItem[]) },
      { id: 'text-02', order: 2, type: 'text', heading: { ko: '1. 브랜드 주요 성공 요인 3가지', en: '1. Three key success factors of the brand' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '1. 고객의 불편을 해결한 제품 개발', en: '1. Developing a product that solved customers\' discomforts' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '기존 선크림의 백탁과 끈적임 등 소비자가 실제로 겪는 문제를 파악하고, 가볍고 편안한 사용감의 제품으로 해결했다. 고객이 필요로 하는 기능을 제품의 핵심 경쟁력으로 만들었다.', en: 'It identified problems consumers actually face, such as the white cast and stickiness of existing sunscreens, and solved them with a light, comfortable product. It made the function customers need the core of its competitiveness.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '2. 전통문화의 현대적 재해석', en: '2. Modern reinterpretation of traditional culture' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '한국 전통 원료와 미용 문화를 활용하되, 이를 현대적인 디자인과 합리적인 가격, 일상적인 스킨케어로 재구성했다. 단순히 한국적인 브랜드가 아니라 해외 소비자가 쉽게 이해하고 구매할 수 있는 브랜드로 만들었다.', en: 'It used Korean traditional ingredients and beauty culture, but recast them with modern design, reasonable prices, and everyday skincare. It built a brand that overseas consumers can easily understand and buy, not just a Korean-looking one.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '3. 감정을 중심으로 한 일관된 경험 설계', en: '3. Consistent experience design centered on emotion' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '안심과 편안함, 평온함이라는 감정을 제품 사용감, 패키지, 브랜드 스토리, 플래그십 스토어, 팝업스토어 등 다양한 접점에서 경험하도록 했다. 고객이 제품을 사용하는 순간뿐 아니라 브랜드를 발견하고 체험하고 공유하는 과정까지 설계한 것이 글로벌 확산에 기여했다.', en: 'It let customers feel reassurance, comfort, and calm across many touchpoints such as product texture, packaging, brand story, the flagship store, and pop-up stores. Designing not only the moment of using the product but the whole process of discovering, experiencing, and sharing the brand contributed to its global spread.' } }] },
        ]) },
      { id: 'text-03', order: 3, type: 'text', heading: { ko: '2. 브랜드 창립자와 현재 경영진', en: '2. Brand founders and current leadership' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '먼저 브랜드를 처음 만든 사람과 현재 브랜드를 운영하는 사람을 구분해야 한다.', en: 'First, we need to separate the person who originally created the brand from the people who run it now.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '최초 창립자', en: 'Original founder' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '조선미녀는 구다이글로벌이 처음부터 만든 브랜드가 아니다. 구다이글로벌이 인수하기 전부터 존재했던 브랜드다. 다만 최초 설립자 개인의 이름과 학력, 경력 등은 신뢰할 만한 공개 자료에서 확인되지 않았다. 따라서 천주혁 대표를 조선미녀의 최초 창립자로 볼 수는 없다.', en: 'Beauty of Joseon is not a brand that Goodai Global created from the start. It existed before Goodai Global acquired it. However, the original founder\'s name, education, and career could not be confirmed in reliable public sources. So CEO Chun Ju-hyuk cannot be regarded as the original founder of Beauty of Joseon.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '천주혁 대표', en: 'CEO Chun Ju-hyuk' } }] },
          { type: 'list', items: [{ ko: '출생: 1987년생, 남성', en: 'Born: 1987, male' }, { ko: '학력: 숭실대학교 중어중문학과 및 통상무역 관련 전공으로 보도됨', en: 'Education: Reported to have studied Chinese language and literature and a trade-related field at Soongsil University' }, { ko: '경력: 2015년 구다이글로벌을 설립하고 화장품 유통 사업을 시작했다.', en: 'Career: Founded Goodai Global in 2015 and started a cosmetics distribution business.' }, { ko: '조선미녀와의 관계: 2017년 독점 유통 계약을 체결하고 2019년 브랜드를 인수했다.', en: 'Relationship with Beauty of Joseon: Signed an exclusive distribution contract in 2017 and acquired the brand in 2019.' }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '브랜드 디자인 담당: 플러스엑스(Plus X). 조선미녀 브랜드 아이덴티티 디자인', en: 'Brand design: Plus X. Beauty of Joseon brand identity design' } }] },
          { type: 'list', items: [{ ko: '담당: 브랜드 아이덴티티(BI) 리뉴얼', en: 'Role: Brand identity (BI) renewal' }, { ko: '프로젝트 참여: 플러스엑스 디자인팀', en: 'Project team: Plus X design team' }, { ko: '주요 작업: 로고, 비주얼 아이덴티티, 패키지 디자인', en: 'Main work: Logo, visual identity, and packaging design' }, { ko: '프로젝트 공개: 2024년', en: 'Project published: 2024' }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '조선미녀의 브랜드 아이덴티티 리뉴얼은 국내 디자인 에이전시 플러스엑스가 담당했다. 로고의 알파벳 J는 붓글씨의 획 대비와 곡선을 현대적으로 재구성해 한국적인 미감을 표현했다. 브랜드의 핵심 가치인 \'Timeless Beauty\'를 바탕으로 전통과 현대의 조화를 시각화했다. 특정 개인 한 명의 단독 작업이 아니라 플러스엑스와 여러 디자이너가 참여한 프로젝트로 공개되어 있다.', en: 'Plus X, a Korean design agency, handled the brand identity renewal for Beauty of Joseon. The letter J in the logo reinterprets the contrast and curves of brush calligraphy strokes in a modern way to express a Korean aesthetic. Based on the brand\'s core value, \'Timeless Beauty,\' it visualized the harmony of tradition and modernity. It is publicly presented as a project involving Plus X and several designers, not the solo work of a single person.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '참고: ', en: 'Reference: ' } }, { type: 'link', text: { ko: '플러스엑스 프로젝트 소개', en: 'Plus X project introduction' }, href: 'https://xs.ulp.plus-ex.com/detail/uppercase-j' }, { type: 'text', text: { ko: ' · ', en: ' · ' } }, { type: 'link', text: { ko: 'Behance 작업 페이지', en: 'Behance project page' }, href: 'https://www.behance.net/gallery/198056359/Beauty-of-Joseon' }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '이수민 공동 창업자', en: 'Co-founder Lee Su-min' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '구다이글로벌 공동 창업자로, 조선미녀의 브랜드 마케팅과 성장 과정에 참여했다. 2018년 미국 LA KCON 현장에서 직접 브랜드를 알리고 제품을 판매한 경험도 있다. 출생 연도와 학력 등 상세한 개인 정보는 확인되지 않았다.', en: 'A co-founder of Goodai Global, Lee Su-min took part in Beauty of Joseon\'s brand marketing and growth, and has hands-on experience promoting the brand and selling its products at KCON LA in the United States in 2018. Detailed personal information such as birth year and education could not be confirmed.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '구다이글로벌은 2019년 조선미녀를 인수한 뒤 브랜드를 재정비하고 글로벌 시장을 중심으로 성장시켰다.', en: 'After acquiring Beauty of Joseon in 2019, Goodai Global reorganized the brand and grew it with a focus on the global market.' } }] },
        ]) },
      { id: 'text-04', order: 4, type: 'text', heading: { ko: '3. 고객의 불편을 해결한 제품 전략', en: '3. A product strategy that solved customers\' discomforts' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '조선미녀의 대표 제품인 맑은쌀 선크림은 기존 선크림에 대한 소비자의 불만을 해결하는 방향으로 주목받았다.', en: 'Relief Sun, Beauty of Joseon\'s flagship product, drew attention for addressing consumers\' complaints about existing sunscreens.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '미국 소비자들이 기존 선크림에서 자주 언급했던 불편은 백탁 현상, 끈적임, 무거운 사용감 등이었다.', en: 'The discomforts U.S. consumers often mentioned about existing sunscreens were the white cast, stickiness, and a heavy feel.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '맑은쌀 선크림은 크림처럼 부드럽게 발리고 백탁이 남지 않는 가벼운 사용감을 강조했다. 기존 스킨케어 루틴에 자연스럽게 추가할 수 있는 제품으로 자리 잡았다.', en: 'Relief Sun emphasized a light feel that spreads softly like a cream and leaves no white cast. It became a product that could be added naturally to an existing skincare routine.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '제품을 새롭게 만드는 것보다 소비자가 기존 제품을 사용하면서 느꼈던 불편을 구체적으로 해결했다는 점이 중요하다.', en: 'What matters is that, rather than simply making something new, the brand solved specific discomforts consumers felt with the products they already used.' } }] },
        ]) },
      { id: 'text-05', order: 5, type: 'text', heading: { ko: '4. 한국 전통 원료를 현대적으로 재해석', en: '4. Reinterpreting traditional Korean ingredients for today' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '조선미녀는 인삼, 쌀, 매실 등 한국 전통 미용 문화와 관련된 원료를 활용했다.', en: 'Beauty of Joseon used ingredients tied to traditional Korean beauty culture, such as ginseng, rice, and plum.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '하지만 한국적인 원료를 사용한다는 사실만으로 차별화가 되지는 않는다. 설화수 역시 인삼 등 전통 원료와 한방 스토리텔링을 적극적으로 활용하기 때문이다.', en: 'But using Korean ingredients alone does not make a brand different. Sulwhasoo also actively uses traditional ingredients such as ginseng and herbal-medicine storytelling.' } }] },
          { type: 'table', head: [{ ko: '비교 항목', en: 'Comparison' }, { ko: '조선미녀', en: 'Beauty of Joseon' }, { ko: '설화수', en: 'Sulwhasoo' }], rows: [[{ ko: '브랜드 이미지', en: 'Brand image' }, { ko: '현대적으로 재해석한 조선시대 미용 문화', en: 'Joseon-era beauty culture reinterpreted for today' }, { ko: '한국 전통과 고급 한방 미학', en: 'Korean tradition and premium herbal-medicine aesthetics' }], [{ ko: '주요 원료', en: 'Key ingredients' }, { ko: '쌀, 인삼, 매실 등', en: 'Rice, ginseng, plum, and more' }, { ko: '인삼 등 한방 원료', en: 'Herbal ingredients such as ginseng' }], [{ ko: '디자인', en: 'Design' }, { ko: '간결하고 현대적인 패키지', en: 'Simple, modern packaging' }, { ko: '전통적 요소와 고급스러운 패키지', en: 'Packaging with traditional elements and a premium look' }], [{ ko: '사용 경험', en: 'Experience' }, { ko: '가볍고 산뜻한 일상 스킨케어', en: 'Light, fresh everyday skincare' }, { ko: '고급스러운 스킨케어 의식', en: 'A luxurious skincare ritual' }], [{ ko: '가격 포지셔닝', en: 'Price positioning' }, { ko: '비교적 접근하기 쉬운 프리미엄', en: 'Premium that is relatively accessible' }, { ko: '럭셔리 스킨케어', en: 'Luxury skincare' }]] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '두 브랜드 모두 한국 전통 원료와 문화적 스토리를 활용한다. 조선미녀는 전통 미용 문화를 현대적인 디자인과 합리적인 가격, 일상적인 사용감으로 재구성했다는 점에서 차이를 만들었다.', en: 'Both brands use traditional Korean ingredients and cultural stories. Beauty of Joseon set itself apart by recasting traditional beauty culture through modern design, reasonable prices, and an everyday feel.' } }] },
        ]) },
      { id: 'text-06', order: 6, type: 'text', heading: { ko: '5. 고객에게 전달하려는 감정: 림빅맵 분석', en: '5. The emotion it wants customers to feel: Limbic Map analysis' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '림빅맵의 Big 3 감정 축은 균형(Balance), 자극(Stimulation), 지배(Dominance)로 구분된다.', en: 'The Limbic Map\'s Big 3 emotion axes are Balance, Stimulation, and Dominance.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '조선미녀의 브랜드 전략은 이 중 ', en: 'Beauty of Joseon\'s brand strategy can be read as centered on ' } }, { type: 'strong', text: { ko: '균형(Balance)', en: 'Balance' } }, { type: 'text', text: { ko: '을 중심으로 해석할 수 있다. 이는 브랜드가 공식적으로 발표한 타깃 감정이 아니라 제품과 콘텐츠, 브랜드 경험을 바탕으로 한 분석이다.', en: '. This is an analysis based on its products, content, and brand experience, not an emotion the brand has officially declared as its target.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '균형은 안정감, 편안함, 신뢰, 조화와 같은 감정과 연결된다.', en: 'Balance is linked to feelings such as security, comfort, trust, and harmony.' } }] },
          { type: 'table', head: [{ ko: '하위 감정', en: 'Sub-emotion' }, { ko: '고객이 느끼기를 기대하는 감정', en: 'Emotion customers are expected to feel' }, { ko: '브랜드가 전달하는 요소', en: 'What the brand delivers' }], rows: [[{ ko: '안심', en: 'Reassurance' }, { ko: '내 피부에 사용해도 괜찮겠다는 마음', en: 'Feeling that it is fine to use on my skin' }, { ko: '순하고 편안한 스킨케어', en: 'Gentle, comfortable skincare' }], [{ ko: '신뢰', en: 'Trust' }, { ko: '제품의 성분과 효과를 믿는 마음', en: 'Believing in the ingredients and effects' }, { ko: '전통 원료와 현대 기술의 결합', en: 'Traditional ingredients combined with modern technology' }], [{ ko: '편안함', en: 'Comfort' }, { ko: '피부에 부담이 적다는 느낌', en: 'Feeling that it puts little strain on the skin' }, { ko: '가볍고 산뜻한 사용감', en: 'A light, fresh texture' }], [{ ko: '평온함', en: 'Calm' }, { ko: '일상에서 여유를 느끼는 감정', en: 'Feeling at ease in daily life' }, { ko: '전통적인 자기 돌봄 의식', en: 'A traditional self-care ritual' }], [{ ko: '자기 돌봄', en: 'Self-care' }, { ko: '나를 소중하게 관리한다는 만족감', en: 'Satisfaction of taking good care of myself' }, { ko: '일상에서 실천하는 스킨케어', en: 'Skincare practiced every day' }]] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '특히 안심과 평온함에 주목할 만하다. 브랜드 공식 소개에서도 고객의 긴장과 스트레스를 덜어주고 더 건강하고 평온한 삶을 제공하고 싶다는 메시지를 전달하고 있다.', en: 'Reassurance and calm stand out in particular. The brand\'s official introduction also says it wants to ease customers\' tension and stress and offer a healthier, more peaceful life.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '즉, 피부가 좋아지는 결과뿐 아니라 피부를 관리하는 과정 자체가 편안하고 즐거운 시간이 되기를 기대하는 것이다.', en: 'In other words, it hopes that not only the result of better skin, but the very process of caring for the skin, becomes a comfortable and enjoyable time.' } }] },
        ]) },
      { id: 'text-07', order: 7, type: 'text', heading: { ko: '6. 감정을 느끼게 만드는 경험 설계', en: '6. Designing experiences that create the feeling' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '감정은 브랜드 슬로건만으로 만들어지지 않는다. 고객이 접하는 제품, 패키지, 콘텐츠, 매장 등 여러 접점에서 반복적으로 경험해야 한다.', en: 'Emotion is not created by a brand slogan alone. Customers need to experience it repeatedly at many touchpoints, such as products, packaging, content, and stores.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '① 전통문화 스토리로 호기심과 신뢰 형성', en: '① Building curiosity and trust through a traditional-culture story' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '조선미녀는 조선시대 여성의 미용 지식과 생활 문화를 담은 《규합총서》를 브랜드 스토리의 기반으로 활용했다. 오랜 전통의 미용 지식을 현대적인 스킨케어 제품으로 재해석했다는 이야기를 전달했다.', en: 'Beauty of Joseon used Gyuhap Chongseo, which records the beauty knowledge and everyday culture of Joseon-era women, as the base of its brand story. It told the story of reinterpreting long-standing beauty knowledge as modern skincare products.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '고객은 단순히 쌀 추출물이 들어간 화장품을 구매하는 것이 아니라 한국의 역사와 문화가 담긴 제품을 발견하는 경험을 하게 된다.', en: 'Customers are not just buying a cosmetic with rice extract; they discover a product that carries Korean history and culture.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '② 패키지 디자인으로 전통과 현대의 조화 전달', en: '② Conveying the harmony of tradition and modernity through packaging design' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '전통 원료를 활용하면서도 패키지는 간결하고 현대적인 디자인으로 구성했다. 한국 전통문화에 익숙하지 않은 해외 소비자도 제품을 어렵지 않게 받아들이도록 한 것이다.', en: 'While using traditional ingredients, it kept the packaging simple and modern, so that overseas consumers who are not familiar with Korean traditional culture can accept the product easily.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '③ 실제 사용감으로 편안함과 안심 제공', en: '③ Providing comfort and reassurance through the real texture' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '맑은쌀 선크림은 부드럽게 발리고 백탁이 남지 않는 사용감을 강조했다. 매일 사용하는 제품인 만큼 반복해서 사용해도 불편하지 않은 경험을 제공하는 것이 중요했다.', en: 'Relief Sun emphasized a texture that spreads softly and leaves no white cast. Because it is a product used every day, it was important to offer an experience that stays comfortable even with repeated use.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '④ 플래그십 스토어에서 평온함을 공간으로 전달', en: '④ Expressing calm as a space in the flagship store' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '서울 삼청동에 마련한 브랜드 공간은 제품 판매에 그치지 않고 브랜드의 분위기를 경험하도록 설계했다. 소나무 정원을 연상시키는 향과 전통 소품, 현대적인 가구 등을 활용해 편안한 공간을 구성했다.', en: 'The brand space in Samcheong-dong, Seoul, was designed so that visitors experience the brand\'s atmosphere, not just buy products. It created a comfortable space with a scent reminiscent of a pine garden, traditional props, and modern furniture.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '고객은 제품을 구매하는 동시에 브랜드가 전달하려는 평온함을 시각과 후각으로 경험하게 된다.', en: 'Customers buy a product and, at the same time, experience the calm the brand wants to convey through sight and smell.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '⑤ 팝업스토어에서 전통문화를 직접 체험', en: '⑤ Experiencing traditional culture first-hand at a pop-up store' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '영국 런던의 웨스트필드 스트랫퍼드 시티 팝업스토어에서는 한국 전통 놀이인 윷놀이를 게임으로 재구성해 방문객이 직접 참여하도록 했다. 제품을 설명하는 데서 끝내지 않고 놀이와 체험을 통해 브랜드와 상호작용하도록 만든 것이다.', en: 'At the pop-up store in Westfield Stratford City, London, the traditional Korean game yutnori was reworked into a game that visitors played themselves. Instead of stopping at explaining the product, the brand let visitors interact with it through play and hands-on experience.' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '공개된 행사 사례에서는 약 4,320명이 제품을 체험했고, 약 4,245명이 윷놀이에 참여했다. 설문 참여자의 96%가 팝업스토어 재개장을 원했다고 발표됐다.', en: 'In the publicly reported event, about 4,320 people tried the products and about 4,245 took part in yutnori. It was announced that 96% of survey respondents wanted the pop-up store to reopen.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '⑥ SNS와 커뮤니티로 고객 경험 공유', en: '⑥ Sharing customer experience through social media and community' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '조선미녀는 인플루언서와 일반 소비자의 실제 사용 후기를 통해 제품 경험이 확산되도록 했다. 브랜드가 직접 전달하는 광고 메시지보다 실제 사용자가 보여주는 결과와 평가가 다른 소비자의 신뢰 형성에 도움을 줬다.', en: 'Beauty of Joseon let the product experience spread through real reviews from influencers and ordinary consumers. Results and evaluations shown by real users helped build other consumers\' trust more than advertising messages delivered directly by the brand.' } }] },
        ]) },
      { id: 'text-08', order: 8, type: 'text', heading: { ko: '7. 글로벌 시장에서의 성장', en: '7. Growth in the global market' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '뉴스1 보도에서 제시한 조선미녀 브랜드 매출은 다음과 같다.', en: 'Beauty of Joseon\'s brand sales as presented in a News1 report are as follows.' } }] },
          { type: 'table', head: [{ ko: '연도', en: 'Year' }, { ko: '매출', en: 'Sales' }], rows: [[{ ko: '2020년', en: '2020' }, { ko: '약 10억 원', en: 'About KRW 1 billion' }], [{ ko: '2022년', en: '2022' }, { ko: '약 400억 원', en: 'About KRW 40 billion' }], [{ ko: '2023년', en: '2023' }, { ko: '약 1,400억 원', en: 'About KRW 140 billion' }], [{ ko: '2024년', en: '2024' }, { ko: '약 3,237억 원', en: 'About KRW 323.7 billion' }]], alignRight: [1] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '2024년 매출은 2020년과 비교해 큰 폭으로 성장했다. 위 수치는 구다이글로벌 전체 매출이 아니라 조선미녀 브랜드 매출로 보도된 수치다.', en: 'Sales in 2024 grew sharply compared with 2020. The figures above are the brand sales of Beauty of Joseon as reported, not the total sales of Goodai Global.' } }] },
        ]) },
      { id: 'text-09', order: 9, type: 'text', heading: { ko: '8. 내 브랜드에 적용하는 To-do 리스트', en: '8. To-do list for applying this to your own brand' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '위의 성공 요인을 내 브랜드에도 적용해 볼 수 있도록 순서대로 정리했다.', en: 'Here are the success factors above as steps, so you can apply them to your own brand.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '1단계. 대표 제품 하나 고르기', en: 'Step 1. Pick one flagship product' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '내 브랜드의 화장품 중 대표 제품 하나를 고른다.', en: 'Pick one flagship product from your brand\'s cosmetics.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '2단계. 제품이 해결하는 고객의 문제 적어보기', en: 'Step 2. Write down the customer problem the product solves' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '그 제품이 고객의 어떤 문제를 구체적으로 해결하는지 적어 본다. 맑은쌀 선크림이 백탁과 끈적임을 해결한 것처럼, 고객이 실제로 겪는 불편을 구체적으로 써야 한다.', en: 'Write down which customer problem the product solves, and be specific. Just as Relief Sun solved the white cast and stickiness, describe the discomfort customers actually experience.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '3단계. 내 제품의 뿌리를 찾고 현대적으로 바꾸기', en: 'Step 3. Find your product roots and update them for today' } }] },
          { type: 'list', items: [{ ko: '뿌리 하나 고르기: 원료, 지역, 만드는 방식, 창업 이야기 중 고객에게 말할 만한 것 하나를 고른다.', en: 'Pick one root: choose one thing worth telling customers, such as an ingredient, a region, a way of making it, or a founding story.' }, { ko: '현대적으로 바꿀 것 정하기: 디자인(패키지), 가격, 사용 방식 중 무엇을 지금 고객에게 맞게 바꿀지 적는다.', en: 'Decide what to update: write down which of the design (packaging), price, or way of use you will change to suit current customers.' }, { ko: '경쟁 브랜드 한 곳과 비교하기: 비슷한 이야기를 쓰는 경쟁 브랜드 한 곳과 브랜드 이미지, 주요 원료, 디자인, 사용 경험, 가격 위치를 표로 비교한다. (위 4번의 설화수 비교표 참고)', en: 'Compare with one competitor: compare brand image, key ingredients, design, experience, and price positioning in a table against a competitor that tells a similar story. (See the Sulwhasoo comparison table in section 4 above.)' }, { ko: '한 문장으로 말해 보기: "뿌리는 ○○인데, 쓰는 방식은 ○○이다."로 써 본다. 경쟁 브랜드와 다르게 읽히고, 처음 보는 사람이 바로 이해하면 성공이다.', en: 'Say it in one sentence: write "The root is ○○, and the way of use is ○○." If it reads differently from your competitor and a first-time reader understands it right away, it works.' }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '예: 조선미녀는 공식 사이트에서 "Inspired by Hanbang. Connected by Community. Created for Your Healthiest Skin."이라는 문구를 대표로 내세운다. 뿌리는 한방(Hanbang)이고, 현대적인 부분은 커뮤니티로 이어지는 방식과 한방 성분에 현대적인 성분을 더해 만든 건강한 피부 관리다.', en: 'Example: on its official site, Beauty of Joseon puts forward the phrase "Inspired by Hanbang. Connected by Community. Created for Your Healthiest Skin." The root is Hanbang, and the modern side is the way it connects through community and skincare made by adding modern ingredients to hanbang ingredients.' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '4단계. 고객에게 불러일으킬 감정 정하기', en: 'Step 4. Decide the emotion to evoke in customers' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '림빅맵 Big 3(균형, 자극, 지배) 중 각각 몇 %의 비율로 설정할지 정한다. 한 가지 감정은 최소 50% 이상이어야 한다. 세 가지 감정을 골고루 목표로 하면 안 된다. (예: 균형 60%, 자극 25%, 지배 15%)', en: 'Decide what percentage to set for each of the Limbic Map\'s Big 3 (Balance, Stimulation, Dominance). At least one emotion must be 50% or more. Do not aim at all three emotions evenly. (Example: Balance 60%, Stimulation 25%, Dominance 15%)' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '5단계. 온라인에서 그 감정을 느끼게 할 방법 적어보기', en: 'Step 5. Write down how to create that feeling online' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '그 감정을 느끼게 하려면 온라인에서 어떻게 할지 적어 본다. (예: 인스타그램, 홈페이지)', en: 'Write down how you will make customers feel that emotion online. (Examples: Instagram, your website)' } }] },
          { type: 'paragraph', parts: [{ type: 'strong', text: { ko: '6단계. 오프라인에서 그 감정을 느끼게 할 방법 적어보기', en: 'Step 6. Write down how to create that feeling offline' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '그 감정을 느끼게 하려면 오프라인에서 어떻게 할지 적어 본다. (예: 본사 직영 매장, 올리브영, 팝업스토어)', en: 'Write down how you will make customers feel that emotion offline. (Examples: your own flagship store, Olive Young, pop-up stores)' } }] },
          { type: 'paragraph', parts: [{ type: 'text', text: { ko: '마지막으로 제품, 고객의 문제, 감정, 온라인과 오프라인 경험이 하나의 방향으로 이어지는지 확인한다.', en: 'Finally, check that the product, the customer problem, the emotion, and the online and offline experiences all point in one direction.' } }] },
        ]) },
      { id: 'text-10', order: 10, type: 'text', heading: { ko: '참고 자료', en: 'References' },
        body: both([
          { type: 'paragraph', parts: [{ type: 'link', text: { ko: '조선미녀 공식 브랜드 소개', en: 'Beauty of Joseon official brand introduction' }, href: 'https://beautyofjoseon.com/pages/about-beauty-of-joseon' }, { type: 'text', text: { ko: '\n', en: '\n' } }, { type: 'link', text: { ko: '구다이글로벌 공식 연혁', en: 'Goodai Global official history' }, href: 'https://www.goodai-global.com/ko/company/history' }, { type: 'text', text: { ko: '\n', en: '\n' } }, { type: 'link', text: { ko: '매일경제: 조선미녀의 인수 및 성장 과정', en: 'Maeil Business Newspaper: how Beauty of Joseon was acquired and grew' }, href: 'https://www.mk.co.kr/news/all/10741067' }, { type: 'text', text: { ko: '\n', en: '\n' } }, { type: 'link', text: { ko: '뉴스1: 천주혁 대표와 구다이글로벌', en: 'News1: CEO Chun Ju-hyuk and Goodai Global' }, href: 'https://www.news1.kr/industry/distribution/5889369' }, { type: 'text', text: { ko: '\n', en: '\n' } }, { type: 'link', text: { ko: '뉴스버스: 천주혁·이수민의 조선미녀 성장 과정', en: 'Newsverse: how Chun Ju-hyuk and Lee Su-min grew Beauty of Joseon' }, href: 'https://www.newsverse.kr/news/articleView.html?idxno=12053' }, { type: 'text', text: { ko: '\n', en: '\n' } }, { type: 'link', text: { ko: '설화수와 조선미녀의 문화 브랜딩 비교 연구', en: 'A study comparing the cultural branding of Sulwhasoo and Beauty of Joseon' }, href: 'https://www.kci.go.kr/kciportal/ci/sereArticleSearch/ciSereArtiView.kci?sereArticleSearchBean.artiId=ART003229698' }] },
        ]) },
    ],
  },
  'tower-heater-detail-page': {
    endDate: '2026-11',
    period: TWO_WEEKS,
    workTime: { ko: 'Skill 사용 후 작업 시간 평균 80% 단축됨', en: 'Working time cut by 80% on average after using Skills' },
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    tools: ['Figma', 'Claude Code (Skills · Harness)'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/tower-heater-detail-page/full.jpg', originalWidth: 780, originalHeight: 10334,
      altText: { ko: '타워형 온풍기 상세페이지 전체 화면. 사용 장면, 리모컨, 크기와 무게, 색상, 사용 전 안내, 상세 사양 순서', en: 'Full tower heater product page: use scenes, remote, size and weight, colors, cautions, and specifications' },
    }],
  },
  'learning-website': {
    endDate: '2026-11',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '기획&디자이너(본인)', en: 'Planner & designer (me)' }, count: 1 }],
    tools: ['VSCode', 'Codex', 'Claude Code', 'Figma'],
    mainPageLabel: { ko: 'UI 디자인', en: 'UI design' },
    relatedPages: [
      { slug: 'brand-design', title: { ko: '브랜드 디자인', en: 'Brand design' },
        pageTitle: { ko: '프로젝트 대시보드 브랜드 디자인', en: 'Project Dashboard Brand Design' } },
      { slug: 'usability-improvement', title: { ko: '사용성 개선', en: 'Usability improvement' },
        pageTitle: { ko: '프로젝트 대시보드 사용성 개선', en: 'Project Dashboard Usability Improvement' },
        contentBlocks: [
        { id: 'group-common', order: 6.5, type: 'text', heading: { ko: '모든 프로젝트 공통', en: 'Common to all projects' }, body: {}, groupTitle: true },
        { id: 'title-mission-result', order: -1.15, type: 'text', heading: { ko: '1. 미션 성공/실패 화면', en: '1. Mission success and failure screens' }, body: {} },
        { id: 'mission-background', order: -1.14, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '미션 성공/실패 화면은 이 서비스의 핵심 경험이다. 하루의 정해진 미션을 달성했을 때 기억에 남을 만큼 긍정적인 경험을 하게 해야 한다. 달성에 실패하더라도 작위적이지 않은, 적당한 수준의 긍정적이고 동기부여가 되는 감정을 느끼게 해야 한다.', en: 'The mission success and failure screens are the core experience of this service. Completing the day’s mission should feel good enough to be remembered. Even when the mission fails, the screen should leave a moderately positive, motivating feeling that does not seem forced.' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '습관 형성 앱은 보통 미션을 달성하면 폭죽을 터뜨리는 정도의 애니메이션 효과를 제공한다. 그보다 더 강력해야 한다고 생각했다.', en: 'Habit apps usually show something like a fireworks animation when a mission is done. I thought this needed to be stronger than that.' } }] },
          ]) },
        { id: 'mission-question', order: -1.13, type: 'text', heading: { ko: '고민', en: 'The question' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '어떤 경험이어야 기억에 남을지 알기 위해, 내가 노력해서 무언가를 달성한 뒤 기억에 남은 경험을 떠올려 봤다.', en: 'To find out what makes an experience memorable, I looked back at moments after I had worked for something and achieved it.' } }] },
            { type: 'list', items: [
              { ko: '수능 결과가 잘 나왔을 때, 나보다 더 기뻐해 주던 부모님의 모습을 본 것', en: 'When my college entrance exam results came out well, seeing my parents even happier than I was' },
              { ko: '처음 만든 카스테라가 제법 먹음직스럽게 나왔을 때. 엄청 뿌듯해서 사진을 찍어 주변 사람들에게 보여 주거나, 또 만들어 나눠 주고 싶었다.', en: 'When my first castella cake came out looking really tasty. I was so proud that I wanted to take photos to show people, or bake more to share.' },
              { ko: '악보 없이 처음부터 끝까지 치고 싶던 아주 어려운 피아노곡을 그렇게 칠 수 있었을 때. 다만 실력이 점점 늘었고 명확한 완료 지점이 없어서 기억에 남는 한순간은 없다. 연습하며 표시해 둔 형광펜 투성이 악보를 가끔 들여다볼 때마다 뿌듯했다.', en: 'When I could finally play a very hard piano piece from start to end without the score. My skill grew gradually and there was no clear finish line, so no single moment stands out. I felt proud whenever I looked at the score covered in highlighter marks from practice.' },
            ] },
          ]) },
        { id: 'mission-insight', order: -1.12, type: 'text', heading: { ko: '인사이트', en: 'Insights' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '특정한 ‘순간’을 생생하게 머릿속에 그릴 수 있도록 만들어 줘야 한다.', en: 'The service has to create a specific "moment" that people can picture vividly in their minds.' } }, { type: 'text', text: { ko: ' 피아노곡의 뿌듯함도 아주 긍정적인 경험이었지만, ‘순간’으로 남지 않아 또렷이 떠오르는 장면이 없다.', en: ' The pride from the piano piece was also very positive, but it did not stay as a moment, so no clear scene comes to mind.' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '혼자 기뻐하고 마는 것이 아니라 주변 사람과 나누고 싶은 일로 만들어야 한다. 예를 들면 다음과 같다.', en: 'It should be something people want to share with those around them, not just enjoy alone. For example:' } }] },
            { type: 'list', items: [
              { ko: '부모님이 좋아할 만한 일', en: 'Something that would make their parents happy' },
              { ko: '친구들에게 자랑하고 싶은 일', en: 'Something they would want to show off to friends' },
            ] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '부모님과 친구 말고 또 누가 있을지도 생각해 봤다. 별로 친하지 않은 사람은 내 기쁜 일을 진심으로 축하해 주지 않고, 그들이 기뻐해도 나까지 크게 기뻐지지 않는다. 다만 예외가 있다. 어려운 상황에 처한 사람에게 내가 도움이 되었을 때는 기분이 좋다.', en: 'I also thought about who else there might be besides parents and friends. People I am not close to do not truly celebrate my good news, and even if they are happy, it does not make me much happier. There is one exception: it feels good when I have helped someone in a difficult situation.' } }] },
          ]) },
        { id: 'title-notification', order: -1.1, type: 'text', heading: { ko: '2. 미션 예약시간 알림', en: '2. Scheduled mission reminders' }, body: {} },
        { id: 'notification-background', order: -1.09, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '아직 앱으로 만들기 전이라 웹사이트에 해당하는 내용으로 테스트하려고 한다.', en: 'This is not an app yet, so I plan to test it with what a website can do.' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '이런 ‘실천하기’ 서비스에서는 2가지가 중요하다.', en: 'Two things matter in a service built around following through like this.' } }] },
            { type: 'list', items: [
              { ko: '기존 회원이 잊지 않고 들어오게 만드는 ‘트리거’', en: 'A "trigger" that brings members back before they forget' },
              { ko: '계획을 달성했을 때의 긍정적인 경험. 실패하더라도 적당히 긍정적인 감정을 느끼게 해야 한다.', en: 'A positive experience when a plan is achieved. Even a failure should leave a moderately positive feeling.' },
            ] },
          ]) },
        { id: 'notification-question', order: -1.08, type: 'text', heading: { ko: '고민', en: 'The question' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '지금은 앱 푸시 알림을 줄 수 없다. 어떤 트리거가 있어야 각자 잊지 않고 미션을 실천할지 방법을 고민했다.', en: 'App push notifications are not possible for now. I looked for another trigger that would keep each person from forgetting their mission.' } }] },
          ]) },
        { id: 'notification-decision', order: -1.07, type: 'text', heading: { ko: '판단, 결정', en: 'Assessment and decision' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '목표의 하위 미션, 미션 수행 시각, 데드라인이 있어야 한다. 그래서 프로젝트를 시작할 때부터 각자의 구체적인 미션과 실천을 시작할 시각을 정하게 한다.', en: 'Each goal needs sub-missions, a time to do them, and a deadline. So everyone sets their own concrete mission and start time when the project begins.' } }] },
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '정해진 시각에 정해진 미션 내용을 디스코드 DM으로 보내기로 했다.', en: 'I decided to send each mission as a Discord DM at its set time.' } }, { type: 'text', text: { ko: ' 봇을 만들어 자동으로 가도록 설정해 둔다.', en: ' A bot will be set up to send them automatically.' } }] },
          ]) },
        { id: 'title', order: -1, type: 'text', heading: { ko: '3. 선택 상자(selection) VS. 변경 버튼', en: '3. Select box (selection) vs. "Change" button' }, body: {} },
        { id: 'image-01', order: 0, type: 'image', imageUrl: '/images/projects/learning-website/usability-cover.svg', originalWidth: 960, originalHeight: 600,
          altText: { ko: 'A. 선택 상자와 B. 제목 옆 목표 변경 버튼을 나란히 비교한 그림', en: 'Side-by-side comparison of A, a select box, and B, a change button next to the title' } },
        { id: 'text-01', order: 1, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '클로드가 A시안으로 디자인을 해줬지만 마음에 들지 않았다.', en: 'Claude designed option A for me, but I did not like it.' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '목표 달성 현황 보여주는 카드가 있다. 카드 맨 위에 목표가 있고, 사용자는 여러 목표 중 하나를 고르거나 직접 적을 수 있다.', en: 'There is a card that shows progress toward a goal. The goal sits at the top of the card, and users can pick one of several goals or write their own.' } }] },
          ]) },
        { id: 'text-02', order: 2, type: 'text', heading: { ko: '고민', en: 'The question' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: 'A. 선택 상자(selection)\nB. 목표 변경 버튼', en: 'A. Select box\nB. "Change goal" button' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '여러 선택지 중 하나를 고를 때는 일반적으로 A를 더 많이 쓴다. 하지만 이 경우에는 "제목"이라는 점이 일반 경우와 다르다. 이 웹사이트는 앱 출시라는 목표달성을 도와주는 서비스이다. 따라서 목표를 자주 바꾸게 되면 성취감, 달성율이 낮아질 수 있다. 목표 UI를 선택 상자로 두면 ‘목표’가 아니라 ‘자주 바꿔도 되는 항목’처럼 느껴지게 된다.', en: 'A is the more common choice for picking one of several options. But this case differs from the usual one because it is a "title". This website is a service that helps people reach a goal: launching an app. If the goal is changed often, the sense of achievement and the completion rate can drop. With a select box, the goal feels like "an item that is fine to change often" rather than a goal.' } }] },
          ]) },
        { id: 'text-03', order: 3, type: 'text', heading: { ko: '판단, 결정', en: 'Assessment and decision' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '목표는 바꾸는 순간보다 읽는 순간이 훨씬 많다. 선택 상자로 두면 목표가 입력칸이나 필터처럼 보여, ‘내 목표’가 아니라 ‘골라 보는 항목’처럼 읽혔다.', en: 'A goal is read far more often than it is changed. As a select box it looked like an input field or a filter, and read as "an item to browse" rather than "my goal".' } }] },
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '목표는 목표답게 고정해두고, 그 근처에 변경 버튼을 두는 B안을 선택했다.', en: 'I chose B: keep the goal fixed, looking like a goal, and place a change button near it.' } }] },
            { type: 'list', items: [{ ko: '기본 제공 목표: ‘목표 변경’ 버튼을 썼다. 연필 아이콘만 두면 글자를 고칠 수 있는 것으로 보이기 때문이다.', en: 'Preset goals: a "Change goal" button. A pencil icon alone would suggest that the text itself can be edited.' }, { ko: '삭제·복제·보관: 더보기(⋯) 메뉴로 묶었다.', en: 'Delete, duplicate, and archive: grouped in a "more" (⋯) menu.' }] },
          ]) },
        { id: 'text-05', order: 5, type: 'text', heading: { ko: '함께 정한 원칙', en: 'Principles we agreed on' },
          body: both([
            { type: 'list', items: [{ ko: '아이콘만 둘 때는 가급적 ‘목표 편집’ 같은 이름을 넣어, 화면 읽기 프로그램이 읽을 수 있게 하기로 했다.', en: 'Icon-only buttons should carry a name such as "Edit goal" where possible, so screen readers can announce them.' }, { ko: '마우스를 올려야만 보이게 하지 않기로 했다. 휴대폰에는 마우스 올리기가 없기 때문이다.', en: 'Nothing should appear only on hover, because phones have no hover.' }] },
          ]) },
        { id: 'title-search', order: 5.1, type: 'text', heading: { ko: '4. 검색창 위치: 네비게이션 바에 하나 VS. 페이지마다 하나', en: '4. Where to put search: one in the navigation bar vs. one on each page' }, body: {} },
        { id: 'search-background', order: 5.2, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '페이지마다 사용자가 찾으려는 것이 다르다.', en: 'What users look for differs from page to page.' } }] },
            { type: 'list', items: [
              { ko: '목표 페이지: 특정 팀원의 목표 카드를 찾는 검색창이 필요하다.', en: 'Goals page: search for a specific team member’s goal card.' },
              { ko: '가이드 페이지: 특정 가이드 카드를 찾는 검색창이 필요하다.', en: 'Guides page: search for a specific guide card.' },
              { ko: '단어장 페이지: 특정 단어를 찾는 검색창이 필요하다.', en: 'Vocabulary page: search for a specific word.' },
            ] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '그래서 클로드와 논의했는데, 클로드가 B시안을 제안했다. 하지만 동의할 수 없었다.', en: 'So I discussed it with Claude, and Claude proposed option B. I could not agree.' } }] },
          ]) },
        { id: 'search-question', order: 5.3, type: 'text', heading: { ko: '고민', en: 'The question' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: 'A. 네비게이션 바에 검색창 하나만\nB. 각 페이지마다 검색창 하나씩', en: 'A. One search box in the navigation bar\nB. One search box on each page' } }] },
          ]) },
        { id: 'search-decision', order: 5.4, type: 'text', heading: { ko: '판단, 결정', en: 'Assessment and decision' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '네비게이션 바에 검색창을 하나만 두는 A안을 선택했다.', en: 'I chose A: a single search box in the navigation bar.' } }] },
            { type: 'list', items: [
              { ko: '많은 사람에게 “검색창은 네비게이션 바에 있다”는 멘탈 모델(머릿속에 이미 자리 잡은 예상)이 있다.', en: 'Many people already have the mental model (an expectation they bring with them) that search lives in the navigation bar.' },
              { ko: '검색창 하나로 찾고 결과를 페이지별로 나누어 보는 UI도 많이 쓰여서 익숙하다. 예를 들어 인스타그램은 키워드를 검색하면 결과를 탭별로 나누어 보여 준다.', en: 'A single search whose results are split by page is also common and familiar. Instagram, for example, shows the results of a keyword search in separate tabs.' },
            ] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: 'B안은 그 페이지에서 무엇을 찾는지 바로 보인다는 장점이 있다. 이 장점은 검색창 안내 문구를 페이지에 맞게 바꿔서(예: 목표 페이지에서는 “팀원 이름 검색”) 채울 계획이다.', en: 'B has the advantage of showing right away what you can search for on that page. I plan to make up for it by changing the placeholder text to match the page (for example, “Search by team member” on the goals page).' } }] },
          ]) },
        { id: 'search-results', order: 5.5, type: 'text', heading: { ko: '결과 화면', en: 'Results screen' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '지금 검색창은 단어만 찾는다. 목표와 가이드까지 찾는 결과 화면은 아래처럼 만들 계획이다.', en: 'The search box currently finds words only. I plan to build the results screen that also covers goals and guides as follows.' } }] },
            { type: 'list', items: [
              { ko: '결과를 ‘목표, 가이드, 단어장’ 세로 그룹으로 나누어 보여 준다. 이유는 5번에 적었다.', en: 'Show the results in vertical groups: Goals, Guides, and Words. Section 5 explains why.' },
              { ko: '결과가 없으면 “검색 결과가 없어요. 다른 단어로 검색해보세요.”라고 알려 준다. 지금 단어 검색에 적용되어 있다.', en: 'When nothing is found, say “No results. Try another word.” This already works for word search.' },            ] },
          ]) },
        { id: 'search-check', order: 5.6, type: 'text', heading: { ko: '확인할 것', en: 'What to check' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '사용성 테스트에서 참가자에게 팀원의 목표 카드, 가이드 카드, 단어를 하나씩 찾아 달라고 할 계획이다. 네비게이션 바의 검색창을 바로 쓰는지, 원하는 결과를 찾아내는지 확인한다.', en: 'In a usability test I plan to ask participants to find a team member’s goal card, a guide card, and a word. I will check whether they go straight to the search box in the navigation bar and whether they find what they want.' } }] },
          ]) },
        { id: 'title-results', order: 5.7, type: 'text', heading: { ko: '5. 검색 결과 화면: 좌우 탭형 VS. 세로 그룹형', en: '5. Search results: side-by-side tabs vs. vertical groups' }, body: {} },
        { id: 'results-background', order: 5.75, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '이 웹사이트의 메뉴는 목표, 가이드, 단어장 3개다. 키워드를 하나 검색하면 검색 결과 화면에서 그 3개 메뉴에 해당하는 모든 결과를 보여 준다. 이 검색 결과 화면 UI를 어떻게 할 것인지 정해야 했다.', en: 'This website has three menus: Goals, Guides, and Words. When you search for a keyword, the results screen shows everything that matches from all three. I had to decide what that screen should look like.' } }] },
          ]) },
        { id: 'results-question', order: 5.8, type: 'text', heading: { ko: '고민', en: 'The question' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '일반적으로 검색 결과 화면은 좌우 탭형을 많이 쓴다. 하지만 그렇게 하면 네비게이션 바와 검색 결과 탭이 똑같아진다. 똑같은 것 2개가 중복되는 것처럼 보일 수 있다.', en: 'Results screens commonly use side-by-side tabs. Here, though, the result tabs would be identical to the navigation bar, which could look like the same thing shown twice.' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '그렇다고 네이버, 구글처럼 검색창을 맨 위로 올릴 수도 없었다. 검색이 메인 기능인 웹사이트가 아니기 때문이다.', en: 'Nor could I move the search box to the very top as Naver or Google do, because search is not the main feature of this website.' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: 'A. 좌우 탭형: 결과를 탭으로 나누어 좌우로 넘겨 본다\nB. 네이버, 구글처럼 검색창을 맨 위로 올리고 그 아래에 탭을 표시한다\nC. 세로 그룹형: 목표, 가이드, 단어장 제목 아래에 결과를 묶어 위에서 아래로 보여 준다', en: 'A. Side-by-side tabs: split the results into tabs and switch between them\nB. Like Naver or Google: move the search box to the very top and show tabs below it\nC. Vertical groups: list the results top to bottom under Goals, Guides, and Words headings' } }] },
          ]) },
        { id: 'results-decision', order: 5.85, type: 'text', heading: { ko: '판단, 결정', en: 'Judgment and decision' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '좌우 탭 없이 결과를 묶어 보여 주는 세로 그룹형(C안)을 선택했다.', en: 'I chose C, vertical groups, which shows the results in groups without side-by-side tabs.' } }] },
            { type: 'list', items: [
              { ko: '네비게이션 바의 메뉴와 같은 글자가 두 줄로 겹치지 않는다.', en: 'The menu words in the navigation bar are not repeated on a second row.' },
              { ko: '결과가 한 번에 다 보인다.', en: 'All the results are visible at once.' },
              { ko: '빈 화면이 적다.', en: 'Empty screens are less frequent.' },
              { ko: '이 사이트는 검색 결과의 양이 적다. 탭은 종류마다 결과가 수십 개일 때 유리하다.', en: 'This site returns few results. Tabs pay off when each kind has dozens of them.' },
            ] },
          ]) },
        { id: 'image-design-system', order: 9.1, type: 'image', imageUrl: '/images/projects/learning-website/usability-03.png', originalWidth: 1520, originalHeight: 950,
          altText: { ko: 'Carbon 대조표와 “대조 검사는 push 직전에만 자동으로 돈다”는 문장을 확대해 보여 주는 화면', en: 'Screens zooming in on the Carbon reference table and on the note that the check runs automatically only right before a push' } },
        { id: 'title-02', order: 9, type: 'text', heading: { ko: '클로드가 디자인 시스템을 따르지 않는 문제, 해결방법', en: 'The problem of Claude not following the design system, and how I fixed it' }, body: {}, grouped: true },
        { id: 'text-05b', order: 9.2, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: 'Carbon은 IBM이 만든 디자인 시스템이다. 이 프로젝트는 IBM의 Carbon 디자인 시스템 정책을 따르고 있고, 세부 사항은 이 프로젝트에 맞게 변경하거나 추가해서 사용하고 있다. 클로드에게도 Carbon 정책을 참고해서 만들라고 문서에 적어두었다.', en: 'Carbon is a design system made by IBM. This project follows the policies of IBM’s Carbon design system, and its details are changed or extended to fit this project. I also wrote in the project documents that Claude should refer to the Carbon policies when building.' } }] },
          ]) },
        { id: 'text-06', order: 9.4, type: 'text', heading: { ko: '원인', en: 'Cause' },
          body: both([
            { type: 'list', items: [
              { ko: '클로드가 Carbon 공식 값을 확인하지 않고 만들었다. 지적받기 전에는 만들기 전에도, 만든 뒤에도 Carbon을 열어보지 않았다.', en: 'Claude built without checking the official Carbon values. Before it was corrected, it did not open Carbon either before or after building.' },
              { ko: '이미 있던 우리 코드의 값을 Carbon 값이라고 가정했다. Carbon에 없는 36px 버튼을 그대로 썼다.', en: 'It assumed the values already in our code were Carbon values. It kept a 36px button that does not exist in Carbon.' },
              { ko: '"화면이 동작한다"만 확인했고 "Carbon 값과 같은가"는 확인하지 않았다. 글자 굵기는 브라우저 기본값 700이 그대로 나왔다.', en: 'It checked only that the screen works, not that the values match Carbon. The font weight came out as the browser default of 700.' },
              { ko: '지적받은 한 곳만 고쳤고 같은 종류의 다른 컴포넌트는 점검하지 않았다. 같은 실수가 반복됐다.', en: 'It fixed only the one spot that was pointed out and did not check other components of the same kind, so the same mistake repeated.' },
              { ko: '"Carbon을 참고하라"는 말만 있었고, 어길 때 막는 장치가 없었다. 지키는 것이 클로드의 기억에만 달려 있었다.', en: 'There was only the instruction to "refer to Carbon" and nothing that stopped a violation. Following it depended only on Claude’s memory.' },
            ] },
          ]) },
        { id: 'text-07', order: 9.6, type: 'text', heading: { ko: '해결', en: 'Fix' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '사람이 매번 지적하지 않아도 되도록 규칙을 문서와 자동 검사로 바꿨다.', en: 'So that people do not have to point out mistakes every time, I turned the rules into documents and automatic checks.' } }] },
            { type: 'list', items: [
              { ko: 'Carbon 대조표를 만들었다. 버튼·탭·태그·팝업·드롭다운의 높이, 좌우 패딩, 글자 굵기, 간격 값을 Carbon 공식 문서에서 가져와 정리했다. 화면 부품을 만들거나 고치기 전에 이 표를 먼저 읽는 것을 프로젝트 작업 지침에 넣었다.', en: 'I made a Carbon reference table. It collects height, horizontal padding, font weight, and spacing for buttons, tabs, tags, popups, and dropdowns from the official Carbon documentation. The project guidelines now say to read this table before building or changing a screen part.' },
              { ko: '표에 없는 부품은 만들기 전에 공식 명세를 읽는다. Content switcher는 명세를 먼저 읽고 값을 표에 추가한 뒤 만들었다.', en: 'For a part missing from the table, I read the official specification before building it. For the content switcher, I read the specification first, added its values to the table, and then built it.' },
              { ko: '값은 토큰으로만 쓴다. 높이·간격·굵기는 Carbon 값만 토큰으로 두고, CSS에는 토큰만 쓰게 했다.', en: 'Values are used only as tokens. Only Carbon values are kept as tokens for height, spacing, and weight, and the CSS uses tokens only.' },
              { ko: '자동 검사 스크립트를 만들었다. Carbon에 없는 크기나 모르는 입력 종류가 있으면 검사가 실패한다. 토큰 낭비를 줄이려고 GitHub에 올리기 직전에만 돌게 했다.', en: 'I wrote an automatic check script. The check fails when it finds a size that Carbon does not have or an input type it does not know. To avoid wasting tokens, it runs only right before pushing to GitHub.' },
              { ko: 'Carbon을 따르는 것을 기본 원칙으로 정했다. 다른 값을 쓰고 싶으면 Carbon의 선택지와 현재 값을 보여 주고 사람이 고르게 했다.', en: 'Following Carbon is the default rule. To use a different value, Claude shows Carbon’s options and the current value, and a person chooses.' },
            ] },
          ]) },
        { id: 'text-08', order: 9.8, type: 'text', heading: { ko: '배운 점', en: 'What I learned' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '클로드에게 "참고하라"고 말하는 것만으로는 부족했다. 기준 문서를 만들기 전에 읽게 하고, 어긴 것은 웹사이트에 배포하기 전에 기계가 잡게 해야 했다.', en: 'Telling Claude to "refer to" a standard was not enough. It has to read the reference document before building, and a machine has to catch violations before they are deployed to the website.' } }] },
          ]) },
        { id: 'title-usertest', order: 8, type: 'text', heading: { ko: '언제 "실제 사용자" 대상 테스트를 해야 할까?', en: 'When should you test with "real users"?' }, body: {}, grouped: true },
        { id: 'usertest-background', order: 8.1, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '실제 사용자 대상 테스트는 품이 많이 드는 작업이며 위험도 따른다.', en: 'Testing with real users takes a lot of work and carries risk.' } }, { type: 'text', text: { ko: ' 개인 프로젝트라면 언제, 얼마나 테스트하든 크게 문제 될 것이 없지만 회사 일은 다르다.', en: ' On a personal project it hardly matters when or how much you test, but work at a company is different.' } }] },
            { type: 'list', items: [
              { ko: '데드라인이 있고, 기한 안에 정해진 산출물을 만들어야 한다.', en: 'There are deadlines, and specific deliverables are due by them.' },
              { ko: '바쁜 개발팀에게 아무 때나 이것저것 테스트 협조를 부탁할 수 없다.', en: 'You cannot ask a busy development team to help with one test after another at any time.' },
              { ko: '인터뷰는 사례금도 준비해야 하는데, 회사 예산이 정해져 있어서 제한된 인원과 인터뷰를 진행해야 한다.', en: 'Interviews need participant fees, and because the company budget is fixed, they have to be held with a limited number of people.' },
            ] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '그래서 모든 궁금증을 다 테스트해 볼 수는 없고, 신중하게 테스트 계획을 세워 진행해야 한다.', en: 'So not every question can be tested, and testing has to follow a careful plan.' } }] },
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '실제 사용자를 대상으로 하는 대표적인 방법이 A/B 테스트다. 사용자를 나누어 서로 다른 안을 보여 주고, 어느 안의 성과가 더 좋은지 비교한다. ', en: 'A/B testing is a common way to test with real users: users are split into groups, each sees a different version, and the results are compared. ' } }, { type: 'text', text: { ko: '다만 모든 경우에 맞는 방법은 아니다.', en: 'It does not suit every case, though.' } }] },
          ]) },
        { id: 'usertest-fit', order: 8.3, type: 'text', heading: { ko: 'A/B 테스트가 적합한 경우', en: 'When A/B testing fits' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'highlight', text: { ko: '구매, 가입, 재방문처럼 명확한 성과를 개선하고 싶을 때다.', en: 'When you want to improve a clear outcome such as purchases, sign-ups, or return visits.' } }, { type: 'text', text: { ko: ' 예를 들면 다음과 같다.', en: ' For example:' } }] },
            { type: 'list', items: [
              { ko: 'CTA 버튼(가입, 구매처럼 행동을 이끄는 버튼)의 클릭률을 높이고 싶을 때', en: 'You want to raise the click rate of a CTA button (a button that prompts an action, such as sign up or buy)' },
              { ko: '페이지 레이아웃을 B안으로 바꾸면 전환율(원하는 행동을 한 사람의 비율)이 기존보다 높아지는지 확인하고 싶을 때', en: 'You want to know whether changing the page layout to option B raises the conversion rate (the share of people who take the action you want)' },
              { ko: 'A, B, C안 중 어떤 레이아웃이 전환율을 가장 높이는지 알고 싶을 때', en: 'You want to know which of layouts A, B, and C raises conversion the most' },
              { ko: '특정 문구를 B안으로 바꾸면 전환율이 기존보다 높아지는지 확인하고 싶을 때', en: 'You want to know whether changing a piece of copy to option B raises conversion' },
              { ko: 'A, B, C 문구 중 어떤 문구가 전환율을 가장 높이는지 알고 싶을 때', en: 'You want to know which of copy A, B, and C raises conversion the most' },
            ] },
          ]) },
        { id: 'usertest-unfit', order: 8.5, type: 'text', heading: { ko: 'A/B 테스트가 적합하지 않은 경우', en: 'When A/B testing does not fit' },
          body: both([
            { type: 'list', items: [
              { ko: '방문자가 적어 통계적으로 의미 있는 결과를 얻기 어려울 때', en: 'There are too few visitors to get a statistically meaningful result' },
              { ko: '여러 디자인 요소를 동시에 바꿔 각각의 효과를 나누어 보기 어려울 때', en: 'Several design elements change at once, so their effects cannot be separated' },
              { ko: '사용자가 왜 그런 행동을 하는지 원인을 알고 싶을 때', en: 'You want to understand why users behave the way they do' },
              { ko: '명확한 성과 지표가 없을 때', en: 'There is no clear success metric' },
            ] },
          ]) },
        { id: 'usertest-survey', order: 8.7, type: 'text', heading: { ko: '설문, 인터뷰', en: 'Surveys and interviews' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: '위 테스트 결과의 자세한 이유와 맥락이 궁금할 때 추가로 진행한다.', en: 'Run them in addition when you want to know the detailed reasons and context behind the test results.' } }] },
          ]) },
        { id: 'image-ai-check', order: 7.1, type: 'image', imageUrl: '/images/projects/learning-website/usability-01.png', originalWidth: 1520, originalHeight: 950,
          altText: { ko: '앤트로픽의 skills 폴더와 직접 만든 사용성 점검 항목(5~7번)을 확대해 보여 주는 화면', en: 'Screens zooming in on Anthropic’s skills folder and on items 5 to 7 of my own usability checklist' } },
        { id: 'title-ai-check', order: 7, type: 'text', heading: { ko: 'AI로 사용성 점검하는 방법', en: 'How to check usability with AI' }, body: {}, grouped: true },
        { id: 'ai-background', order: 7.2, type: 'text', heading: { ko: '배경', en: 'Background' },
          body: both([
            { type: 'paragraph', parts: [
              { type: 'text', text: { ko: '사용성 점검에 AI를 활용하고 있다. ', en: 'I use AI to check usability, combining ' } },
              { type: 'highlight', text: { ko: '앤트로픽이 만든 디자인 스킬', en: 'the design skills made by Anthropic' } },
              { type: 'text', text: { ko: '(AI에게 일하는 방식을 적어 둔 지침)과 ', en: ' (instructions that tell the AI how to do a job) with ' } },
              { type: 'highlight', text: { ko: '내가 만든 스킬', en: 'a skill I wrote myself' } },
              { type: 'text', text: { ko: '을 함께 쓴다. 두 가지를 억지로 합치지 않고, 필요에 따라 섞어 쓴다.', en: '. I do not force the two into one; I mix them as each task needs.' } },
            ] },
          ]) },
        { id: 'ai-my-skill', order: 7.4, type: 'text', heading: { ko: '내가 만든 스킬', en: 'The skill I wrote' },
          body: both([
            { type: 'paragraph', parts: [{ type: 'text', text: { ko: 'PRD(제품 요구사항 문서) 항목과 작업 흐름 검토 항목으로 구성했다.', en: 'It is made up of PRD (product requirements document) items and workflow review items.' } }] },
            { type: 'table', head: [{ ko: '항목', en: 'Item' }, { ko: '하는 일', en: 'What it does' }], rows: [
              [{ ko: '1~4. PRD', en: '1–4. PRD' }, { ko: '제품 요구사항 문서 내용 정리', en: 'Sets out the product requirements document' }],
              [{ ko: '5. 주요 작업 흐름', en: '5. Key task workflows' }, { ko: '사용자의 행동 의도, 입력 방식별 행동, 상황별 화면 표시, 각종 오류 검토', en: 'Reviews user intent, behavior by input method, what the screen shows in each situation, and errors' }],
              [{ ko: '6. 컴포넌트 적합성', en: '6. Component fit' }, { ko: '버튼, 입력칸 같은 화면 부품이 상황에 맞는지 검토', en: 'Checks whether screen parts such as buttons and fields suit their use' }],
              [{ ko: '7. 보이스톤', en: '7. Voice and tone' }, { ko: '화면 문구의 말투 검토', en: 'Reviews the voice of the on-screen copy' }],
            ] },
          ]) },
        { id: 'ai-anthropic-skills', order: 7.3, type: 'text', heading: { ko: '앤트로픽의 디자인 스킬', en: 'Anthropic’s design skills' },
          body: both([
            { type: 'table', head: [{ ko: '스킬', en: 'Skill' }, { ko: '하는 일', en: 'What it does' }], rows: [
              [{ ko: 'design-critique', en: 'design-critique' }, { ko: '디자인의 사용성, 시각적 위계, 일관성 평가', en: 'Evaluates usability, visual hierarchy, and consistency' }],
              [{ ko: 'design-system', en: 'design-system' }, { ko: '디자인 토큰, 컴포넌트, 패턴 관리', en: 'Manages design tokens, components, and patterns' }],
              [{ ko: 'ux-copy', en: 'ux-copy' }, { ko: '짧은 안내 문구, 오류 메시지, 첫 사용 안내 작성', en: 'Writes microcopy, error messages, and onboarding text' }],
              [{ ko: 'accessibility-review', en: 'accessibility-review' }, { ko: '웹 접근성 기준(WCAG 2.1 AA) 점검', en: 'Checks accessibility against WCAG 2.1 AA' }],
              [{ ko: 'user-research', en: 'user-research' }, { ko: '사용자 인터뷰, 설문, 사용성 테스트 분석', en: 'Analyzes user interviews, surveys, and usability tests' }],
              [{ ko: 'design-handoff', en: 'design-handoff' }, { ko: '개발자에게 전달할 디자인 명세서 작성', en: 'Writes design specs to hand to developers' }],
            ] },
          ]) },
        ] },
    ],
    facts: [
      { label: { ko: '간략 소개', en: 'Overview' }, value: { ko: '대시보드 서비스. 각자 자신의 앱을 만들어 출시하는 프로젝트 팀이 각자의 현황을 파악할 수 있는 대시보드이다. 습관 형성 앱과 비슷하지만 목표가 ‘앱 출시’라는 점이 다르다.', en: 'A dashboard service. It is a dashboard where a project team, each member building and launching their own app, can check where each of them stands. It is similar to a habit-building app, except that the goal is launching an app.' } },
      { label: { ko: '핵심 제공 가치', en: 'Core value' }, value: { ko: '함께 성장하는 즐거움', en: 'The joy of growing together' } },
      { label: { ko: '비즈니스 목표', en: 'Business goal' }, value: { ko: '리텐션(재방문)율 높이기. 아직 사용자가 없어 비교할 기준 수치는 없다.', en: 'Raise the retention (return visit) rate. There are no users yet, so there is no baseline to compare with.' } },
    ],
    description: { ko: '앱 개발 모임 참가자를 모집한 적이 있다. 각자 본인의 앱을 만드는 모임이다. 일주일 동안 약 60~70개의 댓글과 DM으로 참가하고 싶다는 연락을 받았다. 혼자서도 만들 수 있는데 굳이 모임에 참가하려는 심리가 궁금했다. 집에서 공부할 수 있는데도 도서관에 가서 공부하고, 온라인 강의를 들을 수 있는데도 오프라인 학원에 등록하고, 집에서 홈트할 수 있는데도 헬스장에 가는 것과 비슷한 심리라고 생각했다.\n\n그 심리를 더 들여다보고 싶었고, 실제 사용자가 있는 제품으로 사용성 테스트도 해 보고 싶었다. 그래서 단어 암기용으로 만들어 둔 사이트를 약간 개편해서 이 사이트로 만들고 운영하게 됐다.', en: 'I once recruited participants for an app-building group, where each person makes their own app. In one week I received about 60 to 70 comments and DMs from people who wanted to join. I was curious why people would join a group when they could build alone. I thought it was similar to going to a library to study when you could study at home, signing up for an offline class when you could take an online course, or going to a gym when you could work out at home.\n\nI wanted to look into that more closely, and I also wanted to run usability tests on a product with real users. So I reworked a site I had made for memorizing terms and turned it into this site, which I now run.' },
    contentBlocks: [
      { id: 'image-01', order: 2, type: 'image', imageUrl: '/images/projects/learning-website/01.jpg', originalWidth: 1617, originalHeight: 1491,
        altText: { ko: 'AI 직원 만드는 방법 목록 화면. 마케터, 디자이너 등 역할별 안내 카드', en: 'List of guides for building AI staff, with cards for roles such as marketer and designer' } },
      { id: 'image-02', order: 3, type: 'image', imageUrl: '/images/projects/learning-website/02.jpg', originalWidth: 1617, originalHeight: 15456,
        altText: { ko: '웹·앱 UX/UI 디자이너 만들기 안내 전체 화면. 기획부터 검증까지 단계별 설명과 요청 문장 예시', en: 'Full guide to building a web and app UX/UI designer: step-by-step explanations from planning to validation with example prompts' } },
      { id: 'image-03', order: 4, type: 'image', imageUrl: '/images/projects/learning-website/03.jpg', originalWidth: 1632, originalHeight: 957,
        altText: { ko: '용어 플래시카드 학습 화면. 프로토타입 카드와 몰라요, 알아요 버튼', en: 'Flashcard study screen with a "Prototype" card and buttons for unknown and known' } },
    ],
  },
  // List card only: it opens the usability page of the learning-website project (see "path" in portfolio.json).
  'dashboard-usability-improvement': { endDate: '2026-11', contentBlocks: [] },
  'recipe-website': {
    endDate: '2026-10',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '기획&디자이너(본인)', en: 'Planner & designer (me)' }, count: 1 }],
    tools: ['VSCode', 'Codex', 'Claude Code', 'Figma'],
    description: { ko: '탄단지(탄수화물·단백질·지방) 균형을 맞추기 위해 레시피를 기록하는 웹사이트다.\n\n인스타그램과 유튜브를 보며 요리할 때 불편한 점이 많아서, 요리할 때 편하게 볼 수 있는 웹사이트를 만들었다.', en: 'A website for recording recipes with a balance of carbohydrates, protein, and fat.\n\nCooking while following Instagram and YouTube was inconvenient, so I built a website that is easy to read while cooking.' },
    contentBlocks: [
      { id: 'image-01', order: 2, type: 'image', imageUrl: '/images/projects/recipe-website/01.jpg', originalWidth: 1617, originalHeight: 1539,
        altText: { ko: '레시피 목록 화면. 분류 필터와 사진, 별점, 탄단지와 열량이 보이는 레시피 카드', en: 'Recipe list with category filters and cards showing photo, rating, macros, and calories' } },
      { id: 'image-02', order: 3, type: 'image', imageUrl: '/images/projects/recipe-website/02.jpg', originalWidth: 1617, originalHeight: 2083,
        altText: { ko: '피자 레시피 상세 화면. 재료별 양과 탄단지 표, 인분 계산, 만드는 법', en: 'Pizza recipe detail with an ingredient and macro table, serving calculator, and method' } },
    ],
  },
  'counseling-website': {
    endDate: '2026-10',
    period: TWO_WEEKS,
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '기획&디자이너(본인)', en: 'Planner & designer (me)' }, count: 1 }],
    tools: ['VSCode', 'Codex', 'Claude Code', 'Figma'],
    description: { ko: '책, 영화, SNS 영상 등에서 접하고 기록해 둔 도움이 되는 문장들을 상황에 맞게 분류한 서비스다.\n\n평소에 와닿은 문장을 노션에 잘 기록해 두지만 정작 다시 보지는 않게 돼서, 좀 더 자주 들여다보려고 만들었다. 주변 사람에게 힘이 되고 위로가 되는 이야기를 해주고 싶을 때도 활용할 수 있다.\n\n상담 선생님 캐릭터 \'칠은영\' 콘셉트로 만들었다.', en: 'A service that sorts helpful sentences collected from books, films, and social videos by situation.\n\nI kept saving sentences that moved me in Notion but rarely read them again, so I built this to revisit them more often. It also helps when I want to say something comforting to someone.\n\nIt is designed around a counselor character named \'Chil Eun-young\'.' },
    contentBlocks: [
      { id: 'image-01', order: 2, type: 'image', imageUrl: '/images/projects/counseling-website/01.jpg', originalWidth: 1617, originalHeight: 1210,
        altText: { ko: '감정 선택 화면. 지금 느끼는 감정 단어를 고르고 맞춤 문장을 만나는 버튼', en: 'Emotion picker: choose words for how you feel and open matching sentences' } },
      { id: 'image-02', order: 3, type: 'image', imageUrl: '/images/projects/counseling-website/02.jpg', originalWidth: 1617, originalHeight: 6068,
        altText: { ko: '무기력 감정을 골랐을 때의 문장 카드 목록 전체 화면', en: 'Full list of sentence cards shown after choosing lethargy' } },
    ],
  },
}
export const projects = portfolio.projects.map(project => ({
  ...project,
  year: (project as { year?: string }).year,
  siteUrl: (project as { siteUrl?: string }).siteUrl,
  pinLast: (project as { pinLast?: boolean }).pinLast ?? false,
  // A list card can point at a separate page of another project instead of its own detail page.
  path: (project as { path?: string }).path,
  slug: project.id,
  category: project.type === 'uxui' ? 'UX/UI' : 'UI Design',
  shortDescription: project.summary,
  displayOrder: project.order,
  isPublished: project.published,
  detail: projectDetails[project.id] ?? { contentBlocks: [] },
}))
export const projectPath = (project: { slug: string; path?: string }) => project.path ?? `/work/${project.slug}`
export function publishedProjects() {
  return projects.filter(project => project.isPublished).sort((a, b) => a.displayOrder - b.displayOrder)
}
