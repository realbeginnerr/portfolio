import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

export default function usePageScrollRestoration() {
  const { key, state } = useLocation()
  const navigationType = useNavigationType()
  const positions = useRef(new Map<string, { left: number; top: number }>())

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'
    return () => { window.history.scrollRestoration = previous }
  }, [])

  useLayoutEffect(() => {
    const position = navigationType === 'POP' ? positions.current.get(key) : undefined
    // In-page changes such as the Work filter replace the entry and keep the current position.
    const keepScroll = navigationType !== 'POP' && (state as { keepScroll?: boolean } | null)?.keepScroll
    if (!keepScroll) window.scrollTo({ left: position?.left ?? 0, top: position?.top ?? 0, behavior: 'instant' })
    const save = () => { positions.current.set(key, { left: window.scrollX, top: window.scrollY }) }
    save()
    // Capture the last position before link navigation, including keyboard activation.
    window.addEventListener('scroll', save, { passive: true })
    document.addEventListener('click', save, true)
    return () => {
      window.removeEventListener('scroll', save)
      document.removeEventListener('click', save, true)
    }
  }, [key, navigationType, state])
}
