import type { ReactNode } from 'react'
import type { Language } from '../App'
import { track } from '../analytics'
import { contactDetails } from '../data/contact'

// "문의하기" goes straight to Instagram in a new tab, without the Contact page in between.
export default function InquiryLink({ language, location, label, className, children }: {
  language: Language
  location: 'header' | 'footer' | 'home_hero' | 'home_cta' | 'about' | 'project_detail' | 'pricing'
  label: string
  className?: string
  children?: ReactNode
}) {
  return (
    <a className={className} href={contactDetails.instagramUrl} target="_blank" rel="noopener noreferrer"
      aria-label={`${label} (${language === 'ko' ? 'Instagram, 새 탭' : 'Instagram, new tab'})`}
      onClick={() => track('contact_clicked', { method: 'instagram', location, language })}>{children ?? label}</a>
  )
}
