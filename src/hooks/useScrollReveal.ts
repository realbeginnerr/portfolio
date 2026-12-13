import { useLayoutEffect } from 'react'

// Fades matching elements up once, when they first scroll into view.
export default function useScrollReveal(selector: string) {
  useLayoutEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const items = document.querySelectorAll<HTMLElement>(selector)
    const observer = new IntersectionObserver(entries => {
      // Items that enter together appear one after another.
      let order = 0
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        const item = entry.target as HTMLElement
        item.style.setProperty('--reveal-order', String(order++))
        item.classList.add('is-revealed')
        observer.unobserve(item)
      }
    }, { rootMargin: '0px 0px -10% 0px' })
    items.forEach(item => {
      item.classList.add('reveal')
      observer.observe(item)
    })
    return () => {
      observer.disconnect()
      items.forEach(item => item.classList.remove('reveal', 'is-revealed'))
    }
  }, [selector])
}
