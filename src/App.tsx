import { useEffect, useState, type CSSProperties } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Work from './pages/Work'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Pricing from './pages/Pricing'
import { SHOW_PRICING_NAV } from './data/pricing'
import Contact from './pages/Contact'
import TableWindow from './pages/TableWindow'
import { track } from './analytics'
import InquiryLink from './components/InquiryLink'
import { contactDetails } from './data/contact'
import portfolio from './data/portfolio.json'
import usePageScrollRestoration from './hooks/usePageScrollRestoration'

export type Language = 'ko' | 'en'

const menu = {
  ko: { work: '작업물', pricing: '비용안내', about: '디자이너', contact: '문의하기' },
  en: { work: 'Work', pricing: 'Pricing', about: 'About', contact: 'Contact' },
}

const pageNames: Record<string, string> = { '/': 'home', '/work': 'work', '/pricing': 'pricing', '/about': 'about', '/contact': 'contact' }

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('portfolioLang') === 'en' ? 'en' : 'ko' }
    catch { return 'ko' }
  })
  usePageScrollRestoration()
  const text = portfolio.translations[language]
  const { pathname } = useLocation()
  // Page tabs in menu order; the inquiry button is the extra last slot and never gets the highlight.
  // Home has no tab of its own: the logo goes there, and no tab is highlighted on it.
  const tabs = ['/work', ...(SHOW_PRICING_NAV ? ['/pricing'] : []), '/about']
  const tabIndex = tabs.findIndex(path => pathname === path || pathname.startsWith(`${path}/`))

  // Hash routes are tracked here. Filter, sort, and language changes are not new page views.
  // A table opened in its own window shows only the table and is not counted as a page view.
  const tableOnly = pathname.startsWith('/table/')
  useEffect(() => {
    if (tableOnly) return
    const projectId = pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
    const known = portfolio.projects.some(project => project.id === projectId && project.published)
    const page = known ? 'project_detail' : pageNames[pathname] ?? 'not_found'
    track('page_viewed', { page, language, ...(known ? { project_id: projectId! } : {}) })
  }, [pathname])

  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolioLang', language) } catch { /* Storage is optional. */ }
  }, [language])

  if (tableOnly) return <Routes><Route path="/table/:slug/:sub/:block" element={<TableWindow language={language} />} /></Routes>

  return (
    <>
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main')?.focus()
      }}>{language === 'ko' ? '본문으로 이동' : 'Skip to content'}</a>
      <header className="site-header">
        <Link className="brand" lang="en" to="/">Needesignlab</Link>
        <div className="header-controls">
        {/* On phones this nav is the floating bottom tab bar; the variables place its highlight. */}
        <nav aria-label={language === 'ko' ? '주 메뉴' : 'Primary navigation'} data-tab={tabIndex < 0 ? 'none' : tabIndex}
          style={{ '--tab-index': tabIndex, '--tab-count': tabs.length + 1 } as CSSProperties}>
          <div className="nav-links">
          <NavLink to="/work">{menu[language].work}</NavLink>
          {SHOW_PRICING_NAV && <NavLink to="/pricing">{menu[language].pricing}</NavLink>}
          <NavLink to="/about">{menu[language].about}</NavLink>
          </div>
          {language === 'ko'
            ? <InquiryLink className="button nav-cta" language={language} location="header" label={menu.ko.contact} />
            : <NavLink className="button nav-cta" to="/contact">{menu.en.contact}</NavLink>}
        </nav>
        </div>
      </header>
      {/* Language is set once, so it sits in the top-right corner of the page and scrolls away; the header keeps only the menu. */}
      <div className="language-switch" lang="en" role="group" aria-label="Language switch">
        {(['ko', 'en'] as const).map(lang => <button key={lang} type="button"
          className={language === lang ? 'active' : ''} aria-pressed={language === lang}
          onClick={() => { if (lang !== language) track('language_changed', { language: lang }); setLanguage(lang) }}>{lang.toUpperCase()}</button>)}
      </div>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/work" element={<Work language={language} />} />
          <Route path="/work/:slug" element={<ProjectDetail language={language} />} />
          <Route path="/work/:slug/:sub" element={<ProjectDetail language={language} />} />
          <Route path="/pricing" element={<Pricing language={language} />} />
          <Route path="/about" element={<About language={language} />} />
          <Route path="/contact" element={<div className="page"><Contact language={language} /></div>} />
          <Route path="*" element={<section className="page narrow"><p className="eyebrow">404</p><h1>{text.notFound.title}</h1><p className="lead">{text.notFound.body}</p><Link className="button" to="/work">{text.notFound.cta}</Link></section>} />
        </Routes>
      </main>
      <footer className="site-footer">
        {language === 'ko' && <a href={`mailto:${contactDetails.email}`} onClick={() => track('contact_clicked', { method: 'email', location: 'footer', language })}>{contactDetails.email}</a>}
        <span lang="en">© 2026 Needesignlab</span>
      </footer>
    </>
  )
}
