
export interface AboutContent {
  seo: { title: string; description: string }
  name: string
  intro: { title: string; body: string; experience: string }
  headings: string[]
  experience: { summary: string; careers: { title: string; body: string }[] }
  collaboration: { intro: string; flow: string[] }
  education: { university: string; department: string; lab: string; status: string; teachingTitle: string; teachingBody: string }
  cta: { title: string; body: string; contact: string; work: string }
  email?: string
  resumes?: { label: string; url: string }[]
}

export const aboutContent: Record<'ko' | 'en', AboutContent> = {
  ko: {
    seo: { title: '조정민 | 내소개 — UX/UI Designer', description: 'UX/UI 디자인 실무 9년 경력의 디자이너 조정민의 경력, 전문 역량, 작업 진행 프로세스를 소개해요.' },
    name: '조정민',
    intro: { title: '비즈니스 목표를 사용자 경험으로 연결하는 UX/UI 디자이너', body: '사용자의 문제와 비즈니스 과제를 함께 이해하고, 리서치부터 인터페이스 설계와 검증까지 연결해요. 보기 좋은 화면을 넘어, 사용자가 필요한 정보를 찾고 다음 행동을 선택할 수 있는 경험을 설계해요.', experience: 'UX/UI 디자인 실무 9년 · SK하이닉스, 롯데 작업 수행 경험' },
    headings: ['경력과 작업 경험', '작업 진행 프로세스', '학문적 기반과 교육 경험'],
    experience: { summary: 'UX/UI 디자인 실무 경력은 9년이에요. 인하우스와 프리랜서로 디자인했고, 2023년부터는 Needesignlab에서 UX/UI 디자인을 가르치고 있어요.', careers: [
      { title: '인하우스 · 약 5년', body: '조직 내부의 제품·서비스 디자인 환경을 경험했어요. 이 경험을 바탕으로 작업을 시작할 때 비즈니스 요구와 사용자 관점, 조직의 의사결정 구조를 함께 살펴봐요.' },
      { title: '프리랜서 · 약 4년', body: '고객의 목표와 요구사항을 먼저 확인하고, 작업에 필요한 업무 범위와 산출물, 소통 방식을 협의해요.' },
    ] },
    collaboration: { intro: '목표, 일정과 고객의 조직 구조에 맞춰 미팅, 리뷰와 의사결정 방식을 함께 정해요.', flow: ['작업 문의', '초기 상담', '목표 및 범위 협의', '견적 및 일정 확정', '작업 진행', '검토 및 피드백', '최종 산출물 전달'] },
    education: { university: '국민대학교', department: '스마트경험학과', lab: '인터랙션디자인랩', status: '석사과정 수료', teachingTitle: 'UX/UI 디자인 강의 및 멘토링 · 3년', teachingBody: '디자인 지식과 실무 방법론을 설명하고 전달해 온 경험을 바탕으로, 디자인 결정의 이유와 접근 방식을 이해하기 쉬운 언어로 정리해요.' },
    cta: { title: '사용자 경험과 비즈니스 목표를 함께 이야기해볼까요?', body: 'UX 리서치, 문제 정의, 웹·서비스 UI 설계와 사용성 개선이 필요하다면 작업의 목표와 현재 과제를 알려주세요.', contact: '고민 보내기', work: '작업물 살펴보기' },
  },
  en: {
    seo: { title: 'Jungmin Jo | About — UX/UI Designer', description: 'Explore Jungmin Jo’s nine years of UX/UI design practice, expertise, decision-making approach, and collaborative project process.' },
    name: 'Jungmin Jo',
    intro: { title: 'Connecting business goals with better user experiences', body: 'I bring user needs and business challenges into the same conversation, connecting research, interface design, and validation. Beyond visual quality, I design experiences that help people find information and take their next step.', experience: '9 years of UX/UI design practice · Project experience with SK hynix and LOTTE' },
    headings: ['Experience', 'Process', 'Education & Teaching'],
    experience: { summary: 'I have nine years of UX/UI design practice, in-house and as a freelancer, and have taught UX/UI design at Needesignlab since 2023.', careers: [
      { title: 'In-house · about 5 years', body: 'My experience in an internal product and service design environment informs how I consider business requirements, user needs, and organizational decision-making at the start of a project.' },
      { title: 'Freelance · about 4 years', body: 'I start by understanding the client’s goals and requirements, then agree on scope, deliverables, and communication for the project.' },
    ] },
    collaboration: { intro: 'We agree on meetings, reviews, and decision-making to suit the project’s goals, timing, and organizational structure.', flow: ['Project inquiry', 'Initial conversation', 'Agree on goals and scope', 'Confirm estimate and timeline', 'Project work', 'Review and feedback', 'Final handover'] },
    education: { university: 'Kookmin University', department: 'Smart Experience (스마트경험학과)', lab: 'Interaction Design Lab', status: 'Completed master’s coursework; degree not awarded', teachingTitle: 'UX/UI teaching and mentoring · 3 years', teachingBody: 'Experience explaining design knowledge and practical methods helps me communicate the reasoning behind design decisions clearly and accessibly.' },
    cta: { title: 'Let’s connect your business goals with user needs.', body: 'If you need UX research, problem definition, website or product UI design, or usability improvements, share your goals and current challenges.', contact: 'Send your concern', work: 'Explore projects' },
  },
}
