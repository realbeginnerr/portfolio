import { Link } from 'react-router-dom'
import type { Language } from '../App'
import portfolio from '../data/portfolio.json'

const process = {
  ko: ['비즈니스 목표, 사용자 상황, 현재 자료를 먼저 확인합니다.', '해결해야 할 문제와 성공 기준을 프로젝트 범위에 맞게 정리합니다.', '사용자 흐름, 정보 구조, 화면 설계를 실제 실행 가능한 형태로 만듭니다.', '필요한 경우 테스트와 피드백으로 개선 우선순위를 정합니다.'],
  en: ['Understand business goals, user context, and existing materials.', 'Clarify the problem and success criteria for the project scope.', 'Turn flows, IA, and screens into practical deliverables.', 'Use testing and feedback to prioritize improvements when needed.'],
}

export default function Home({ language }: { language: Language }) {
  const text = portfolio.translations[language]
  const home = text.home
  const featured = portfolio.projects.filter(project => project.published && project.featured).sort((a, b) => a.order - b.order)
  return (
    <>
      <section className="page hero">
        <div><p className="eyebrow" lang="en">{home.eyebrow}</p><h1>{home.title}</h1><p className="lead">{home.lead}</p>
          <div className="actions"><Link className="button" to="/work">{home.viewWork}</Link><Link className="button secondary" to="/contact">{home.contact}</Link></div>
        </div>
        <aside className="notice"><p><strong lang="en">Focus</strong></p><p lang="en">UX Research · Problem Definition · UX/UI Design · UI Design · Usability Improvement</p></aside>
      </section>
      <section className="page section">
        <div className="section-head"><h2>{home.servicesTitle}</h2><p>{home.servicesBody}</p></div>
        <div className="grid services">{portfolio.services.map(service => <article className="card" key={service.type}>
          <span className="tag" lang="en">{service.title[language]}</span><h3>{service.problem[language]}</h3><p>{service.deliverable[language]}</p>
          <ul>{service.scope[language].map(item => <li key={item}>{item}</li>)}</ul><Link className="text-link" to={`/work?type=${service.type}`}>{text.work.detail}</Link>
        </article>)}</div>
      </section>
      <section className="page section">
        <div className="section-head"><h2>{home.selectedTitle}</h2><p>{home.selectedBody}</p></div>
        <div className="grid projects">{featured.map(project => <article className="card media" key={project.id}>
          <div className="thumb">{language === 'ko' ? '프로젝트 이미지 준비 중' : 'Project image coming soon'}</div>
          <div className="card"><span className="tag">{project.type === 'uxui' ? 'UX/UI' : 'UI Design'} · {project.year}</span><h3>{project.title[language]}</h3><p>{project.summary[language]}</p><Link className="text-link" to={`/work?project=${project.id}`}>{text.work.detail}</Link></div>
        </article>)}</div>
      </section>
      <section className="page section">
        <div className="section-head"><h2>{home.processTitle}</h2><p>{home.processBody}</p></div>
        <div className="grid process">{['Discover', 'Define', 'Design', 'Validate'].map((step, index) => <article className="card" key={step}><h3 lang="en">{step}</h3><p>{process[language][index]}</p></article>)}</div>
      </section>
      <section className="page section">
        <div className="section-head"><h2>{home.expertiseTitle}</h2><p>{home.expertiseBody}</p></div>
        <div className="grid three expertise">{['10+ years UX/UI design', 'Teaching & mentoring', 'Figma · GA · Amplitude · Mixpanel · GTM'].map(item => <article className="card" key={item}><h3 lang="en">{item}</h3></article>)}</div>
      </section>
      <section className="page section cta-band"><h2>{home.ctaTitle}</h2><p>{home.ctaBody}</p><Link className="button secondary" to="/contact">{home.contact}</Link></section>
    </>
  )
}
