import { Link } from 'react-router'
import { Seal } from '../brand/Brand'
import Icon from '../ui/Icon'
import { ArrowLink, Breadcrumb, LineReveal, Photo, Reveal } from '../ui/UI'
import { usePriceRequest } from '../forms/priceContext'
import { divisionById } from '../../data/divisions'

/* ---------- Case study card ---------- */

export function CaseCard({ study, featured = false, delay = 0 }) {
  const divs = study.divisions.map((id) => divisionById(id))
  return (
    <Reveal delay={delay} className={`case-card ${featured ? 'case-card--featured' : ''}`}>
      <Link to={`/case-studies/${study.slug}`} className="case-card__link">
        <Photo
          name={study.image}
          ratio={featured ? '4 / 3' : '3 / 2'}
          sizes={featured ? '(max-width: 900px) 100vw, 60vw' : '(max-width: 760px) 100vw, 50vw'}
        />
        <span className="case-card__body">
          <span className="case-card__meta">
            {divs.map((d) => d.code.charAt(0) + d.code.slice(1).toLowerCase()).join(' and ')}
          </span>
          <span className="case-card__title">
            {study.client}: {study.title}
          </span>
          <span className="case-card__text">{study.summary}</span>
          <span className="arrow-link">
            <span>Read the story</span>
            <Icon name="arrow" size={15} />
          </span>
        </span>
      </Link>
    </Reveal>
  )
}

/* ---------- Offer card with price request ---------- */

export function OfferCard({ name, examples, image, division, delay = 0 }) {
  const requestPrice = usePriceRequest()
  return (
    <Reveal delay={delay} className="offer">
      <Photo name={image} ratio="3 / 2" sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 400px" />
      <div className="offer__body">
        <h3 className="offer__title">{name}</h3>
        <p className="offer__text">{examples}</p>
        <ArrowLink onClick={() => requestPrice({ product: name, division })}>Request a price</ArrowLink>
      </div>
    </Reveal>
  )
}

/**
 * Events: a service as a card from a printed event programme. Numbered like
 * a running order, a small photo, the name, what it covers, and a price
 * request; framed with the double rule of an invitation. Compact, so all six
 * sit in two rows (styles in divisions.css, "Events: the programme").
 */
export function ProgrammeCard({ no, name, examples, image, division, delay = 0 }) {
  const requestPrice = usePriceRequest()
  return (
    <Reveal as="li" delay={delay} className="pcard">
      <Photo name={image} ratio="1 / 1" className="pcard__photo" sizes="120px" />
      <div className="pcard__body">
        <span className="pcard__no">No. {String(no).padStart(2, '0')}</span>
        <h3 className="pcard__title">{name}</h3>
        <p className="pcard__text">{examples}</p>
        <ArrowLink onClick={() => requestPrice({ product: name, division })}>Request a price</ArrowLink>
      </div>
    </Reveal>
  )
}

/* ---------- Inner page hero ---------- */

export function PageHero({ eyebrow, lines, label, sub, image, imageAlt = '', breadcrumb, seal = false, aside, children, className = '' }) {
  return (
    <section className={`page-hero ${image || aside ? 'page-hero--media' : ''} ${className}`}>
      <div className="container">
        {breadcrumb && <Breadcrumb items={breadcrumb} />}
        <div className="page-hero__grid">
          <div className="page-hero__copy">
            {eyebrow && <Reveal className="page-hero__eyebrow">{eyebrow}</Reveal>}
            <LineReveal as="h1" lines={lines} label={label} className="page-hero__title" />
            {sub && (
              <Reveal as="p" delay={140} className="page-hero__sub">
                {sub}
              </Reveal>
            )}
            {children && (
              <Reveal delay={220} className="page-hero__actions">
                {children}
              </Reveal>
            )}
          </div>
          {aside && (
            <Reveal delay={80} className="page-hero__media page-hero__aside">
              {aside}
            </Reveal>
          )}
          {image && !aside && (
            <Reveal delay={80} className="page-hero__media">
              <Photo name={image} alt={imageAlt} ratio="5 / 4" frame="mat" priority sizes="(max-width: 900px) 100vw, 46vw" />
              {seal && <Seal className="page-hero__seal" size={118} />}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}

/* ---------- CTA panel ---------- */

export function CtaPanel({ title, text, children, tone = 'light' }) {
  return (
    <Reveal className={`cta-panel cta-panel--${tone}`}>
      <div className="cta-panel__copy">
        <h2 className="cta-panel__title">{title}</h2>
        {text && <p className="cta-panel__text">{text}</p>}
      </div>
      <div className="cta-panel__actions">{children}</div>
    </Reveal>
  )
}
