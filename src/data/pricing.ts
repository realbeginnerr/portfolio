// 비용안내 화면의 금액·구성 원본. 근거는 docs/pricing-plan.md(PC에만 보관).
// 모든 행에 값을 적는다. 해당하지 않는 항목은 '해당 없음'이다(2026-12-01 대표님).
import type { Language } from '../App'

// 비용안내 메뉴와 문의 영역의 "비용안내" 버튼은 숨김(2026-12-07 대표님 지시). 다시 보이게 하려면 true로 바꾼다. 페이지 주소(#/pricing)는 그대로 열린다.
export const SHOW_PRICING_NAV = false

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
  store: t('스토어 등록', 'Store submission'),
  duration: t('작업 기간', 'Turnaround'),
  revisions: t('수정 횟수', 'Revisions'),
  deposit: t('계약금·잔금', 'Deposit and balance'),
  warranty: t('무상 수정 기간', 'Free fix period'),
  extra: t('별도 비용', 'Extra costs'),
}

const included = t('포함', 'Included')
const excluded = t('미포함', 'Not included')
const days = (n: number) => t(`${n}작업일`, `${n} working days`)
const times = (value: string) => t(`${value}회`, `${value.replace('~', '–')} rounds`)
const cloud = t('클라우드 서버', 'Cloud server')
const month = t('1개월', '1 month')
const twoWeeks = t('14일', '14 days')
const week = t('7일', '7 days')
const notApplicable = t('해당 없음', 'Not applicable')
const basicEdit = t('기본 보정 포함 (밝기·색·크기)', 'Basic retouching included (brightness, color, size)')
const deposit = t('착수 전 50%, 최종 전달 전 50%', '50% before start, 50% before final delivery')
const fileDeposit = t('착수 전 50%, 최종 파일 전달 전 50%', '50% before start, 50% before final files')

const detailExtra = t('분량 초과 1,000px당 5만원, 원본 파일 결제액의 20%, 촬영', '$50 per extra 1,000px, source files for 20% of the fee, photography')
const webExtra = t('도메인·서버, 범위 밖 기능·페이지', 'Domain, server, and out-of-scope features or pages')
const appExtra = t('스토어 계정(Apple 연 99달러, Google 1회 25달러), 서버, 문자·지도·결제 서비스', 'Store accounts (Apple $99 a year, Google $25 once), server, SMS, map, and payment services')

const detailRows = (v: { volume: Text; planning: Text; ai: Text; duration: Text; revisions: Text }) => [
  row(label.volume, v.volume), row(label.planning, v.planning), row(label.design, included), row(label.editing, included),
  row(label.aiImage, v.ai), row(label.photo, excluded), row(label.duration, v.duration), row(label.revisions, v.revisions),
  row(label.deposit, fileDeposit), row(label.warranty, week), row(label.extra, detailExtra),
]
const webRows = (v: { volume: Text; development: Text; duration: Text; revisions: Text }) => [
  row(label.volume, v.volume), row(label.planning, included), row(label.design, t('포함 (반응형)', 'Included (responsive)')), row(label.editing, basicEdit),
  row(label.development, v.development), row(label.duration, v.duration), row(label.revisions, v.revisions),
  row(label.deposit, deposit), row(label.warranty, month), row(label.extra, webExtra),
]
const appRows = (v: { volume: Text; design: Text; server: Text; duration: Text; revisions: Text }) => [
  row(label.volume, v.volume), row(label.planning, t('요구사항·화면 구조 협의', 'Requirements and screen structure')), row(label.design, v.design), row(label.editing, basicEdit),
  row(label.development, t('포함 (iOS·Android)', 'Included (iOS and Android)')), row(label.server, v.server), row(label.store, t('심사 제출 지원', 'Submission support')),
  row(label.duration, v.duration), row(label.revisions, v.revisions), row(label.deposit, deposit), row(label.warranty, twoWeeks), row(label.extra, appExtra),
]

