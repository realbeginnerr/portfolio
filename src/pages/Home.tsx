import { Link } from 'react-router-dom'
import type { Language } from '../App'
import InquiryLink from '../components/InquiryLink'
import portfolio from '../data/portfolio.json'
import { publishedProjects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'

const process = {
  ko: ['비즈니스 목표, 사용자 상황, 현재 자료를 먼저 확인해요.', '해결해야 할 문제와 성공 기준을 작업 범위에 맞게 정리해요.', '사용자 흐름, 정보 구조, 화면 설계를 실제 실행 가능한 형태로 만들어요.', '필요한 경우 테스트와 피드백으로 개선 우선순위를 정해요.'],
  en: ['Understand business goals, user context, and existing materials.', 'Clarify the problem and success criteria for the project scope.', 'Turn flows, IA, and screens into practical deliverables.', 'Use testing and feedback to prioritize improvements when needed.'],
}

export default function Home({ language }: { language: Language }) {
  const text = portfolio.translations[language]
  const home = text.home
  const featured = publishedProjects().filter(project => project.featured)
  const inquiryButton = (location: 'home_hero' | 'home_cta') =>
    <InquiryLink className="button secondary" language={language} location={location} label={home.contact} />
  return (
    <>
      <section className="hero" style={{ backgroundImage: `linear-gradient(var(--hero-scrim), var(--hero-scrim)), url("${import.meta.env.BASE_URL}images/hero-background.jpg")` }}>
        <div className="page hero-content">
        <div><p className="eyebrow" lang="en">{home.eyebrow}</p><h1>{home.title}</h1><p className="lead">{home.lead}</p>
          <div className="actions"><Link className="button" to="/work">{home.viewWork}</Link>{inquiryButton('home_hero')}</div>
        </div>
        </div>
      </section>
      <section className="page section">
        <div className="section-head"><h2>{home.servicesTitle}</h2><p>{home.servicesBody}</p></div>
        <div className="grid services">{portfolio.services.map(service => <article className="card" key={service.type}>
          <span className="tag" lang="en">{service.title[language]}</span><h3>{service.problem[language]}</h3><p>{service.deliverable[language]}</p>
          <ul>{service.scope[language].map(item => <li key={item}>{item}</li>)}</ul><Link className="text-link" to={`/work?type=${service.type}`}>{text.work.detail}</Link>
        </article>)}</div>
      </section>
      <section className="page section band">
        <div className="section-head"><h2>{home.selectedTitle}</h2><p>{home.selectedBody}</p></div>
        <div className="grid projects">{featured.map(project => <ProjectCard key={project.id} project={project} language={language} location="home" />)}</div>
      </section>
      <section className="page section">
        <div className="section-head"><h2>{home.processTitle}</h2><p>{home.processBody}</p></div>
        <div className="grid process">{['Discover', 'Define', 'Design', 'Validate'].map((step, index) => <article className="card" key={step}><h3 lang="en">{step}</h3><p>{process[language][index]}</p></article>)}</div>
      </section>
      <section className="page section band">
        <div className="section-head"><h2>{home.expertiseTitle}</h2><p>{home.expertiseBody}</p></div>
        <div className="grid three expertise">{['9 years UX/UI design', 'Teaching & mentoring', 'Figma · GA · Amplitude · Mixpanel · GTM'].map(item => <article className="card" key={item}><h3 lang="en">{item}</h3></article>)}</div>
      </section>
      <section className="page section cta-band"><h2>{home.ctaTitle}</h2><p>{home.ctaBody}</p>{inquiryButton('home_cta')}</section>
    </>
  )
}
