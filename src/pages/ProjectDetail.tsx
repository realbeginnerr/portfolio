import { Link, useParams } from 'react-router-dom'
import type { Language } from '../App'
import portfolio from '../data/portfolio.json'
import { publishedProjects } from '../data/projects'
import ProjectContent from '../components/ProjectContent'
import CtaBand from '../components/CtaBand'
import SiteLink from '../components/SiteLink'
import useProjectMetadata from '../hooks/useProjectMetadata'
import { durationMonths } from '../utils/project'

const labels = {
  ko: { information: '작업물 정보', device: '기기', duration: '작업 기간', workTime: '작업 시간', team: '팀원 구성', contribution: '나의 기여도', tools: '사용한 툴', months: '개월', invalid: '작업 기간 정보를 확인 중이에요.', previous: '이전 작업물', work: '작업물 목록', next: '다음 작업물', navigation: '작업물 탐색', missing: '작업물을 찾을 수 없어요.', cta: '작업을 함께하고 싶으신가요?', body: '새로운 작업과 협업 제안을 기다려요.', contact: '문의하기' },
  en: { information: 'Project Information', device: 'Device', duration: 'Duration', workTime: 'Work time', team: 'Team', contribution: 'My Contribution', tools: 'Tools', months: 'months', invalid: 'Project dates are being reviewed.', previous: 'Previous Project', work: 'Back to Work', next: 'Next Project', navigation: 'Project navigation', missing: 'Project not found.', cta: 'Have a project in mind?', body: "I'm open to new projects and collaborations.", contact: 'Get in touch' },
}

export default function ProjectDetail({ language }: { language: Language }) {
  const { slug } = useParams()
  const projects = publishedProjects()
  const index = projects.findIndex(project => project.slug === slug)
  const project = projects[index]
  const text = labels[language]
  useProjectMetadata(project?.detail.seo?.title?.[language] ?? project?.title[language] ?? text.missing,
    project?.detail.seo?.description?.[language] ?? project?.summary[language] ?? '', project?.detail.seo?.image, project?.slug, language)
  if (!project) return <section className="page narrow"><p className="eyebrow">404</p><h1>{text.missing}</h1><Link className="text-link" to="/work">{text.work}</Link></section>
  const detail = project.detail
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
      <h1>{project.title[language]}</h1>
      {hasInformation && <>
        {detail.isTemporaryInformation && <p>{language === 'ko' ? '레이아웃 확인용 임시 데이터이며, 실제 작업 기간·팀·기여도·사용 도구가 아니에요.' : 'Temporary data for layout preview, not actual project dates, team, contributions, or tools.'}</p>}
        <dl className="project-metadata">
          {detail.device?.[language] && <div><dt>{text.device}</dt><dd>{detail.device[language]}</dd></div>}
          {!!team.length && <div><dt>{detail.teamLabel?.[language] ?? text.team}</dt><dd><ul>{team.map((item, i) => <li key={i}>{item.role[language]}{item.count ? ` × ${item.count}` : ''}</li>)}</ul></dd></div>}
          {detail.endDate && <div><dt>{text.duration}</dt><dd>{!detail.startDate || detail.startDate === detail.endDate ? detail.endDate.replace('-', '.') : months ? `${detail.startDate.replace('-', '.')} ~ ${detail.endDate.replace('-', '.')} (${months}${language === 'ko' ? '' : ' '}${text.months})` : text.invalid}</dd></div>}
          {detail.endDate && detail.workTime?.[language] && <div><dt>{text.workTime}</dt><dd>{detail.workTime[language]}</dd></div>}
          {!!contributions.length && <div><dt>{text.contribution}</dt><dd><ul>{contributions.map((item, i) => <li key={i}>{item.role[language]} — {item.percentage}%</li>)}</ul></dd></div>}
          {!!detail.tools?.length && <div><dt>{text.tools}</dt><dd>{detail.tools.join(', ')}</dd></div>}
        </dl>
      </>}
      <p className="lead">{detail.description?.[language] ?? project.shortDescription[language]}</p>
      {detail.contentBlocks.some(block => block.type !== 'text') && <p className="project-image-hint">{language === 'ko' ? '이미지를 누르면 크게 볼 수 있어요.' : 'Select an image to view it full size.'}</p>}
    </header>
    {!!detail.contentBlocks.length && <div className="project-content"><ProjectContent blocks={detail.contentBlocks} language={language} /></div>}
    </div>
    <nav className="page project-navigation band" aria-label={text.navigation}>
      {projects[index - 1] && <Link className="text-link" to={`/work/${projects[index - 1].slug}`}>{text.previous}: {projects[index - 1].title[language]}</Link>}
      <Link className="button secondary" to="/work">{text.work}</Link>
      {projects[index + 1] && <Link className="text-link" to={`/work/${projects[index + 1].slug}`}>{text.next}: {projects[index + 1].title[language]}</Link>}
    </nav>
    <CtaBand language={language} location="project_detail" />
  </article>
}