export const services: Service[] = [
  {
    id: 'detail-page', workType: 'detail', name: t('상세페이지 디자인', 'Product Page Design'),
    tiers: [
      { name: t('디자인형', 'Design only'), price: price(24), rows: detailRows({ volume: t('세로 약 5,000px (약 5섹션)', 'About 5,000px tall (about 5 sections)'), planning: t('미포함 (구성안·원고를 받아 작업해요)', 'Not included (you provide the outline and copy)'), ai: t('미포함 (추가 시 별도 견적)', 'Not included (quoted separately)'), duration: t('약 4작업일', 'About 4 working days'), revisions: times('2~3') }) },
      { name: t('기획+디자인형', 'Planning + design'), recommended: true, price: price(55), rows: detailRows({ volume: t('세로 약 10,000px (약 10섹션)', 'About 10,000px tall (about 10 sections)'), planning: t('포함 (구성·문구)', 'Included (structure and copy)'), ai: t('10개', '10 images'), duration: t('약 9작업일', 'About 9 working days'), revisions: times('5') }) },
      { name: t('기획+디자인 프리미엄형', 'Premium planning + design'), price: price(85), rows: detailRows({ volume: t('세로 약 10,000px (약 10섹션)', 'About 10,000px tall (about 10 sections)'), planning: t('포함 (구성·문구)', 'Included (structure and copy)'), ai: t('20개', '20 images'), duration: t('약 14작업일', 'About 14 working days'), revisions: times('10') }) },
    ],
  },
  {
    id: 'website', workType: 'web', name: t('반응형 웹사이트 제작', 'Responsive Website'),
    tiers: [
      { name: t('랜딩 1페이지', 'Landing page'), price: price(70), rows: webRows({ volume: t('1페이지', '1 page'), development: t('소개 화면·문의 폼', 'Intro page and inquiry form'), duration: t('약 7작업일', 'About 7 working days'), revisions: times('2') }) },
      { name: t('기본 3페이지', 'Standard, 3 pages'), recommended: true, price: price(150), rows: webRows({ volume: t('3페이지', '3 pages'), development: t('이메일 로그인 1종, 저장 항목 1종, 관리자 화면 1개', 'Email sign-in, one type of stored data, one admin screen'), duration: t('약 15작업일', 'About 15 working days'), revisions: times('3') }) },
      { name: t('확장 5페이지', 'Extended, 5 pages'), price: price(250), rows: webRows({ volume: t('5페이지', '5 pages'), development: t('회원·관리자·외부 서비스 연동, 결제는 협의', 'Member accounts, admin, and third-party integrations; payments to be discussed'), duration: t('약 25작업일', 'About 25 working days'), revisions: times('5') }) },
    ],
  },
  {
    id: 'mobile-app', workType: 'web', name: t('모바일 앱 제작', 'Mobile App'),
    note: t('MVP(최소 기능 제품)로 시장 반응부터 확인하는 것을 추천해요.', 'I recommend starting with an MVP (minimum viable product) to test the market first.'),
    tiers: [
      { name: t('간단형', 'Simple'), recommended: true, price: price(200), rows: appRows({ volume: t('5화면·기능 2개', '5 screens, 2 features'), design: included, server: cloud, duration: days(20), revisions: times('2') }) },
      { name: t('표준형', 'Standard'), price: price(350), rows: appRows({ volume: t('10화면·기능 5개', '10 screens, 5 features'), design: included, server: cloud, duration: days(35), revisions: times('3') }) },
      { name: t('확장형', 'Extended'), price: price(600), rows: appRows({ volume: t('15화면·기능 8개', '15 screens, 8 features'), design: included, server: t('클라우드 서버·관리자', 'Cloud server and admin'), duration: days(60), revisions: times('4') }) },
    ],
  },
  {
    id: 'usability', workType: 'app', name: t('UXUI 개선', 'UX/UI Improvement'),
    note: t('컨설팅과 개발 비용을 따로 협의해요. 범위에 따라 수백만원 이상이 될 수 있어요.', 'Consulting and development are quoted separately. Larger scopes can cost several thousand dollars or more.'),
    tiers: [
      { name: t('UXUI 개선 컨설팅', 'UX/UI improvement consulting'), negotiable: true, price: price(66), note: t('사전 분석·180분 컨설팅·진단 리포트 기준', 'Includes upfront analysis, a 180-minute session, and a report'), rows: [
        row(label.planning, t('포함 (진단·개선안)', 'Included (diagnosis and proposals)')), row(label.editing, notApplicable), row(label.duration, days(7)), row(label.revisions, times('2')),
        row(label.deposit, deposit), row(label.warranty, notApplicable), row(label.extra, t('2명 이상 참석, 사용자 조사·참여자 사례비', 'Two or more attendees, user research and participant fees')),
      ] },
      { name: t('컨설팅 내용 개발', 'Consulting-based development'), negotiable: true, price: price(20), note: t('기능 문제 1건 수정 기준', 'Based on fixing one functional issue'), rows: [
        row(label.planning, t('합의한 개선안 기준', 'Based on the agreed proposal')), row(label.editing, notApplicable),
        row(label.duration, t('약 3작업일', 'About 3 working days')), row(label.revisions, times('2')), row(label.deposit, deposit), row(label.warranty, twoWeeks),
        row(label.extra, t('추가 문제 수정, 새 기능, 디자인 작업, 외부 서비스 이용료', 'Extra fixes, new features, design work, and external service fees')),
      ] },
    ],
  },
]

