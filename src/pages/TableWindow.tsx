import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import type { Language } from '../App'
import { publishedProjects } from '../data/projects'
import { Table, type TableItem } from '../components/ProjectContent'

// One sliding table of a write-up, alone in its own window: no header, footer or dragging.
export default function TableWindow({ language }: { language: Language }) {
  const { slug, sub, block } = useParams()
  const project = publishedProjects().find(item => item.slug === slug)
  const page = project?.detail.relatedPages?.find(item => item.slug === sub)
  const content = page?.contentBlocks?.find(item => item.id === block)
  const body = content?.type === 'text' ? content.body[language] : undefined
  const table = Array.isArray(body) ? body.find((item): item is TableItem => item.type === 'table' && Boolean(item.slide)) : undefined
  // The small heading written above the table in the write-up (for example the challenge it answers).
  const subhead = Array.isArray(body) && table ? body.slice(0, body.indexOf(table)).flatMap(item => item.type === 'paragraph' && item.subhead ? [item.parts.map(part => part.text[language]).join('')] : []).at(-1) : undefined
  const heading = content?.type === 'text' ? content.heading?.[language] : undefined
  const title = heading ?? (language === 'ko' ? '표' : 'Table')

  useEffect(() => { document.title = title }, [title])

  return <main id="main" className="table-window" tabIndex={-1}>
    <h1>{title}</h1>
    {subhead && <p className="subhead">{subhead}</p>}
    {table
      ? <div className="project-table fit"><Table item={table} language={language} /></div>
      : <p>{language === 'ko' ? '표를 찾을 수 없어요.' : 'Table not found.'}</p>}
  </main>
}
