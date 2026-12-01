import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import type { Language } from '../App'
import CtaBand from '../components/CtaBand'
import { pricingText, services, type Tier } from '../data/pricing'

function PriceLine({ tier, language }: { tier: Tier; language: Language }) {
  const text = pricingText[language]
  if (!tier.negotiable) return (
    <p className="price">
      <strong>{tier.price.amount[language]}</strong><span>{tier.price.vat[language]}</span>
    </p>
  )
  return (
    <p className="price">
      <strong>{text.negotiable}</strong>
      <span>{text.reference}: {tier.price.amount[language]} ({tier.price.vat[language]})</span>
      {tier.note && <span>{tier.note[language]}</span>}
    </p>
  )
}

export default function Pricing({ language }: { language: Language }) {
  const text = pricingText[language]

  useEffect(() => {
    const previousTitle = document.title
    const existing = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    const previousDescription = existing?.content
    const description = existing ?? document.createElement('meta')
    description.name = 'description'
    description.content = text.seoDescription
    if (!existing) document.head.append(description)
    document.title = text.seoTitle
    return () => {
      document.title = previousTitle
      if (existing) existing.content = previousDescription ?? ''
      else description.remove()
    }
  }, [text])

  return (
    <article className="pricing-page" lang={language}>
      <h1 className="visually-hidden">{text.title}</h1>
      {/* 서비스마다 한 섹션이고, 연한 띠부터 시작해 흰색과 번갈아 써 구분한다. */}
      {services.map((service, index) => <section key={service.id} className={`page section price-service${index % 2 ? '' : ' band'}`} aria-labelledby={`pricing-${service.id}`}>
        <div className="section-head">
          <h2 id={`pricing-${service.id}`}>{service.name[language]}</h2>
          {service.note && <p>{service.note[language]}</p>}
        </div>
        <div className={`price-tiers columns-${service.tiers.length}`}>
          {service.tiers.map(tier => <article key={tier.name.en} className={tier.recommended ? 'recommended' : undefined}>
            <h3>{tier.name[language]}{tier.recommended && <span className="price-badge">{text.recommended}</span>}</h3>
            <PriceLine tier={tier} language={language} />
            <dl>{tier.rows.map(item => <div key={item.label.en}>
              <dt>{item.label[language]}</dt>
              {/* 정하지 않은 항목은 빈칸으로 보이고, 화면 읽기에는 안내를 준다. */}
              <dd>{item.value[language] || <span className="visually-hidden">{text.undecided}</span>}</dd>
            </div>)}</dl>
          </article>)}
        </div>
        {index === services.length - 1 && <p className="price-notice">{text.notice}</p>}
        <div className="price-related"><Link className="text-link" to={`/work?type=${service.workType}`} target="_blank" rel="noopener noreferrer" aria-label={`${service.name[language]}: ${text.related} (${text.newTab})`}>{text.related}</Link></div>
      </section>)}

      <CtaBand language={language} location="pricing" />
    </article>
  )
}
