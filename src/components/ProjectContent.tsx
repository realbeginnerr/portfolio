import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Language } from '../App'
import type { Animation, ContentBlock, ProjectImage, TextItem } from '../data/projects'
import { assetUrl, safeHref } from '../utils/project'
import StatusIcon from './StatusIcon'

const tableText = {
  ko: { region: '좌우로 밀어 보는 표', open: '표를 새 창에서 보기' },
  en: { region: 'Table that scrolls sideways', open: 'Open the table in a new window' },
}

// Use the language's own file when one exists (e.g. English slides), keeping alt text and captions.
const localize = (image: ProjectImage, language: Language): ProjectImage => ({ ...image, ...image.localized?.[language] })

const viewerText = {
  ko: { title: '이미지 크게 보기', previous: '이전', next: '다음', close: '닫기', original: '원본 새 탭' },
  en: { title: 'Image viewer', previous: 'Previous', next: 'Next', close: 'Close', original: 'Open original' },
}

// Lets a mouse drag a sliding table sideways. Touch already scrolls natively, and a press on the
// box itself (its scrollbar) is left to the browser.
function startDragScroll(event: React.PointerEvent<HTMLDivElement>) {
  const box = event.currentTarget
  if (event.pointerType !== 'mouse' || event.button !== 0 || event.target === box) return
  event.preventDefault()
  box.focus({ preventScroll: true })
  box.classList.add('dragging')
  const origin = event.clientX + box.scrollLeft
  const move = (next: PointerEvent) => { box.scrollLeft = origin - next.clientX }
  const stop = () => {
    box.classList.remove('dragging')
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', stop)
    window.removeEventListener('pointercancel', stop)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', stop)
  window.addEventListener('pointercancel', stop)
}

export type TableItem = Extract<TextItem, { type: 'table' }>

// Marks one phrase inside a line; the line stays as written if the phrase is not found.
function marked(line: string | undefined, key: string | undefined) {
  const at = line && key ? line.indexOf(key) : -1
  return line && key && at >= 0 ? <>{line.slice(0, at)}<mark>{key}</mark>{line.slice(at + key.length)}</> : line
}

const clock = (seconds: number) => `0:${String(Math.round(seconds)).padStart(2, '0')}`

// Animations wait for a press and run once through, like a video; in a comparison only one at a time.
// Before playing each shows its first frame (-start.png); afterwards its last frame (.png).
function Compare({ items, language }: { items: (Animation & { caption?: Animation['alt'] })[]; language: Language }) {
  const [playing, setPlaying] = useState<number | null>(null)
  const [run, setRun] = useState(0)
  const [ended, setEnded] = useState<number[]>([])
  // Time is counted from the moment the GIF has loaded, so a slow download does not run the bar early.
  const [startedAt, setStartedAt] = useState<number | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const length = playing === null ? 0 : items[playing].seconds
  useEffect(() => {
    if (playing === null || startedAt === null) return
    const timer = window.setInterval(() => {
      const now = (performance.now() - startedAt) / 1000
      if (now < length) return setElapsed(now)
      setEnded(list => [...list, playing])
      setPlaying(null)
    }, 100)
    return () => window.clearInterval(timer)
  }, [playing, startedAt, length])
  const press = (j: number) => {
    setPlaying(playing === j ? null : j)
    setEnded(list => list.filter(n => n !== j))
    setRun(value => value + 1)
    setStartedAt(null)
    setElapsed(0)
  }
  const ko = language === 'ko'
  return <div className={items.length > 1 ? 'project-compare' : 'project-compare single'}>{items.map((entry, j) => {
    const gif = entry.src[language]
    if (!gif) return null
    const on = playing === j
    const done = ended.includes(j)
    const label = on ? (ko ? '■ 정지' : '■ Stop') : done ? (ko ? '↻ 다시 재생' : '↻ Replay') : (ko ? '▶ 재생' : '▶ Play')
    const at = on ? elapsed : done ? entry.seconds : 0
    const name = entry.caption?.[language] ?? entry.alt[language]
    return <figure key={j}>
      <div className="project-player">
        {/* The query makes every press start the GIF from its first frame. */}
        <span className="project-animation"><img src={on ? `${assetUrl(gif)}?run=${run}` : assetUrl(gif.replace(/\.gif$/, done ? '.png' : '-start.png'))} alt={entry.alt[language]} width={560} height={400} loading="lazy"
          onLoad={on ? () => setStartedAt(performance.now()) : undefined} /></span>
        <button type="button" aria-label={`${label.slice(2)}: ${name}`} onClick={() => press(j)}>{label}</button>
      </div>
      <div className="project-progress">
        <progress max={entry.seconds} value={at} aria-label={`${ko ? '재생 위치' : 'Playback position'}: ${name}`} />
        <span>{clock(at)} / {clock(entry.seconds)}</span>
      </div>
      {entry.caption && <figcaption>{entry.caption[language]}</figcaption>}
    </figure>
  })}</div>
}

export function Table({ item, language }: { item: TableItem; language: Language }) {
  return <table>
    <thead><tr>{item.head.map((cell, j) => <th key={j} scope="col" className={item.alignRight?.includes(j) ? 'num' : undefined}>{cell[language]}</th>)}</tr></thead>
    <tbody>{item.rows.map((row, j) => <tr key={j}>{row.map((cell, k) => k === 0 ? <th key={k} scope="row">{cell[language]}</th> : <td key={k} className={item.alignRight?.includes(k) ? 'num' : undefined}>{marked(cell[language], cell.highlight?.[language])}</td>)}</tr>)}</tbody>
  </table>
}

// A wide table that slides sideways, with a floating button that opens it in a new window.
function SlideTable({ item, language, blockId }: { item: TableItem; language: Language; blockId: string }) {
  const text = tableText[language]
  // The write-up's own address, under /table instead of /work, plus the block that holds the table.
  const openWindow = () => window.open(`${window.location.pathname}${window.location.hash.replace('#/work/', '#/table/')}/${blockId}`, '_blank', 'popup,noopener,width=1280,height=860')
  const region = { className: 'project-table slide', tabIndex: 0, role: 'region', 'aria-label': text.region, onPointerDown: startDragScroll }
  return <div className="project-table-frame">
    <div {...region}><Table item={item} language={language} /></div>
    <button type="button" className="table-expand" aria-label={text.open} title={text.open} onClick={openWindow}>
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>
    </button>
  </div>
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
        : item.type === 'animation'
        ? <Compare key={i} items={[item]} language={language} />
        : item.type === 'compare'
        ? <Compare key={i} items={item.items} language={language} />
        : item.type === 'flow'
        ? <ol className="project-flow" key={i}>{item.steps.map((step, j) => <li key={j}>
          <div className="project-flow-box">
            <span>{step.title[language]}</span>
            {step.details && <ul>{step.details.map((detail, k) => <li key={k}>{detail[language]}</li>)}</ul>}
          </div>
          {step.note && <small>{step.note[language]}</small>}
        </li>)}</ol>
        : item.type === 'table'
        // A sliding table can be focused so the arrow keys scroll it.
        ? item.slide ? <SlideTable key={i} item={item} language={language} blockId={block.id} /> : <div className="project-table" key={i}><Table item={item} language={language} /></div>
        : <p key={i} className={item.type === 'paragraph' && item.subhead ? 'subhead' : undefined}>{item.parts.map((part, j) => {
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
