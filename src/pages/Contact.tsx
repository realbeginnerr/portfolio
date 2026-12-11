import { useState } from 'react'
import type { Language } from '../App'
import { track } from '../analytics'
import StatusIcon from '../components/StatusIcon'
import { contactContent, contactDetails } from '../data/contact'

type CopyStatus = 'idle' | 'copying' | 'copied' | 'failed'

export default function Contact({ language }: { language: Language }) {
  const text = contactContent[language]
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle')

  const statusTone = copyStatus === 'copied' ? 'success' : copyStatus === 'failed' ? 'error' : null

  const trackContact = (method: 'email' | 'copy' | 'instagram') => track('contact_clicked', { method, location: 'contact', language })

  async function copyEmail() {
    trackContact('copy')
    setCopyStatus('copying')
    try {
      await navigator.clipboard.writeText(contactDetails.email)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('failed')
    }
  }

  return (
    <section aria-labelledby="contact-title" lang={language}>
      <h1 className="visually-hidden" id="contact-title">{text.title}</h1>
      <div className="contact-method">
        <h2 className="contact-method-title" lang="en">Email</h2>
        <a className="text-link contact-link" href={`mailto:${contactDetails.email}`} onClick={() => trackContact('email')} aria-label={`${text.emailLabel}: ${contactDetails.email}`}>{contactDetails.email}</a>{' '}
        <button className="button secondary" type="button" onClick={copyEmail} disabled={copyStatus === 'copying'}>
          {copyStatus === 'copying' ? text.copying : text.copy}
        </button>
        <p className={`contact-status${statusTone ? ` status-message is-${statusTone}` : ''}`} role="status" aria-live="polite" aria-atomic="true">
          {statusTone && <StatusIcon tone={statusTone} />}
          {copyStatus === 'copied' ? text.copied : copyStatus === 'failed' ? text.copyFailed : ''}
        </p>
      </div>
      <div className="contact-method">
        <h2 className="contact-method-title" lang="en">Instagram</h2>
        <a className="text-link contact-link" href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer" onClick={() => trackContact('instagram')}
          aria-label={`${contactDetails.instagramHandle}: ${text.instagramLabel}`} aria-describedby="instagram-hint">
          {contactDetails.instagramHandle}
        </a>
        <p id="instagram-hint">{text.instagramHint}</p>
      </div>
    </section>
  )
}