// 전 서비스 공통 수정 기준(2026-12-01 대표님 승인).
export const policies = {
  title: t('수정 안내', 'Revisions and free fixes'),
  cards: [
    {
      id: 'revision', name: t('수정 1회', 'What counts as one revision'),
      body: [
        t('수정 1회는 고칠 내용을 한 번에 모아 전달해 주시면 반영해 드리는 것을 말해요.', 'One revision round means you send all your changes at once and I apply them.'),
        t('처음 정한 방향을 바꾸거나 섹션·페이지·기능을 추가하는 것은 수정에 포함되지 않고, 추가 비용을 먼저 안내해요.', 'Changing the agreed direction or adding sections, pages, or features isn’t a revision. I’ll tell you the extra cost first.'),
      ],
      groups: [
        { name: t('수정 1회 예시', 'Counts as one round'), items: [t('제목 키우기, 사진 2장 교체, 문구 3곳 변경을 한 번에 전달', 'A bigger heading, two new photos, and three copy changes, sent together')] },
        { name: t('추가 비용 예시', 'Costs extra'), items: [t('“전체 분위기를 바꿔 주세요”', '“Please change the whole look and feel.”'), t('“섹션 3개를 더 넣어 주세요”', '“Please add three more sections.”')] },
      ],
    },
    {
      id: 'free-fix', name: t('무상 수정 (상세페이지 7일, 웹사이트 1개월, 모바일 앱·개선 개발 14일)', 'Free fixes (product pages: 7 days; websites: 1 month; apps and consulting-based development: 14 days)'),
      body: [t('합의한 내용이나 기능과 다르게 만들어진 부분은 무상으로 고쳐요.', 'If something differs from the agreed content or features, I fix it for free.')],
      groups: [
        { name: t('무상 수정 예시', 'Fixed for free'), items: [
          t('버튼·링크가 작동하지 않음', 'A button or link doesn’t work'),
          t('문의 내용이 전송·저장되지 않음', 'An inquiry isn’t sent or saved'),
          t('합의한 기기·브라우저에서 화면이 깨짐', 'The layout breaks on an agreed device or browser'),
          t('로그인 실패, 앱 강제 종료', 'Login fails or the app crashes'),
          t('전달한 원고와 다른 오탈자', 'A typo that doesn’t match the copy you sent'),
        ] },
        { name: t('별도 비용 예시', 'Charged separately'), items: [
          t('기능 추가·변경', 'Adding or changing features'),
          t('디자인·문구·사진 교체', 'Replacing design, copy, or photos'),
          t('납품 후 OS·브라우저 업데이트로 생긴 문제', 'Problems caused by OS or browser updates after delivery'),
          t('외부 서비스 장애·정책 변경', 'External service outages or policy changes'),
          t('다른 사람이 코드를 고친 뒤 생긴 문제', 'Problems after someone else edits the code'),
        ] },
      ],
      note: t('스토어 승인은 Apple·Google이 결정해서 보장하지 않아요. 납품한 기능의 문제로 반려되면 고쳐서 다시 제출해요.', 'Apple and Google decide on store approval, so I can’t guarantee it. If an app is rejected because of a problem in a feature I delivered, I’ll fix it and resubmit.'),
    },
  ],
}

export const pricingText = {
  ko: {
    title: '비용안내', menu: '비용안내',
    notice: 'AI를 활용해 제작해요. 표시 금액은 부가세 별도이며 정확한 견적은 상담 후 알려드려요.',
    related: '관련 작업물 보기', policyLink: '수정·무상 수정 예시 보기', recommended: '추천', newTab: '새 탭', negotiable: '협의', reference: '참고', undecided: '상담 시 안내',
    seoTitle: '비용안내 | Needesignlab — UX/UI Designer', seoDescription: '상세페이지, 반응형 웹사이트, 모바일 앱, UXUI 개선의 비용과 구성을 안내해요.',
  },
  en: {
    title: 'Pricing', menu: 'Pricing',
    notice: 'I use AI in my production process. Prices exclude VAT, and I’ll confirm your exact quote after we talk.',
    related: 'View related work', policyLink: 'See revision and free fix examples', recommended: 'Recommended', newTab: 'new tab', negotiable: 'Negotiable', reference: 'Guide price', undecided: 'Shared during consultation',
    seoTitle: 'Pricing | Needesignlab — UX/UI Designer', seoDescription: 'Pricing and scope for product pages, responsive websites, mobile apps, and UX/UI improvement.',
  },
}
