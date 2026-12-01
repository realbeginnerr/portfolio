
export interface AboutContent {
  seo: { title: string; description: string }
  headings: string[]
  experience: { summary: string }
  collaboration: { intro: string; flow: string[] }
  cta: { title: string; body: string; contact: string; work: string }
  email?: string
  resumes?: { label: string; url: string }[]
}

export const aboutContent: Record<'ko' | 'en', AboutContent> = {
  ko: {
    seo: { title: '조정민 | 디자이너 — UX/UI Designer', description: 'UX/UI 디자인 실무 9년 경력의 디자이너 조정민의 경력, 전문 역량, 작업 진행 프로세스를 소개해요.' },
    headings: ['경력 및 학력', '작업 진행 프로세스'],
    experience: { summary: '그동안의 업무 내용 및 공부 주제 요약' },
    collaboration: { intro: '목표, 일정과 고객의 조직 구조에 맞춰 미팅, 리뷰와 의사결정 방식을 함께 정해요.', flow: ['작업 문의 및 상담', '목표·범위·견적·일정 협의', '작업 진행', '검토 및 피드백', '최종 산출물 전달'] },
    cta: { title: '사용자 경험과 비즈니스 목표를 함께 이야기해볼까요?', body: 'UX 리서치, 문제 정의, 웹·서비스 UI 설계와 사용성 개선이 필요하다면 작업의 목표와 현재 과제를 알려주세요.', contact: '문의하기', work: '작업물 살펴보기' },
  },
  en: {
    seo: { title: 'Jungmin Jo | About — UX/UI Designer', description: 'Explore Jungmin Jo’s nine years of UX/UI design practice, expertise, decision-making approach, and collaborative project process.' },
    headings: ['Experience & Education', 'Process'],
    experience: { summary: 'A summary of my work and study' },
    collaboration: { intro: 'We agree on meetings, reviews, and decision-making to suit the project’s goals, timing, and organizational structure.', flow: ['Inquiry and consultation', 'Agree on scope, estimate, and timeline', 'Project work', 'Review and feedback', 'Final handover'] },
    cta: { title: 'Let’s connect your business goals with user needs.', body: 'If you need UX research, problem definition, website or product UI design, or usability improvements, share your goals and current challenges.', contact: 'Get in touch', work: 'Explore projects' },
  },
}
