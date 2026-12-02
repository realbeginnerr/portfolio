import { useEffect, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { Language } from '../App'
import CtaBand from '../components/CtaBand'
import { policies, pricingText, services, type Tier } from '../data/pricing'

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

  // 해시 라우터라 #앵커를 쓸 수 없어 직접 스크롤하고 제목으로 초점을 옮긴다.
  const showPolicy = () => {
    const heading = document.getElementById('pricing-policy')
    heading?.closest('section')?.scrollIntoView()
    heading?.focus({ preventScroll: true })
  }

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
          {/* --rows는 넓은 화면에서 옆 카드와 행 높이를 맞출 때 쓴다. */}
          {service.tiers.map(tier => <article key={tier.name.en} className={tier.recommended ? 'recommended' : undefined} style={{ '--rows': tier.rows.length } as CSSProperties}>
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
        <div className="price-related"><button type="button" className="text-link" onClick={showPolicy}>{text.policyLink}</button><Link className="text-link" to={`/work?type=${service.workType}`} target="_blank" rel="noopener noreferrer" aria-label={`${service.name[language]}: ${text.related} (${text.newTab})`}>{text.related}</Link></div>
      </section>)}

      <section className={`page section price-service price-policy${services.length % 2 ? '' : ' band'}`} aria-labelledby="pricing-policy">
        <div className="section-head">
          <h2 id="pricing-policy" tabIndex={-1}>{policies.title[language]}</h2>
        </div>
        <div className="price-tiers columns-2">
          {policies.cards.map(card => <article key={card.id}>
            <h3>{card.name[language]}</h3>
            <div>{card.body.map(line => <p key={line.en}>{line[language]}</p>)}</div>
            {card.groups.map(group => <div className="price-examples" key={group.name.en}>
              <h4>{group.name[language]}</h4>
              <ul>{group.items.map(item => <li key={item.en}>{item[language]}</li>)}</ul>
            </div>)}
            {card.note && <p className="price-examples">{card.note[language]}</p>}
          </article>)}
        </div>
      </section>

      <CtaBand language={language} location="pricing" />
    </article>
  )
}
