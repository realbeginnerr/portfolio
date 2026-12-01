import type { Language } from '../App'
import { safeHref } from '../utils/project'

// Link icon next to the category chip: opens the live website of a project in a new tab.
export default function SiteLink({ url, title, language }: { url?: string; title?: string; language: Language }) {
  const href = url ? safeHref(url) : undefined
  if (!href) return null
  const label = `${title ?? ''}: ${language === 'ko' ? '웹사이트 열기 (새 탭)' : 'Open website (new tab)'}`
  return <a className="site-link" href={href} target="_blank" rel="noopener noreferrer" aria-label={label} title={language === 'ko' ? '웹사이트 열기' : 'Open website'}>
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
      <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
    </svg>
  </a>
}
