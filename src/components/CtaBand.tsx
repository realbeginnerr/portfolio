import { Link } from 'react-router-dom'
import type { Language } from '../App'
import { track } from '../analytics'
import { SHOW_PRICING_NAV, pricingText } from '../data/pricing'
import portfolio from '../data/portfolio.json'
import InquiryLink from './InquiryLink'

// 홈·상세·디자이너·비용안내 화면 맨 아래의 전체 폭 초록 문의 섹션. 문구·구조는 여기서만 관리한다.
export default function CtaBand({ language, location }: { language: Language; location: 'home_cta' | 'project_detail' | 'about' | 'pricing' }) {
  const home = portfolio.translations[language].home
  return (
    <section className="page section cta-band cta-full">
      <h2>{home.ctaTitle}</h2>
      <p>{home.ctaBody}</p>
      <div className="cta-actions">
        {SHOW_PRICING_NAV && location !== 'pricing' && <Link className="button on-primary-outline" to="/pricing" onClick={() => track('pricing_clicked', { location, language })}>{pricingText[language].menu}</Link>}
        <InquiryLink className="button secondary" language={language} location={location} label={home.contact} />
      </div>
    </section>
  )
}
