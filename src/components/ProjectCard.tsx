import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Language } from '../App'
import { track } from '../analytics'
import portfolio from '../data/portfolio.json'
import { projectPath, type projects } from '../data/projects'
import SiteLink from './SiteLink'
import StatusIcon from './StatusIcon'
import { assetUrl } from '../utils/project'

export type Project = (typeof projects)[number]

export default function ProjectCard({ project, language, location, eager = false }: { project: Project; language: Language; location: 'home' | 'work'; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  // The image and the text each link to the detail page, so the website icon beside the chip is not nested in a link.
  const detailLink = {
    to: projectPath(project),
    onClick: () => track('project_opened', { project_id: project.id, type: project.type, location, language }),
    ...(location === 'work' ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
  }
  return (
    <article className="card media project-card-link">
      <Link {...detailLink} tabIndex={-1} aria-hidden="true">
        {project.cover && !failed
          ? <span className="thumb-stack">
              <img className="thumb" src={assetUrl(project.cover)} alt="" width={960} height={600} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
              {'coverHover' in project && <img className="thumb thumb-hover" src={assetUrl(project.coverHover as string)} alt="" width={960} height={600} loading="lazy" onError={event => event.currentTarget.remove()} />}
            </span>
          : <div className={failed ? 'thumb status-message is-error' : 'thumb'}>{failed
              ? <><StatusIcon tone="error" />{language === 'ko' ? '이미지를 불러오지 못했어요.' : 'Unable to load this image.'}</>
              : (language === 'ko' ? '작업물 이미지 준비 중' : 'Project image coming soon')}</div>}
      </Link>
      <div className="card">
        <div className="tag-row">
          <span className="tag">{portfolio.translations[language].work.types[project.kind as 'detail' | 'web' | 'app' | 'branding']}</span>
          <SiteLink url={project.siteUrl} title={project.title[language]} language={language} />
        </div>
        <Link {...detailLink} aria-label={`${project.title[language]}: ${portfolio.translations[language].work.detail}`}>
          <h3>{project.title[language]}</h3>
          <p>{project.summary[language]}</p>
        </Link>
      </div>
    </article>
  )
}
