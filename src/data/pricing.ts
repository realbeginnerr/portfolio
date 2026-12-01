// 비용안내 화면의 금액·구성 원본. 근거는 docs/pricing-plan.md(PC에만 보관).
// 빈 문자열은 아직 정하지 않은 항목이다. 화면에서 지우지 않고 빈칸으로 둔다.
import type { Language } from '../App'

type Text = Record<Language, string>
export type Price = { amount: Text; vat: Text }
export type Row = { label: Text; value: Text }
export type Tier = { name: Text; price: Price; negotiable?: boolean; recommended?: boolean; note?: Text; rows: Row[] }
export type Service = { id: string; name: Text; workType: 'detail' | 'web' | 'app'; note?: Text; tiers: Tier[] }

const t = (ko: string, en: string): Text => ({ ko, en })
const blank = t('', '')
const row = (label: Text, value: Text = blank): Row => ({ label, value })
// 금액 단위는 만원. 부가세(10%)는 금액 옆에 따로 적는다.
// 영어 화면은 달러로, 환율 계산 없이 1만원 = 10달러다(2026-12-01 대표님).
const usd = (man: number) => `$${Math.round(man * 10).toLocaleString('en-US')}`
const price = (man: number): Price => ({
  amount: t(`${man}만원부터`, `From ${usd(man)}`),
  vat: t(`부가세 ${Number((man / 10).toFixed(1))}만원 별도`, `plus ${usd(man / 10)} VAT`),
})

const label = {
  volume: t('기본 분량', 'Base scope'),
  planning: t('기획', 'Planning'),
  design: t('디자인', 'Design'),
  editing: t('이미지 편집', 'Image editing'),
  aiImage: t('AI 이미지 생성·합성', 'AI image creation'),
  photo: t('사진 촬영', 'Photography'),
  development: t('개발', 'Development'),
  server: t('서버·관리자', 'Server and admin'),
  store: t('스토어 등록', 'App store listing'),
  duration: t('작업 기간', 'Turnaround'),
  revisions: t('수정 횟수', 'Revisions'),
  deposit: t('계약금·잔금', 'Deposit and balance'),
  warranty: t('무상 수정 기간', 'Free fix period'),
  extra: t('별도 비용', 'Extra costs'),
}

const included = t('포함', 'Included')
const excluded = t('미포함', 'Not included')
const days = (n: number) => t(`${n}작업일`, `${n} working days`)
const times = (value: string) => t(`${value}회`, value)
const cloud = t('클라우드 서버', 'Cloud server')
const month = t('1개월', '1 month')
const twoWeeks = t('14일', '14 days')

const detailExtra = t('분량 초과 1,000px당 3만원, 원본 파일 결제액의 20%, 촬영', '$30 per extra 1,000px, source files 20% of the fee, photography')
const webExtra = t('도메인·서버, 범위 밖 기능·페이지', 'Domain, server, and features or pages outside the agreed scope')
const appExtra = t('스토어 계정(Apple 연 99달러, Google 1회 25달러), 서버, 문자·지도·결제 서비스', 'Store accounts (Apple US$99 a year, Google US$25 once), server, SMS, map, and payment services')

const detailRows = (v: { volume: Text; planning: Text; ai: Text; duration: Text; revisions: Text }) => [
  row(label.volume, v.volume), row(label.planning, v.planning), row(label.design, included), row(label.editing, included),
  row(label.aiImage, v.ai), row(label.photo, excluded), row(label.duration, v.duration), row(label.revisions, v.revisions),
  row(label.deposit), row(label.warranty), row(label.extra, detailExtra),
]
const webRows = (v: { volume: Text; development: Text; duration: Text; revisions: Text }) => [
  row(label.volume, v.volume), row(label.planning, included), row(label.design, t('포함 (반응형)', 'Included (responsive)')), row(label.editing),
  row(label.development, v.development), row(label.duration, v.duration), row(label.revisions, v.revisions),
  row(label.deposit), row(label.warranty, month), row(label.extra, webExtra),
]
const appRows = (v: { volume: Text; design: Text; server: Text; duration: Text; revisions: Text }) => [
  row(label.volume, v.volume), row(label.planning, t('요구사항·화면 구조 협의', 'Requirements and screen structure')), row(label.design, v.design), row(label.editing),
  row(label.development, t('포함 (iOS·Android)', 'Included (iOS and Android)')), row(label.server, v.server), row(label.store, t('심사 제출 지원', 'Submission support')),
  row(label.duration, v.duration), row(label.revisions, v.revisions), row(label.deposit), row(label.warranty, twoWeeks), row(label.extra, appExtra),
]

