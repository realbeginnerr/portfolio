import { useState } from 'react'
import type { Language } from '../App'
import type { ContentBlock, ProjectImage } from '../data/projects'
import { assetUrl, safeHref } from '../utils/project'

function Image({ image, language, eager }: { image: ProjectImage; language: Language; eager: boolean }) {
  const [failed, setFailed] = useState(false)
  const alt = image.altText[language]
  if (!image.decorative && !alt) return null
  if (failed) return <p role="status">{language === 'ko' ? '이미지를 불러오지 못했어요.' : 'Unable to load this image.'} {alt}</p>
  const dimensions = image.originalWidth > 0 && image.originalHeight > 0
  return <figure className="project-image">
    <a href={assetUrl(image.imageUrl)} target="_blank" rel="noopener noreferrer"
      aria-label={`${language === 'ko' ? '이미지 크게 보기 (새 탭)' : 'Open full-size image (new tab)'}: ${alt ?? ''}`}><img src={assetUrl(image.imageUrl)} alt={image.decorative ? '' : alt}
      width={dimensions ? image.originalWidth : undefined} height={dimensions ? image.originalHeight : undefined}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
      srcSet={image.srcSet} sizes={image.sizes} onError={() => setFailed(true)} /></a>
    {image.caption?.[language] && <figcaption>{image.caption[language]}</figcaption>}
  </figure>
}

export default function ProjectContent({ blocks, language }: { blocks: ContentBlock[]; language: Language }) {
  const sorted = [...blocks].sort((a, b) => a.order - b.order)
  return <div className="project-blocks">
    {sorted.some(block => block.type !== 'text') && <p className="project-image-hint">{language === 'ko' ? '이미지를 누르면 크게 볼 수 있어요.' : 'Select an image to view it full size.'}</p>}
    {sorted.map((block, index) => {
    if (block.type === 'image') return <Image key={`${block.id}:${block.imageUrl}`} image={block} language={language} eager={index === 0} />
    if (block.type === 'imageGroup') return <div key={block.id} className="project-image-group" style={{ gridTemplateColumns: `repeat(${Math.max(1, Math.floor(block.columns ?? 2))}, minmax(0, 1fr))` }}>
      {block.images.map((image, imageIndex) => <Image key={`${block.id}:${imageIndex}:${image.imageUrl}`} image={image} language={language} eager={index === 0} />)}
    </div>
    const body = block.body[language]
    if (!body && !block.heading?.[language]) return null
    return <section className="project-text" key={block.id}>
      {block.heading?.[language] && <h2>{block.heading[language]}</h2>}
      {typeof body === 'string' ? body.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>) : body?.map((item, i) => item.type === 'list'
        ? <ul key={i}>{item.items.map((value, j) => value[language] ? <li key={j}>{value[language]}</li> : null)}</ul>
        : <p key={i}>{item.parts.map((part, j) => {
          const value = part.text[language]
          if (!value) return null
          if (part.type === 'strong') return <strong key={j}>{value}</strong>
          if (part.type === 'link') { const href = safeHref(part.href); return href ? <a key={j} href={href}>{value}</a> : value }
          return value
        })}</p>)}
    </section>
  })}</div>
}
