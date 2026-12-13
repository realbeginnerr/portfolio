import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Work from './pages/Work'
import ProjectDetail from './pages/ProjectDetail'
import About from './pages/About'
import Pricing from './pages/Pricing'
import { SHOW_PRICING_NAV } from './data/pricing'
import Contact from './pages/Contact'
import { track } from './analytics'
import InquiryLink from './components/InquiryLink'
import { contactDetails } from './data/contact'
import portfolio from './data/portfolio.json'
import usePageScrollRestoration from './hooks/usePageScrollRestoration'

export type Language = 'ko' | 'en'

const menu = {
  ko: { home: '홈', work: '작업물', pricing: '비용안내', about: '디자이너', contact: '문의하기' },
  en: { home: 'Home', work: 'Work', pricing: 'Pricing', about: 'About', contact: 'Contact' },
}

const pageNames: Record<string, string> = { '/': 'home', '/work': 'work', '/pricing': 'pricing', '/about': 'about', '/contact': 'contact' }

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('portfolioLang') === 'en' ? 'en' : 'ko' }
    catch { return 'ko' }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  usePageScrollRestoration()
  const text = portfolio.translations[language]
  const { pathname } = useLocation()

  // Hash routes are tracked here. Filter, sort, and language changes are not new page views.
  useEffect(() => {
    const projectId = pathname.match(/^\/work\/([^/]+)\/?$/)?.[1]
    const known = portfolio.projects.some(project => project.id === projectId && project.published)
    const page = known ? 'project_detail' : pageNames[pathname] ?? 'not_found'
    track('page_viewed', { page, language, ...(known ? { project_id: projectId! } : {}) })
  }, [pathname])

  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolioLang', language) } catch { /* Storage is optional. */ }
  }, [language])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        menuButton.current?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main" onClick={(event) => {
        event.preventDefault()
        document.getElementById('main')?.focus()
      }}>{language === 'ko' ? '본문으로 이동' : 'Skip to content'}</a>
      <header className="site-header">
        <Link className="brand" lang="en" to="/">Needesignlab</Link>
        {language === 'ko'
          ? <InquiryLink className="button nav-cta header-cta" language={language} location="header" label={menu.ko.contact} />
          : <Link className="button nav-cta header-cta" to="/contact" onClick={() => setMenuOpen(false)}>{menu.en.contact}</Link>}
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="header-controls" aria-label={language === 'ko' ? (menuOpen ? '메뉴 닫기' : '메뉴 열기') : (menuOpen ? 'Close menu' : 'Open menu')}
          onClick={() => setMenuOpen(!menuOpen)}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {menuOpen ? <path d="M5 5l10 10M15 5L5 15" /> : <path d="M3 5h14M3 10h14M3 15h14" />}</svg></button>
        <div id="header-controls" className={`header-controls ${menuOpen ? 'is-open' : ''}`}>
        <nav onClick={() => setMenuOpen(false)} aria-label={language === 'ko' ? '주 메뉴' : 'Primary navigation'}>
          <div className="nav-links">
          <NavLink to="/" end>{menu[language].home}</NavLink>
          <NavLink to="/work">{menu[language].work}</NavLink>
          {SHOW_PRICING_NAV && <NavLink to="/pricing">{menu[language].pricing}</NavLink>}
          <NavLink to="/about">{menu[language].about}</NavLink>
          </div>
          {language === 'ko'
            ? <InquiryLink className="button nav-cta" language={language} location="header" label={menu.ko.contact} />
            : <NavLink className="button nav-cta" to="/contact">{menu.en.contact}</NavLink>}
        </nav>
        <div className="language-switch" lang="en" role="group" aria-label="Language switch">
          {(['ko', 'en'] as const).map(lang => <button key={lang} type="button"
            className={language === lang ? 'active' : ''} aria-pressed={language === lang}
            onClick={() => { if (lang !== language) track('language_changed', { language: lang }); setLanguage(lang) }}>{lang.toUpperCase()}</button>)}
        </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/work" element={<Work language={language} />} />
          <Route path="/work/:slug" element={<ProjectDetail language={language} />} />
          <Route path="/pricing" element={<Pricing language={language} />} />
          <Route path="/about" element={<About language={language} />} />
          <Route path="/contact" element={<div className="page"><Contact language={language} /></div>} />
          <Route path="*" element={<section className="page narrow"><p className="eyebrow">404</p><h1>{text.notFound.title}</h1><p className="lead">{text.notFound.body}</p><Link className="button" to="/work">{text.notFound.cta}</Link></section>} />
        </Routes>
      </main>
      <footer className="site-footer">
        <p className="footer-brand"><strong>Needesignlab</strong><span>{text.footer.role}</span>{language === 'ko' && <a href={`mailto:${contactDetails.email}`} onClick={() => track('contact_clicked', { method: 'email', location: 'footer', language })}>{contactDetails.email}</a>}</p>
        <p>{text.footer.slogan}</p>
        <p lang="en">© 2026 Needesignlab</p>
      </footer>
    </>
  )
}
