import { useEffect, useState } from 'react'
import type { Language } from '../App'

// Floating "back to top" button for long pages. It appears after the reader has scrolled one screen down.
export default function ScrollTopButton({ language }: { language: Language }) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  if (!visible) return null
  // Scroll behaviour follows the page's CSS (smooth, or instant with reduced motion).
  return <button type="button" className="scroll-top" aria-label={language === 'ko' ? '맨 위로 가기' : 'Back to top'}
    onClick={() => window.scrollTo({ top: 0 })}>
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5" />
      <path d="M5 12l7-7 7 7" />
    </svg>
  </button>
}
