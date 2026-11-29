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
}
export type TextPart = { type: 'text' | 'strong'; text: Localized } | { type: 'link'; text: Localized; href: string }
export type TextBody = string | ({ type: 'paragraph'; parts: TextPart[] } | { type: 'list'; items: Localized[] })[]
export type ContentBlock =
  | ({ id: string; order: number; type: 'image' } & ProjectImage)
  | { id: string; order: number; type: 'imageGroup'; images: ProjectImage[]; columns?: number }
  | { id: string; order: number; type: 'text'; heading?: Localized; body: Partial<Record<'ko' | 'en', TextBody>> }
export interface ProjectDetailData {
  isTemporaryInformation?: boolean
  startDate?: string
  endDate?: string
  device?: Localized
  teamMembers?: { role: Localized; count?: number }[]
  contributions?: { role: Localized; percentage: number }[]
  tools?: string[]
  contentBlocks: ContentBlock[]
  seo?: { title?: Localized; description?: Localized; image?: string }
}
// Add startDate, endDate, teamMembers, contributions, and tools only when the real values are known.
export const projectDetails: Record<string, ProjectDetailData> = {
  'airbnb-experience-conversion': {
    endDate: '2026-08',
    device: { ko: '모바일', en: 'Mobile' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    tools: ['Figma', 'Excel', 'ChatGPT'],
    contributions: [{ role: { ko: '리서치·기획·디자인', en: 'Research, planning, and design' }, percentage: 100 }],
    contentBlocks: [
      { id: 'slide-01', order: 1, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/01.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '한 장 요약. 작업물 정보와 개선 전후 지도 화면. 페인포인트는 체험 상품과 내 여행 루트의 적합성 판단 불편, 솔루션은 여행지와 체험 장소의 거리를 지도에 표시하기', en: 'One-page summary with project facts and before/after map screens. Pain point: hard to judge how an experience fits the travel route. Solution: show the distance on the map' } },
      { id: 'slide-02', order: 2, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/02.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '목차. 한 장 요약, 사용자 조사, 문제정의와 솔루션, 테스트와 결론', en: 'Contents: one-page summary, user research, problem definition and solution, test and conclusion' } },
      { id: 'slide-03', order: 3, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/03.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '한 장 요약. 체험 메뉴 소개와 개선 전후 비교. 구글맵을 오가야 하는 불편을 여행 루트를 지도에 표시해 해결', en: 'One-page summary: the experiences menu and a before and after comparison. Showing the travel route on the map removes switching to Google Maps' } },
      { id: 'slide-04', order: 4, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/04.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '사용자 조사. 이해관계자 지도에서 여행객을 핵심 타겟으로 설정', en: 'User research: stakeholder map with travelers chosen as the core target' } },
      { id: 'slide-05', order: 5, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/05.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '사용자 조사. 체험 메뉴를 둘러보고 예약 없이 이탈한 여행객 퍼소나 세 명과 페인포인트 세 가지. 이번 작업은 거리 파악 불편을 다룸', en: 'Three traveler personas who browsed experiences without booking, and three pain points. This project addresses judging distance' } },
      { id: 'slide-06', order: 6, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/06.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '사용자 조사. 여행 결정부터 체험 당일까지의 스토리보드와 체험상품 예약 고객여정지도의 페인포인트 세 가지', en: 'User research: storyboard from trip decision to the experience day, and three pain points on the booking customer journey map' } },
      { id: 'slide-07', order: 7, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/07.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '키파인딩과 인사이트. 구매 전 비교와 적합성 확인을 하며 필요한 정보가 다른 앱에 흩어져 있어, 적합성 확인이 편리해야 함', en: 'Key findings and insight: people compare and check fit using information spread across other apps, so checking fit should be easy' } },
      { id: 'slide-08', order: 8, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/08.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '문제정의와 솔루션. 상세페이지 지도에 여행지 위치와 이동시간을 표시하는 아이디어와 시나리오, 단점과 보완 방법', en: 'Problem definition and solution: showing my places and travel time on the detail page map, with scenarios, drawbacks, and remedies' } },
      { id: 'slide-09', order: 9, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/09.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '솔루션 테스트 계획. 현재 디자인과 개선안을 모두 사용해 보고 쉬운 정도를 설문하는 방법과 사용 흐름도', en: 'Test plan: participants use both current and improved designs and rate ease, with a user flow chart' } },
      { id: 'slide-10', order: 10, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/10.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '솔루션 화면. 체험 상품 목록에서 상세페이지로 이동해 지도에서 내 여행 루트와 이동시간 확인', en: 'Solution screens: from the experience list to a detail map showing my route and travel time' } },
      { id: 'slide-11', order: 11, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/11.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '솔루션 화면. 여행 루트 목록 바텀시트, 자유 형식 입력, 일정 붙여넣기', en: 'Solution screens: route list bottom sheet, free-form input, and pasted itinerary' } },
      { id: 'slide-12', order: 12, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/12.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '솔루션 화면. 일정 분석 중 안내, 날짜별로 정리된 여행 루트, 등록 완료', en: 'Solution screens: analysis in progress, route organized by day, and registration complete' } },
      { id: 'slide-13', order: 13, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/13.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '솔루션 화면. 새 루트가 반영된 상세페이지, 지도 전체화면, 여행 메뉴에 저장된 루트', en: 'Solution screens: updated detail page, full-screen map, and saved routes in the Trips menu' } },
      { id: 'slide-14', order: 14, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/14.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '테스트 결과. 쉬운 정도 7점 만점 평균이 현재 3.17점, 개선안 6.67점. 참여자 10명, 변동계수는 23.8%와 7.7%. 개선안 채택', en: 'Test result: average ease out of 7 was 3.17 for the current design and 6.67 for the improved one (10 participants, variation 23.8% and 7.7%). Improved design adopted' } },
      { id: 'slide-15', order: 15, type: 'image', imageUrl: '/images/projects/airbnb-experience-conversion/15.jpg', originalWidth: 1920, originalHeight: 1080,
        altText: { ko: '마무리 화면. 상품 탐색은 하지만 결제하지 않는 사용자를 위한 구매 전환 UX 개선. 리서치, 기획, 디자인 단독 수행', en: 'Closing slide: conversion UX for users who browse but do not pay. Research, planning, and design done solo' } },
    ],
  },
  'used-car-website': {
    endDate: '2024-05',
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
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    tools: ['Figma'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/soymilk-detail-page/full.jpg', originalWidth: 860, originalHeight: 21445,
      altText: { ko: '두유 상품 상세페이지 전체 화면. 고민 제기, 제품 특징, 비교, 후기, 네 가지 맛과 상품 정보 순서', en: 'Full soy milk product page: concerns, features, comparison, reviews, four flavors, and product information' },
    }],
  },
  'tower-heater-detail-page': {
    endDate: '2026-11',
    device: { ko: 'PC, 모바일', en: 'Desktop, Mobile' },
    teamMembers: [{ role: { ko: '개인 작업', en: 'Solo project' } }],
    tools: ['Figma', 'Claude Code (Skills · Harness)'],
    contentBlocks: [{
      id: 'full', order: 1, type: 'image', imageUrl: '/images/projects/tower-heater-detail-page/full.jpg', originalWidth: 780, originalHeight: 10334,
      altText: { ko: '타워형 온풍기 상세페이지 전체 화면. 사용 장면, 리모컨, 크기와 무게, 색상, 사용 전 안내, 상세 사양 순서', en: 'Full tower heater product page: use scenes, remote, size and weight, colors, cautions, and specifications' },
    }],
  },
}
export const projects = portfolio.projects.map(project => ({
  ...project,
  year: (project as { year?: string }).year,
  slug: project.id,
  category: project.type === 'uxui' ? 'UX/UI' : 'UI Design',
  shortDescription: project.summary,
  displayOrder: project.order,
  isPublished: project.published,
  detail: projectDetails[project.id] ?? { contentBlocks: [] },
}))
export function publishedProjects() {
  return projects.filter(project => project.isPublished).sort((a, b) => a.displayOrder - b.displayOrder)
}
