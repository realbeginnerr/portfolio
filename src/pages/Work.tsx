import { useSearchParams } from 'react-router-dom'
import type { Language } from '../App'
import { track } from '../analytics'
import ProjectCard from '../components/ProjectCard'
import portfolio from '../data/portfolio.json'
import { publishedProjects } from '../data/projects'
import { listProjects, parseWorkSort, parseWorkType, workSorts, workTypes } from '../utils/workList'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Work({ language }: { language: Language }) {
  const [params, setParams] = useSearchParams()
  const type = parseWorkType(params.get('type'))
  const sort = parseWorkSort(params.get('sort'))
  const projects = listProjects(publishedProjects(), type, sort)
  const text = portfolio.translations[language].work
  useScrollReveal('.work-toolbar, .grid > *')

  // The selection lives in the URL so that browser back restores it. Defaults are left out.
  function select(next: { type?: string; sort?: string }) {
    const values = { type, sort, ...next }
    const query = new URLSearchParams()
    if (values.type !== 'all') query.set('type', values.type)
    if (values.sort !== 'newest') query.set('sort', values.sort)
    setParams(query, { replace: true, state: { keepScroll: true } })
  }

  return (
    <section className="page work-page">
      <h1 className="visually-hidden">{language === 'ko' ? '작업물' : 'Work'}</h1>
      <div className="work-toolbar">
        <div className="filter-chips" role="group" aria-label={text.filterLabel}>
          {workTypes.map(value => <button key={value} type="button" className="filter-chip" aria-pressed={type === value}
            onClick={() => { if (value !== type) { select({ type: value }); track('work_filtered', { type: value, language }) } }}>
            {text.types[value]}
          </button>)}
        </div>
        <label className="sort-control">
          <select aria-label={text.sortLabel} value={sort} onChange={event => { select({ sort: event.target.value }); track('work_sorted', { sort: event.target.value, language }) }}>
            {workSorts.map(value => <option key={value} value={value}>{text.sorts[value]}</option>)}
          </select>
        </label>
      </div>
      <p className="visually-hidden" role="status">{text.resultCount.replace('{count}', String(projects.length))}</p>
      {projects.length ? (
        <>
        <h2 className="visually-hidden">{text.listHeading}</h2>
        <div className="grid projects">
          {projects.map((project, index) => <ProjectCard key={project.id} project={project} language={language} location="work" eager={index < 3} />)}
        </div>
        </>
      ) : (
        <div className="work-empty">
          <p>{text.empty}</p>
          <button className="button secondary" type="button" onClick={() => select({ type: 'all' })}>{text.showAll}</button>
        </div>
      )}
    </section>
  )
}
