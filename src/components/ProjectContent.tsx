import { useLayoutEffect, useRef, useState } from 'react'
import type { Language } from '../App'
import type { ContentBlock, ProjectImage } from '../data/projects'
import { assetUrl, safeHref } from '../utils/project'
import StatusIcon from './StatusIcon'

// Use the language's own file when one exists (e.g. English slides), keeping alt text and captions.
const localize = (image: ProjectImage, language: Language): ProjectImage => ({ ...image, ...image.localized?.[language] })

const viewerText = {
  ko: { title: '이미지 크게 보기', previous: '이전', next: '다음', close: '닫기', original: '원본 새 탭' },
  en: { title: 'Image viewer', previous: 'Previous', next: 'Next', close: 'Close', original: 'Open original' },
}

// Full-screen viewer over every image of the project, in page order.
function Viewer({ images, index, language, onMove, onClose }: { images: ProjectImage[]; index: number; language: Language; onMove: (index: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const text = viewerText[language]
  const image = localize(images[index], language)
  const alt = image.altText[language] ?? ''
  // Slides that are wide enough fit the screen; long pages keep a readable width and scroll.
  const fits = image.originalWidth > 0 && image.originalHeight <= image.originalWidth * 1.2
  const move = (step: number) => { if (images[index + step]) onMove(index + step) }
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    dialog?.querySelector('button')?.focus()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = ''; dialog?.close() }
  }, [])
  return <dialog ref={ref} className="viewer" aria-label={text.title}
    onCancel={event => { event.preventDefault(); onClose() }}
    onClose={() => { if (!ref.current?.open) onClose() }}
    onKeyDown={event => {
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(-1) }
      if (event.key === 'ArrowRight') { event.preventDefault(); move(1) }
    }}>
    <div className="viewer-bar">
      <div>
        <a href={assetUrl(image.imageUrl)} target="_blank" rel="noopener noreferrer">{text.original}</a>
        <button type="button" className="button secondary" onClick={onClose}>{text.close}</button>
      </div>
    </div>
    <div className="viewer-stage" key={image.imageUrl} tabIndex={0}>
      <img className={fits ? 'fits' : undefined} src={assetUrl(image.imageUrl)} alt={image.decorative ? '' : alt} />
    </div>
    {images.length > 1 && <div className="viewer-controls">
      <button type="button" className="button secondary" aria-disabled={index === 0} aria-label={text.previous} onClick={() => move(-1)}>←</button>
      <p role="status">{index + 1} / {images.length}</p>
      <button type="button" className="button secondary" aria-disabled={index === images.length - 1} aria-label={text.next} onClick={() => move(1)}>→</button>
    </div>}
  </dialog>
}

function Image({ image: source, language, eager, onOpen }: { image: ProjectImage; language: Language; eager: boolean; onOpen: () => void }) {
  const [failed, setFailed] = useState(false)
  const image = localize(source, language)
  const alt = image.altText[language]
  if (!image.decorative && !alt) return null
  if (failed) return <p className="status-message is-error" role="status"><StatusIcon tone="error" /><span>{language === 'ko' ? '이미지를 불러오지 못했어요.' : 'Unable to load this image.'} {alt}</span></p>
  const dimensions = image.originalWidth > 0 && image.originalHeight > 0
  return <figure className="project-image">
    <a href={assetUrl(image.imageUrl)} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog"
      onClick={event => {
        // A plain click opens the viewer; modified clicks keep the browser's new-tab behaviour.
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
        event.preventDefault()
        onOpen()
      }}
      aria-label={`${viewerText[language].title}: ${alt ?? ''}`}><img src={assetUrl(image.imageUrl)} alt={image.decorative ? '' : alt}
      width={dimensions ? image.originalWidth : undefined} height={dimensions ? image.originalHeight : undefined}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
      srcSet={image.srcSet} sizes={image.sizes} onError={() => setFailed(true)} /></a>
    {image.caption?.[language] && <figcaption>{image.caption[language]}</figcaption>}
  </figure>
}

export default function ProjectContent({ blocks, language }: { blocks: ContentBlock[]; language: Language }) {
  const sorted = [...blocks].sort((a, b) => a.order - b.order)
  const images = sorted.flatMap(block => block.type === 'image' ? [block] : block.type === 'imageGroup' ? block.images : [])
    .filter(image => image.decorative || image.altText[language])
  const [open, setOpen] = useState<number | null>(null)
  const openImage = (image: ProjectImage) => () => setOpen(images.indexOf(image))
  return <div className="project-blocks">
    {open !== null && images[open] && <Viewer images={images} index={open} language={language} onMove={setOpen} onClose={() => setOpen(null)} />}
    {sorted.map((block, index) => {
    if (block.type === 'image') return <Image key={`${block.id}:${localize(block, language).imageUrl}`} image={block} language={language} eager={index === 0} onOpen={openImage(block)} />
    if (block.type === 'imageGroup') return <div key={block.id} className="project-image-group" style={{ gridTemplateColumns: `repeat(${Math.max(1, Math.floor(block.columns ?? 2))}, minmax(0, 1fr))` }}>
      {block.images.map((image, imageIndex) => <Image key={`${block.id}:${imageIndex}:${localize(image, language).imageUrl}`} image={image} language={language} eager={index === 0} onOpen={openImage(image)} />)}
    </div>
    const body = block.body[language]
    if (!body && !block.heading?.[language]) return null
    // A block with only a heading is the title of the write-up and keeps the larger size; headings above text are section titles.
    return <section className={body ? 'project-text' : block.groupTitle ? 'project-text project-title project-group' : 'project-text project-title'} key={block.id} id={`block-${block.id}`} tabIndex={-1}>
      {block.heading?.[language] && <h2>{block.heading[language]}</h2>}
      {typeof body === 'string' ? body.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph}</p>) : body?.map((item, i) => item.type === 'list'
        ? <ul key={i}>{item.items.map((value, j) => {
          const line = value[language]
          if (!line) return null
          // Mark one sentence inside a list line; the line stays as written if the sentence is not found.
          const key = value.highlight?.[language]
          const at = key ? line.indexOf(key) : -1
          return <li key={j}>{key && at >= 0 ? <>{line.slice(0, at)}<mark>{key}</mark>{line.slice(at + key.length)}</> : line}</li>
        })}</ul>
        : item.type === 'table'
        ? <div className="project-table" key={i}><table>
          <thead><tr>{item.head.map((cell, j) => <th key={j} scope="col" className={item.alignRight?.includes(j) ? 'num' : undefined}>{cell[language]}</th>)}</tr></thead>
          <tbody>{item.rows.map((row, j) => <tr key={j}>{row.map((cell, k) => k === 0 ? <th key={k} scope="row">{cell[language]}</th> : <td key={k} className={item.alignRight?.includes(k) ? 'num' : undefined}>{cell[language]}</td>)}</tr>)}</tbody>
        </table></div>
        : <p key={i}>{item.parts.map((part, j) => {
          const value = part.text[language]
          if (!value) return null
          if (part.type === 'strong') return <strong key={j}>{value}</strong>
          if (part.type === 'highlight') return <mark key={j}>{value}</mark>
          if (part.type === 'link') { const href = safeHref(part.href); return href ? <a key={j} href={href}>{value}</a> : value }
          return value
        })}</p>)}
    </section>
  })}</div>
}
