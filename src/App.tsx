import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import Work from './pages/Work'
import About from './pages/About'
import Contact from './pages/Contact'
import portfolio from './data/portfolio.json'

export type Language = 'ko' | 'en'

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('portfolioLang') === 'en' ? 'en' : 'ko' }
    catch { return 'ko' }
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const text = portfolio.translations[language]

  useEffect(() => {
    document.documentElement.lang = language
    try { localStorage.setItem('portfolioLang', language) } catch { /* Storage is optional. */ }
  }, [language])
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [location.pathname])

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
        <Link className="brand" lang="en" to="/">Jungmin Jo</Link>
        <button ref={menuButton} className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="header-controls" onClick={() => setMenuOpen(!menuOpen)}>{language === 'ko' ? (menuOpen ? '메뉴 닫기' : '메뉴') : (menuOpen ? 'Close menu' : 'Menu')}</button>
        <div id="header-controls" className={`header-controls ${menuOpen ? 'is-open' : ''}`}>
        <nav lang="en" onClick={() => setMenuOpen(false)} aria-label={language === 'ko' ? '주 메뉴' : 'Primary navigation'}>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="language-switch" lang="en" role="group" aria-label="Language switch">
          {(['ko', 'en'] as const).map(lang => <button key={lang} type="button"
            className={language === lang ? 'active' : ''} aria-pressed={language === lang}
            onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>)}
        </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home language={language} />} />
          <Route path="/work" element={<div className="page"><Work /></div>} />
          <Route path="/about" element={<div className="page"><About /></div>} />
          <Route path="/contact" element={<div className="page"><Contact /></div>} />
          <Route path="*" element={<section className="page narrow"><p className="eyebrow">404</p><h1>{text.notFound.title}</h1><p className="lead">{text.notFound.body}</p><Link className="button" to="/work">{text.notFound.cta}</Link></section>} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div><strong>Jungmin Jo</strong><p>{text.footer.role}</p></div>
        <div><Link to="/work">Work</Link><Link to="/contact">Contact</Link></div>
      </footer>
    </>
  )
}
