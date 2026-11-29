import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Language } from '../App'
import { track } from '../analytics'
import portfolio from '../data/portfolio.json'
import type { projects } from '../data/projects'
import { assetUrl } from '../utils/project'

export type Project = (typeof projects)[number]

export default function ProjectCard({ project, language, location }: { project: Project; language: Language; location: 'home' | 'work' }) {
  const [failed, setFailed] = useState(false)
  return (
    <Link className="card media project-card-link" onClick={() => track('project_opened', { project_id: project.id, type: project.type, location, language })} to={`/work/${project.slug}`} aria-label={`${project.title[language]}: ${portfolio.translations[language].work.detail}`}>
      {project.cover && !failed
        ? <img className="thumb" src={assetUrl(project.cover)} alt="" width={960} height={600} loading="lazy" onError={() => setFailed(true)} />
        : <div className="thumb">{failed
            ? (language === 'ko' ? '이미지를 불러오지 못했어요.' : 'Unable to load this image.')
            : (language === 'ko' ? '작업물 이미지 준비 중' : 'Project image coming soon')}</div>}
      <div className="card">
        <span className="tag">{[project.category, project.year].filter(Boolean).join(' · ')}</span>
        <h3>{project.title[language]}</h3>
        <p>{project.summary[language]}</p>
        {location === 'work' && <span className="text-link">{portfolio.translations[language].work.detail}</span>}
      </div>
    </Link>
  )
}
