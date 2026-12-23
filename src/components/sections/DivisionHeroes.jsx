import { useState } from 'react'
import { Breadcrumb, LineReveal, Photo, Reveal, Section } from '../ui/UI'
import Icon from '../ui/Icon'
import { usePriceRequest } from '../forms/priceContext'
import { imageSrc, imageSrcSet } from '../../lib/images'
import { splitTitle } from '../../lib/text'

/**
 * Each division opens in its own register, drawn from its trade: a press
 * sheet for print, a building's care plan for facilities, a design studio
 * for architecture, a gift shelf for merchandise, a stage for events. The
 * palette, type and sections below stay the parent company's.
 */

/* ---------- Printing: the press sheet ---------- */

export function PressHero({ d, crumbs, children }) {
  return (
    <section className="dhero press">
      <div className="container">
        <Breadcrumb items={crumbs} />
        <div className="press__grid">
          <div className="press__copy">
            <LineReveal as="h1" className="press__title" lines={splitTitle(d.heroTitle)} label={d.heroTitle} />
            <Reveal as="p" delay={140} className="press__sub">{d.heroText}</Reveal>
            <Reveal delay={220} className="dhero__actions">{children}</Reveal>
          </div>
          <Reveal delay={80} className="press__sheet">
            <span className="press__marks" aria-hidden="true"><i /><i /><i /><i /></span>
            <Photo name={d.image} alt={d.heroPlate} ratio="1 / 1" priority sizes="(max-width: 900px) 100vw, 40vw" />
            <div className="press__bar" aria-hidden="true">
              <i /><i /><i /><i /><i /><i />
              <svg viewBox="0 0 24 24" width="18" height="18" className="press__reg">
                <circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1" />
                <path d="M12 2v20M2 12h20" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Facilities: the care plan ---------- */

export function CareHero({ d, crumbs, children }) {
  return (
    <section className="dhero care">
      <div className="container care__grid">
        <div className="care__copy">
          <Breadcrumb items={crumbs} />
          <LineReveal as="h1" className="care__title" lines={splitTitle(d.heroTitle)} label={d.heroTitle} />
          <Reveal as="p" delay={140} className="care__sub">{d.heroText}</Reveal>
          <Reveal delay={220} className="dhero__actions">{children}</Reveal>
        </div>
        <div className="care__media">
          <Photo name={d.image} alt={d.heroPlate} ratio="5 / 4" priority sizes="(max-width: 900px) 100vw, 46vw" />
          <Reveal delay={260} className="care__board">
            <p className="care__board-title">What we look after</p>
            <ul>
              {d.offers.map((o) => (
                <li key={o.name}>
                  <Icon name="check" size={13} />
                  {o.name}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

/* ---------- Architecture: the studio ---------- */

export function StudioHero({ d, crumbs, children }) {
  return (
    <section className="dhero studio">
      <div className="container">
        <Breadcrumb items={crumbs} />
        <div className="studio__meta">
          <span>{d.name}</span>
          <span>Islamabad and Rawalpindi</span>
          <span>Studio since 1988</span>
        </div>
        <LineReveal as="h1" className="studio__title" lines={splitTitle(d.heroTitle)} label={d.heroTitle} />
        <div className="studio__row">
          <Reveal as="p" delay={140} className="studio__sub">{d.heroText}</Reveal>
          <Reveal delay={220} className="dhero__actions">{children}</Reveal>
        </div>
        <Reveal delay={120} className="studio__plate">
          <Photo name={d.image} alt={d.heroPlate} ratio="21 / 9" priority sizes="(max-width: 1320px) 100vw, 1240px" />
          <p className="studio__caption">
            <span>{d.heroPlate}</span>
            <span>Islamabad</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/**
 * The studio's services as an index: one numbered line each, the picture of
 * the one under the pointer (or keyboard) shown beside the list.
 */
export function StudioIndex({ d }) {
  const [on, setOn] = useState(0)
  const requestPrice = usePriceRequest()
  return (
    <Section tone="white" className="sindex">
      <header className="sindex__head">
        <h2 className="sindex__title">{d.offerTitle}</h2>
        <p className="sindex__count">{d.offers.length} services, one studio</p>
      </header>
      <div className="sindex__grid">
        <ol className="sindex__list">
          {d.offers.map((o, i) => (
            <li key={o.name} className={i === on ? 'is-on' : ''}>
              <button
                type="button"
                className="sindex__row"
                onMouseEnter={() => setOn(i)}
                onFocus={() => setOn(i)}
                onClick={() => requestPrice({ product: o.name, division: d.id })}
              >
                <span className="sindex__n">{String(i + 1).padStart(2, '0')}</span>
                <span className="sindex__name">{o.name}</span>
                <span className="sindex__ex">{o.examples}</span>
                <span className="sindex__cta">
                  Request a price
                  <Icon name="arrow" size={14} />
                </span>
              </button>
            </li>
          ))}
        </ol>
        <div className="sindex__preview" aria-hidden="true">
          {d.offers.map((o, i) => (
            <img
              key={o.name}
              className={i === on ? 'is-on' : ''}
              src={imageSrc(o.image)}
              srcSet={imageSrcSet(o.image)}
              sizes="(max-width: 900px) 100vw, 40vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </Section>
  )
}

/* ---------- Merchandise: the gift shelf ---------- */

export function ShelfHero({ d, crumbs, children }) {
  const shelf = d.offers.slice(0, 3)
  return (
    <section className="dhero shelf">
      <div className="container">
        <Breadcrumb items={crumbs} />
        <div className="shelf__head">
          <LineReveal as="h1" className="shelf__title" lines={splitTitle(d.heroTitle)} label={d.heroTitle} />
          <Reveal as="p" delay={140} className="shelf__sub">{d.heroText}</Reveal>
          <Reveal delay={220} className="dhero__actions">{children}</Reveal>
        </div>
        <ul className="shelf__row">
          {shelf.map((o, i) => (
            <Reveal as="li" key={o.name} delay={120 + i * 90} className="shelf__item">
              <Photo name={o.image} ratio="4 / 3" priority={i === 0} sizes="(max-width: 760px) 100vw, 30vw" />
              <span className="shelf__tag">{o.name}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---------- Events: the stage ---------- */

export function StageHero({ d, crumbs, children }) {
  const names = d.offers.map((o) => o.name)
  return (
    <section className="dhero stage">
      <img
        className="stage__img"
        src={imageSrc('stage-lights')}
        srcSet={imageSrcSet('stage-lights')}
        sizes="100vw"
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="container stage__inner">
        <Breadcrumb items={crumbs} light />
        <LineReveal as="h1" className="stage__title" lines={splitTitle(d.heroTitle)} label={d.heroTitle} />
        <Reveal as="p" delay={140} className="stage__sub">{d.heroText}</Reveal>
        <Reveal delay={220} className="dhero__actions">{children}</Reveal>
      </div>
      <div className="stage__ticker">
        <div className="stage__track">
          <ul>
            {names.map((n) => <li key={n}>{n}</li>)}
          </ul>
          <ul aria-hidden="true">
            {names.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

