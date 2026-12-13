import { useRef, useState } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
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
  const slides = home.slides.filter(slide => !slide.hidden)
  // Home cards follow the section description: detail page, web/app, usability.
  const kindOrder = ['detail', 'web', 'app']
  const featured = publishedProjects().filter(project => project.featured).sort((a, b) => kindOrder.indexOf(a.kind) - kindOrder.indexOf(b.kind))
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  useScrollReveal('.section-head, .grid > *, .more, .cta-band')
  const syncSlide = () => {
    const track = trackRef.current
    if (track && track.clientWidth > 0) setActive(Math.round(track.scrollLeft / track.clientWidth))
  }
  const goToSlide = (index: number) => {
    const track = trackRef.current
    if (!track) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollTo({ left: index * track.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }
  const inquiryButton =(location: 'home_hero') =>
    <InquiryLink className="button secondary" language={language} location={location} label={home.contact} />
  return (
    <>
      <section className="hero" style={{ backgroundImage: `linear-gradient(var(--hero-scrim), var(--hero-scrim)), url("${import.meta.env.BASE_URL}images/hero-background.jpg")` }}>
        <div className="page hero-content">
        <div className="hero-card"><p className="eyebrow">{home.eyebrow}</p>
          <div className="hero-slider" role="region" aria-roledescription="carousel" aria-label={home.slidesLabel}>
            <div className="hero-track" ref={trackRef} onScroll={syncSlide} tabIndex={0}>
              {slides.map((slide, slideIndex) =>
                <div className="hero-slide" key={slideIndex} role="group" aria-roledescription="slide" aria-label={`${slideIndex + 1} / ${slides.length}`}>
                  <h1>{slide.title.split('\n').map((line, index, lines) => <span key={index} className={index === lines.length - 1 ? 'hero-strong' : undefined}>{line}{index < lines.length - 1 ? '\n' : ''}</span>)}</h1>
                  <p className="lead">{slide.lead}</p>
                </div>)}
            </div>
            {slides.length > 1 && <div className="hero-controls">
              <button type="button" className="hero-arrow" aria-label={home.slidePrev} onClick={() => goToSlide(active - 1)} disabled={active === 0}>‹</button>
              <div className="hero-dots">{slides.map((_, slideIndex) =>
                <button type="button" key={slideIndex} className="hero-dot" aria-label={home.slideGo.replace('{n}', String(slideIndex + 1))} aria-current={slideIndex === active ? 'true' : undefined} onClick={() => goToSlide(slideIndex)} />)}</div>
              <button type="button" className="hero-arrow" aria-label={home.slideNext} onClick={() => goToSlide(active + 1)} disabled={active === slides.length - 1}>›</button>
            </div>}
          </div>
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
