import type { Language } from '../App'
import portfolio from '../data/portfolio.json'
import InquiryLink from './InquiryLink'

// 홈·상세·디자이너 화면 맨 아래의 전체 폭 초록 문의 섹션. 문구·구조는 여기서만 관리한다.
export default function CtaBand({ language, location }: { language: Language; location: 'home_cta' | 'project_detail' | 'about' }) {
  const home = portfolio.translations[language].home
  return (
    <section className="page section cta-band cta-full">
      <h2>{home.ctaTitle}</h2>
      <p>{home.ctaBody}</p>
      <InquiryLink className="button secondary" language={language} location={location} label={home.contact} />
    </section>
  )
}
