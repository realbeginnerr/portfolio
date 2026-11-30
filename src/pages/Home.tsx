import { Link } from 'react-router-dom'
import type { Language } from '../App'
import InquiryLink from '../components/InquiryLink'
import portfolio from '../data/portfolio.json'
import { publishedProjects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import CtaBand from '../components/CtaBand'
import { assetUrl } from '../utils/project'

export default function Home({ language }: { language: Language }) {
  const text = portfolio.translations[language]
  const home = text.home
  // Home cards follow the section description: detail page, web/app, usability.
  const kindOrder = ['detail', 'web', 'app']
  const featured = publishedProjects().filter(project => project.featured).sort((a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind))
  const inquiryButton = (location: 'home_hero') =>
    <InquiryLink className="button secondary" language={language} location={location} label={home.contact} />
  return (
    <>
      <section className="hero" style={{ backgroundImage: `linear-gradient(var(--hero-scrim), var(--hero-scrim)), url("${import.meta.env.BASE_URL}images/hero-background.jpg")` }}>
        <div className="page hero-content">
        <div><p className="eyebrow" lang="en">{home.eyebrow}</p><h1>{home.title.split('\n').map((line, index, lines) => <span key={index} className={index === 1 ? 'hero-strong' : undefined}>{line}{index < lines.length - 1 ? '\n' : ''}</span>)}</h1><p className="lead">{home.lead}</p>
          <div className="actions"><Link className="button" to="/work">{home.viewWork}</Link>{inquiryButton('home_hero')}</div>
        </div>
        </div>
      </section>
      <section className="page section">
        <div className="section-head"><h2>{home.selectedTitle}</h2><p>{home.selectedBody}</p></div>
        <div className="grid projects">{featured.map(project => <ProjectCard key={project.id} project={project} language={language} location="home" />)}</div>
        <div className="more"><Link className="button secondary" to="/work">{home.more}</Link></div>
      </section>
      <section className="page section band">
        <div className="section-head"><h2>{home.servicesTitle}</h2><p>{home.servicesBody}</p></div>
        <div className="grid three services">{portfolio.services.map(service => <article className="card" key={service.en}><img className="thumb" src={assetUrl(service.image)} alt="" width={960} height={600} loading="lazy" /><h3>{service[language]}</h3></article>)}</div>
      </section>
      <CtaBand language={language} location="home_cta" />
    </>
  )
}
