import { useEffect } from 'react'
import type { Language } from '../App'
import { aboutContent } from '../data/about'
import { profile } from '../data/profile'
import CtaBand from '../components/CtaBand'
import InquiryLink from '../components/InquiryLink'
import { contactDetails } from '../data/contact'
import { track } from '../analytics'
import { assetUrl } from '../utils/project'
import useScrollReveal from '../hooks/useScrollReveal'

export default function About({ language }: { language: Language }) {
  const content = aboutContent[language]
  const info = profile[language]
  useScrollReveal('.section-head, .about-photo, .profile-row, .about-support, .progress-steps, .cta-band')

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
        <img className="about-photo" src={assetUrl('/images/about/seminar.jpg')} width={1600} height={1200} alt={language === 'ko' ? '공유 오피스 공간에서 열린 세미나에서 발표하는 모습' : 'Presenting at a seminar held in a shared office space'} />
        <div className="profile">
          <div className="profile-row"><h3>{info.headings.intro}</h3><div><h4>{info.name}</h4><p>{info.intro}</p>
            <ul className="profile-contact">
              <li><InquiryLink language={language} location="about" label={language === 'ko' ? '인스타그램 DM' : 'Instagram DM'} /></li>
              <li>{language === 'ko' ? '이메일' : 'Email'}: <a href={`mailto:${contactDetails.email}`} onClick={() => track('contact_clicked', { method: 'email', location: 'about', language })}>{contactDetails.email}</a></li>
            </ul>
          </div></div>
          <div className="profile-row"><h3>{info.headings.career}</h3>
            <ol className="profile-list">{info.career.map(job => <li key={`${job.org}${job.period}`}>
              <h4>{job.title}</h4>
              <p className="profile-meta">{job.org} · {job.period}{job.location ? ` · ${job.location}` : ''}</p>
              {job.groups.map((group, i) => <div key={i}>
                {group.heading && <h5>{group.heading}</h5>}
                <ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>)}
            </li>)}</ol>
          </div>
          {(['education', 'certificates', 'publications', 'languages'] as const).map(key => <div className="profile-row" key={key}><h3>{info.headings[key]}</h3>
            <ul className="profile-list">{info[key].map(entry => <li key={entry.title}>
              <h4>{entry.title}</h4>
              <p className="profile-meta">{entry.detail}{entry.period ? ` · ${entry.period}` : ''}</p>
              {entry.notes?.map(note => <p key={note}>{note}</p>)}
            </li>)}</ul>
          </div>)}
          {(['services', 'skills'] as const).map(key => <div className="profile-row" key={key}><h3>{info.headings[key]}</h3>
            <ul className="profile-tags">{info[key].map(item => <li className="tag" key={item}>{item}</li>)}</ul>
          </div>)}
        </div>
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