export const services: Service[] = [
  {
    id: 'detail-page', workType: 'detail', name: t('상세페이지 디자인', 'Product Page Design'),
    tiers: [
      { name: t('디자인형', 'Design'), price: price(24), rows: detailRows({ volume: t('세로 약 10,000px (약 10섹션)', 'About 10,000px tall (about 10 sections)'), planning: t('미포함 (구성안·원고를 받아 작업해요)', 'Not included (you provide the outline and copy)'), ai: blank, duration: t('약 4작업일', 'About 4 working days'), revisions: times('2~3') }) },
      { name: t('기획+디자인형', 'Planning + design'), recommended: true, price: price(55), rows: detailRows({ volume: t('세로 약 20,000px (약 20섹션)', 'About 20,000px tall (about 20 sections)'), planning: t('포함 (구성·문구)', 'Included (structure and copy)'), ai: t('10개', '10 images'), duration: t('약 9작업일', 'About 9 working days'), revisions: times('5') }) },
      { name: t('기획+디자인 프리미엄형', 'Planning + design premium'), price: price(70), rows: detailRows({ volume: t('세로 약 20,000px (약 20섹션)', 'About 20,000px tall (about 20 sections)'), planning: t('포함 (구성·문구)', 'Included (structure and copy)'), ai: t('20개', '20 images'), duration: t('약 14작업일', 'About 14 working days'), revisions: times('10') }) },
    ],
  },
  {
    id: 'website', workType: 'web', name: t('반응형 웹사이트 제작', 'Responsive Website'),
    tiers: [
      { name: t('랜딩 1페이지', 'Landing page'), price: price(41), rows: webRows({ volume: t('1페이지', '1 page'), development: t('소개 화면·문의 폼', 'Intro page and inquiry form'), duration: t('약 3작업일', 'About 3 working days'), revisions: times('2') }) },
      { name: t('기본 5페이지', 'Standard, 5 pages'), recommended: true, price: price(114), rows: webRows({ volume: t('5페이지', '5 pages'), development: t('데이터 저장·회원 관리·관리자', 'Data storage, member management, admin'), duration: t('약 6작업일', 'About 6 working days'), revisions: times('3') }) },
      { name: t('확장 10페이지', 'Extended, 10 pages'), price: price(274), rows: webRows({ volume: t('10페이지', '10 pages'), development: t('회원·관리자·외부 서비스 연동, 결제는 협의', 'Members, admin, and integrations; payments to be discussed'), duration: t('약 12작업일', 'About 12 working days'), revisions: times('5') }) },
    ],
  },
  {
    id: 'mobile-app', workType: 'web', name: t('모바일 앱 제작', 'Mobile App'),
    note: t('MVP(최소 기능 제품)로 시장 반응부터 확인하는 것을 추천해요.', 'I recommend testing the market response with an MVP (minimum viable product) first.'),
    tiers: [
      { name: t('간단형', 'Simple'), recommended: true, price: price(100), rows: appRows({ volume: t('5화면·기능 2개', '5 screens, 2 features'), design: included, server: cloud, duration: days(20), revisions: times('2') }) },
      { name: t('표준형', 'Standard'), price: price(249), rows: appRows({ volume: t('10화면·기능 5개', '10 screens, 5 features'), design: included, server: cloud, duration: days(35), revisions: times('3') }) },
      { name: t('확장형', 'Extended'), price: price(490), rows: appRows({ volume: t('15화면·기능 8개', '15 screens, 8 features'), design: included, server: t('클라우드 서버·관리자', 'Cloud server and admin'), duration: days(60), revisions: times('4') }) },
    ],
  },
  {
    id: 'usability', workType: 'app', name: t('UXUI 개선', 'UX/UI Improvement'),
    note: t('컨설팅과 개발 비용을 따로 협의해요. 범위에 따라 수백만원 이상이 될 수 있어요.', 'Consulting and development are quoted separately. Larger scopes can cost several thousand dollars or more.'),
    tiers: [
      { name: t('UXUI 개선 컨설팅', 'UX/UI improvement consulting'), negotiable: true, price: price(66), note: t('사전 분석·180분 컨설팅·진단 리포트 기준', 'Based on prior analysis, a 180-minute session, and a report'), rows: [
        row(label.planning, t('포함 (진단·개선안)', 'Included (diagnosis and proposals)')), row(label.editing), row(label.duration, days(7)), row(label.revisions, times('10')),
        row(label.deposit), row(label.warranty), row(label.extra, t('2명 이상 참석, 사용자 조사·참여자 사례비', 'Two or more attendees, user research and participant fees')),
      ] },
      { name: t('컨설팅 내용 개발', 'Consulting-based development'), negotiable: true, price: price(20), note: t('기능 문제 1건 수정 기준', 'Based on fixing one functional issue'), rows: [
        row(label.planning), row(label.editing), row(label.duration), row(label.revisions), row(label.deposit), row(label.warranty), row(label.extra),
      ] },
    ],
  },
]

export const pricingText = {
  ko: {
    title: '비용안내', menu: '비용안내',
    notice: 'AI를 활용해 제작해요. 표시 금액은 부가세 별도이며 정확한 견적은 상담 후 알려드려요. 빈칸인 항목은 상담할 때 알려드려요.',
    related: '관련 작업물 보기', recommended: '추천', newTab: '새 탭', negotiable: '협의', reference: '참고', undecided: '상담 시 안내',
    seoTitle: '비용안내 | 조정민 — UX/UI Designer', seoDescription: '상세페이지, 반응형 웹사이트, 모바일 앱, UXUI 개선의 비용과 구성을 안내해요.',
  },
  en: {
    title: 'Pricing', menu: 'Pricing',
    notice: 'I use AI in production. Prices exclude VAT, and I confirm your exact quote after we talk. I’ll fill in any blank item then.',
    related: 'View related work', recommended: 'Recommended', newTab: 'new tab', negotiable: 'Negotiable', reference: 'For reference', undecided: 'Shared during consultation',
    seoTitle: 'Pricing | Jungmin Jo — UX/UI Designer', seoDescription: 'Pricing and scope for product pages, responsive websites, mobile apps, and UX/UI improvement.',
  },
}
