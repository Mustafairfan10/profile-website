import { useState } from 'react'
import { Link } from 'react-router'
import { Lockup, Seal } from '../brand/Brand'
import Icon from '../ui/Icon'
import { ArrowLink, Breadcrumb, LineReveal, Photo, Reveal } from '../ui/UI'
import { usePriceRequest } from '../forms/priceContext'
import { DIVISIONS, divisionById, divisionPath } from '../../data/divisions'
import { imageSrc, imageSrcSet } from '../../lib/images'

/* ---------- The divisions, as an index ---------- */

const ROMAN = ['I', 'II', 'III', 'IV', 'V']

/**
 * The divisions set like the contents page of a printed book: numbered rows
 * on a red thread, with a framed photograph that follows the row the reader
 * points at or tabs to. Every row is a plain link to its division.
 */
export function DivisionIndex({ exclude }) {
  const list = DIVISIONS.filter((d) => d.id !== exclude)
  const [active, setActive] = useState(0)
  const d = list[active]
  return (
    <div className="dindex" style={{ '--n': list.length }}>
      <ol className="dindex__list">
        {list.map((item, i) => {
          const n = ROMAN[DIVISIONS.indexOf(item)]
          return (
            <li key={item.id} className={`dindex__item ${i === active ? 'is-on' : ''}`}>
              <Link
                to={divisionPath(item)}
                className="dindex__link"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <span className="dindex__num" aria-hidden="true">{n}</span>
                <img className="dindex__thumb" src={imageSrc(item.image)} srcSet={imageSrcSet(item.image)} sizes="64px" alt="" loading="lazy" decoding="async" />
                <span className="dindex__text">
                  <span className="dindex__name">{item.name}</span>
                  <span className="dindex__short">{item.short}</span>
                </span>
                <Icon name="arrow" size={18} className="dindex__go" />
              </Link>
            </li>
          )
        })}
      </ol>

      <div className="dindex__stage" aria-hidden="true">
        <div className="dindex__frame">
          {list.map((item, i) => (
            <img
              key={item.id}
              className={`dindex__img ${i === active ? 'is-on' : ''}`}
              src={imageSrc(item.image)}
              srcSet={imageSrcSet(item.image)}
              sizes="(max-width: 900px) 0px, 40vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
        <div className="dindex__label">
          <Lockup code={d.code} size="sm" />
          <span className="dindex__plate">Plate {ROMAN[DIVISIONS.indexOf(d)]}</span>
        </div>
      </div>
    </div>
  )
}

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
