import { Link, Navigate, useParams } from 'react-router-dom'
import type { Language } from '../App'
import portfolio from '../data/portfolio.json'
import { projectPath, publishedProjects } from '../data/projects'
import ProjectContent from '../components/ProjectContent'
import CtaBand from '../components/CtaBand'
import SiteLink from '../components/SiteLink'
import ScrollTopButton from '../components/ScrollTopButton'
import useProjectMetadata from '../hooks/useProjectMetadata'
import { durationMonths } from '../utils/project'

const labels = {
  ko: { information: '작업물 정보', device: '기기', duration: '작업 기간', workTime: '작업 시간', team: '팀원 구성', contribution: '나의 기여도', tools: '사용한 툴', related: '함께 진행한 작업', newTab: '새 창에서 열기', contents: '목차', months: '개월', invalid: '작업 기간 정보를 확인 중이에요.', previous: '이전 작업물', work: '작업물 목록', next: '다음 작업물', navigation: '작업물 탐색', missing: '작업물을 찾을 수 없어요.', cta: '작업을 함께하고 싶으신가요?', body: '새로운 작업과 협업 제안을 기다려요.', contact: '문의하기' },
  en: { information: 'Project Information', device: 'Device', duration: 'Duration', workTime: 'Work time', team: 'Team', contribution: 'My Contribution', tools: 'Tools', related: 'Also worked on', newTab: 'Opens in a new tab', contents: 'Contents', months: 'months', invalid: 'Project dates are being reviewed.', previous: 'Previous Project', work: 'Back to Work', next: 'Next Project', navigation: 'Project navigation', missing: 'Project not found.', cta: 'Have a project in mind?', body: "I'm open to new projects and collaborations.", contact: 'Get in touch' },
}

