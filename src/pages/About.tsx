import { useEffect } from 'react'
import type { Language } from '../App'
import { aboutContent } from '../data/about'
import CtaBand from '../components/CtaBand'

export default function About({ language }: { language: Language }) {
  const content = aboutContent[language]

  useEffect(() => {
    const previousTitle = document.title
    const existing = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = existing?.content
    const description = existing ?? document.createElement('meta')
    description.name = 'description'
    description.content = content.seo.description
    if (!existing) document.head.append(description)
    document.title = content.seo.title
    return () => {
      document.title = previousTitle
      if (existing) existing.content = previousDescription ?? ''
      else description.remove()
    }
  }, [content])

  return (
    <article className="about-page" lang={language}>
      <h1 className="visually-hidden">{language === 'ko' ? '디자이너' : 'About'}</h1>
      <section className="page section about-section" aria-labelledby="about-experience">
        <div className="section-head"><h2 id="about-experience">{content.headings[0]}</h2><p>{content.experience.summary}</p></div>
        <div className="grid about-cards">{content.experience.careers.map(career => <div className="card" key={career.title}><h3>{career.title}</h3><p>{career.body}</p></div>)}
        <div className="card">
          <h3>{content.education.university}</h3>
          <p>{content.education.department} · {content.education.lab}</p>
          <p>{content.education.status}</p>
        </div></div>
        {!!content.resumes?.length && <ul className="about-support">{content.resumes.map(resume => <li key={resume.url}><a href={resume.url} download>{resume.label}</a></li>)}</ul>}
      </section>

      <section className="page section about-section band" aria-labelledby="about-collaboration">
        <div className="section-head"><h2 id="about-collaboration">{content.headings[1]}</h2><p>{content.collaboration.intro}</p></div>
        <ol className="progress-steps">{content.collaboration.flow.map(step => <li key={step}>{step}</li>)}</ol>
      </section>

      <CtaBand language={language} location="about" />
    </article>
  )
}
