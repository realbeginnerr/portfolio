import { useEffect } from 'react'
import { assetUrl } from '../utils/project'
import type { Language } from '../App'

export default function useProjectMetadata(title: string, description: string, image: string | undefined, slug: string | undefined, language: Language) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title
    const restore: (() => void)[] = []
    const setMeta = (name: string, value: string, property = false) => {
      const attribute = property ? 'property' : 'name'
      const existing = document.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`)
      const node = existing ?? document.createElement('meta')
      const previous = existing?.content
      node.setAttribute(attribute, name); node.content = value
      if (!existing) document.head.append(node)
      restore.push(() => { if (existing) existing.content = previous ?? ''; else node.remove() })
    }
    setMeta('description', description)
    setMeta('og:title', title, true); setMeta('og:description', description, true)
    setMeta('og:type', 'article', true); setMeta('og:locale', language === 'ko' ? 'ko_KR' : 'en_US', true)
    setMeta('robots', slug ? 'index, follow' : 'noindex, nofollow')
    if (image) setMeta('og:image', new URL(assetUrl(image), window.location.origin).href, true)
    const url = new URL(import.meta.env.BASE_URL, window.location.origin)
    if (slug) url.hash = `/work/${slug}`
    setMeta('og:url', url.href, true)
    const existing = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    const canonical = existing ?? document.createElement('link')
    const previousHref = existing?.href
    canonical.rel = 'canonical'; canonical.href = url.href
    if (!existing) document.head.append(canonical)
    return () => {
      document.title = previousTitle
      restore.forEach(cleanup => cleanup())
      if (existing) existing.href = previousHref ?? ''; else canonical.remove()
    }
  }, [title, description, image, slug, language])
}