export default function ProjectDetail({ language }: { language: Language }) {
  const { slug, sub } = useParams()
  const projects = publishedProjects()
  const index = projects.findIndex(project => project.slug === slug)
  const project = projects[index]
  // A part of the project that has its own page (/work/:slug/:sub) uses this same layout; its title, text and blocks replace the main ones once they are supplied.
  const subPage = sub ? project?.detail.relatedPages?.find(page => page.slug === sub) : undefined
  const text = labels[language]
  const title = (subPage?.pageTitle ?? subPage?.title)?.[language] ?? project?.title[language]
  useProjectMetadata(subPage ? title ?? text.missing : project?.detail.seo?.title?.[language] ?? title ?? text.missing,
    subPage?.description?.[language] ?? project?.detail.seo?.description?.[language] ?? project?.summary[language] ?? '', project?.detail.seo?.image, project?.slug, language)
  // A list-card project has no page of its own: its address leads to the page it points at.
  if (project?.path && !sub) return <Navigate to={project.path} replace />
  if (!project || (sub && !subPage)) return <section className="page narrow"><p className="eyebrow">404</p><h1>{text.missing}</h1><Link className="text-link" to="/work">{text.work}</Link></section>
  const detail = project.detail
  const blocks = subPage?.contentBlocks ?? detail.contentBlocks
  // Contents list: the write-up titles (text blocks that have only a heading). Shown when there are two or more.
  const titles = blocks.filter(block => block.type === 'text' && block.heading?.[language] && !block.body[language]).sort((a, b) => a.order - b.order)
  const months = detail.startDate && detail.endDate ? durationMonths(detail.startDate, detail.endDate) : null
  const team = detail.teamMembers?.filter(item => item.role[language] && (item.count === undefined || (Number.isInteger(item.count) && item.count > 0))) ?? []
  const contributions = detail.contributions?.filter(item => item.role[language] && Number.isFinite(item.percentage) && item.percentage >= 0 && item.percentage <= 100) ?? []
  const hasInformation = Boolean(detail.device?.[language] || detail.endDate || team.length || contributions.length || detail.tools?.length)
  return <article className="project-detail" lang={language}>
    <div className="project-layout">
    <header className="project-header">
      <div className="tag-row">
        <span className="tag" lang={language}>{portfolio.translations[language].work.types[project.kind as 'detail' | 'web' | 'app' | 'branding']}</span>
        <SiteLink url={project.siteUrl} title={project.title[language]} language={language} />
      </div>
      <h1>{title}</h1>
      {hasInformation && <>
        {detail.isTemporaryInformation && <p>{language === 'ko' ? '레이아웃 확인용 임시 데이터이며, 실제 작업 기간·팀·기여도·사용 도구가 아니에요.' : 'Temporary data for layout preview, not actual project dates, team, contributions, or tools.'}</p>}
        <dl className="project-metadata">
          {detail.facts?.map((fact, i) => fact.label[language] && fact.value[language] && <div key={i}><dt>{fact.label[language]}</dt><dd>{fact.value[language]}</dd></div>)}
          {detail.device?.[language] && <div><dt>{text.device}</dt><dd>{detail.device[language]}</dd></div>}
          {!!team.length && <div><dt>{detail.teamLabel?.[language] ?? text.team}</dt><dd><ul>{team.map((item, i) => <li key={i}>{item.role[language]}</li>)}</ul></dd></div>}
          {detail.endDate && <div><dt>{text.duration}</dt><dd>{!detail.startDate || detail.startDate === detail.endDate ? [detail.endDate.replace('-', '.'), detail.period?.[language] && `(${detail.period[language]})`].filter(Boolean).join(' ') : months ? `${detail.startDate.replace('-', '.')} ~ ${detail.endDate.replace('-', '.')} (${months}${language === 'ko' ? '' : ' '}${text.months})` : text.invalid}</dd></div>}
          {detail.endDate && detail.workTime?.[language] && <div><dt>{text.workTime}</dt><dd>{detail.workTime[language]}</dd></div>}
          {!!contributions.length && <div><dt>{text.contribution}</dt><dd><ul>{contributions.map((item, i) => <li key={i}>{item.role[language]} — {item.percentage}%</li>)}</ul></dd></div>}
          {!!detail.tools?.length && <div><dt>{text.tools}</dt><dd>{detail.tools.join(', ')}</dd></div>}
          {!!detail.relatedPages?.length && <div className="project-related"><dt>{text.related}</dt><dd><ul>{detail.relatedPages.map(page => {
            // On a separate page, its own entry becomes a link back to the main project page.
            const isCurrent = page.slug === sub && !!detail.mainPageLabel
            return <li key={page.slug}>
              <Link className="text-link" to={isCurrent ? `/work/${project.slug}` : `/work/${project.slug}/${page.slug}`} target="_blank" rel="noopener noreferrer" title={text.newTab}>{isCurrent ? detail.mainPageLabel?.[language] : page.title[language]}</Link></li>
          })}</ul></dd></div>}
        </dl>
      </>}
      {titles.length > 1 && <nav className="project-toc" aria-labelledby="project-toc-label">
        <h2 id="project-toc-label">{text.contents}</h2>
        {/* Buttons, not #links: the site's routes already live in the address after "#". */}
        <ul>{titles.map(block => <li key={block.id} className={block.type === 'text' && block.grouped ? 'grouped' : undefined}><button type="button" onClick={() => {
          const section = document.getElementById(`block-${block.id}`)
          section?.scrollIntoView({ block: 'start' })
          section?.focus({ preventScroll: true })
        }}>{block.type === 'text' && block.heading?.[language]}</button></li>)}</ul>
      </nav>}
      <p className="lead">{subPage?.description?.[language] ?? detail.description?.[language] ?? project.shortDescription[language]}</p>
    </header>
    {!!blocks.length && <div className="project-content"><ProjectContent blocks={blocks} language={language} /></div>}
    </div>
    <nav className="page project-navigation band" aria-label={text.navigation}>
      {projects[index - 1] && <Link className="text-link" to={projectPath(projects[index - 1])}>{text.previous}: {projects[index - 1].title[language]}</Link>}
      <Link className="button secondary" to="/work">{text.work}</Link>
      {projects[index + 1] && <Link className="text-link" to={projectPath(projects[index + 1])}>{text.next}: {projects[index + 1].title[language]}</Link>}
    </nav>
    <CtaBand language={language} location="project_detail" />
    <ScrollTopButton language={language} />
  </article>
}
