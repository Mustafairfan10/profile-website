import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import { InkMark, Lockup } from '../components/brand/Brand'
import { ArrowLink, Button, LineReveal, Photo, Quote, Reveal, Section, SectionHead, Seo, Stat } from '../components/ui/UI'
import { OfferCard } from '../components/sections/Blocks'
import Icon from '../components/ui/Icon'
import HeroReel from '../components/sections/HeroReel'
import QuickEnquiry from '../components/forms/QuickEnquiry'
import { CLIENT_STRIP, PROCESS, STATS, TESTIMONIAL, TIMELINE } from '../data/site'
import { CASE_STUDIES } from '../data/catalogue'
import { DIVISIONS, divisionById, divisionPath } from '../data/divisions'
import { imageSrc, imageSrcSet } from '../lib/images'
import { prefersReducedMotion } from '../lib/hooks'


const REEL_MS = 6500

/**
 * The hero: Profile as a parent company. The promise on the left, over a
 * reel of the five businesses at work; the bar along the foot names each
 * one, shows which is on screen, and takes a visitor straight in. Hovering
 * or focusing a business in the bar brings up its picture.
 */
function Hero() {
  const [reduced] = useState(prefersReducedMotion)
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(reduced)
  const [holding, setHolding] = useState(false)
  const [armed, setArmed] = useState(false)
  const running = !paused && !holding

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => {
      if (!document.hidden) setActive((a) => (a + 1) % DIVISIONS.length)
    }, REEL_MS)
    return () => clearTimeout(t)
  }, [active, running])

  const preview = (i) => {
    setActive(i)
    setHolding(true)
  }

  return (
    <section className={`hero${running ? ' is-running' : ''}`}>
      <HeroReel divisions={DIVISIONS} active={active} armed={armed} onFirstLoad={() => setTimeout(() => setArmed(true), 600)} />
      <div className="container hero__inner">
        <div className="hero__copy">
          <LineReveal
            as="h1"
            className="display hero__title"
            label="One trusted name behind your brand."
            lines={[
              <>
                One <InkMark>trusted</InkMark> name
              </>,
              'behind your brand.',
            ]}
            delay={100}
          />
          <Reveal as="p" delay={180} className="hero__sub">
            Printing, facility management, architecture and interiors, corporate merchandise and events: five specialist businesses under one
            name, in Islamabad and Rawalpindi since 1988.
          </Reveal>
          <Reveal delay={260} className="hero__actions">
            <Button to="/products" variant="primary" icon="arrow">Explore products</Button>
          </Reveal>
        </div>
      </div>
      {/* The dock: a frosted band across the foot of the hero, one cell per business. */}
      <div className="hero__dock" id="divisions">
        <div className="container hero__foot">
          <nav className="hero__bar" aria-label="Our divisions" onMouseLeave={() => setHolding(false)} onBlur={() => setHolding(false)}>
            <ol className="hero__bar-list">
              {DIVISIONS.map((d, i) => (
                <li key={d.id} className={i === active ? 'is-on' : ''}>
                  <Link to={divisionPath(d)} className="hero__bar-link" onMouseEnter={() => preview(i)} onFocus={() => preview(i)}>
                    <span className="hero__bar-tile" aria-hidden="true">
                      <Icon name={d.icon} size={18} />
                    </span>
                    <span className="hero__bar-name">{d.label}</span>
                    <Icon name="arrow" size={14} className="hero__bar-go" />
                  </Link>
                  {i === active && <span key={active} className="hero__bar-progress" aria-hidden="true" />}
                  <span className="hero__peek" aria-hidden="true">
                    <img src={imageSrc(`${d.webImage}-sm`)} alt="" loading="lazy" decoding="async" width="720" height="480" />
                  </span>
                </li>
              ))}
            </ol>
          </nav>
          {!reduced && (
            <button
              type="button"
              className="hero__pause"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Play the slideshow' : 'Pause the slideshow'}
            >
              <Icon name={paused ? 'play' : 'pause'} size={13} />
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

/** Clientele: the organisations Profile works for, straight under the hero. */
function Clientele() {
  return (
    <section className="clientele" aria-labelledby="clientele-title">
      <div className="container clientele__inner">
        <h2 id="clientele-title" className="clientele__title">
          Trusted by institutions across the capital
        </h2>
        <div className="marquee">
          <div className="marquee__track">
            {[0, 1].map((copy) => (
              <ul key={copy} className="clientele__list" aria-hidden={copy === 1 ? 'true' : undefined}>
                {CLIENT_STRIP.map((c) => (
                  <li key={c.name} className={c.logo ? 'is-logo' : ''}>
                    {c.name}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/**
 * Our businesses: the group's portfolio as an index, one row per division:
 * its number, a photograph, what it is, what it does, and the way in.
 */
// oxlint-disable-next-line no-unused-vars -- parked, see Home()
function Businesses() {
  return (
    <Section tone="white" id="divisions" className="biz">
      <header className="split-head">
        <LineReveal as="h2" lines={['One parent company.', 'Five specialist businesses.']} className="split-head__title" />
        <Reveal as="p" delay={160} className="split-head__sub">
          Each division has its own team, tools and track record. Together they give a client one partner for print, facilities, spaces,
          merchandise and events.
        </Reveal>
      </header>

      <ol className="biz__list">
        {DIVISIONS.map((d, i) => (
          <Reveal as="li" key={d.id} delay={i * 60} className="biz__row">
            <Link to={divisionPath(d)} className="biz__link">
              <span className="biz__num" aria-hidden="true"><Icon name={d.icon} size={28} /></span>
              <span className="biz__media">
                <img src={imageSrc(d.image)} srcSet={imageSrcSet(d.image)} sizes="(max-width: 760px) 92vw, 300px" alt="" width="720" height="480" loading="lazy" decoding="async" />
              </span>
              <span className="biz__main">
                <Lockup code={d.code} size="xs" />
                <span className="biz__name">{d.name}</span>
                <span className="biz__text">{d.short}</span>
              </span>
              <span className="biz__offers" aria-label={`${d.name} services`}>
                {d.offers.slice(0, 4).map((o) => (
                  <span key={o.name} className="biz__offer">{o.name}</span>
                ))}
              </span>
              <span className="biz__go" aria-hidden="true">
                <Icon name="arrow" size={20} />
              </span>
            </Link>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

/**
 * Find what you need: a list of the divisions on the left, and what the
 * chosen one offers on the right. Vertical tabs: arrow keys move between
 * them, Home and End jump to the ends.
 */
// oxlint-disable-next-line no-unused-vars -- parked, see Home()
function Explore() {
  const [active, setActive] = useState(0)
  const tabs = useRef([])
  const d = DIVISIONS[active]

  const onKey = (e) => {
    const last = DIVISIONS.length - 1
    const next = { ArrowDown: active === last ? 0 : active + 1, ArrowUp: active === 0 ? last : active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <Section tone="paper" className="finder">
      <div className="finder__grid">
        <div className="finder__side">
          <LineReveal as="h2" lines={['Find what', 'you need.']} className="split-head__title" />
          <Reveal as="p" delay={160} className="finder__intro">
            Choose a division to see what it offers, then ask for a price.
          </Reveal>
          <div className="finder__tabs" role="tablist" aria-label="Divisions" aria-orientation="vertical" onKeyDown={onKey}>
            {DIVISIONS.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => (tabs.current[i] = el)}
                type="button"
                role="tab"
                id={`finder-tab-${x.id}`}
                aria-selected={i === active}
                aria-controls="finder-panel"
                tabIndex={i === active ? 0 : -1}
                className={`finder__tab ${i === active ? 'is-on' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="finder__tab-num" aria-hidden="true"><Icon name={x.icon} size={22} /></span>
                <span className="finder__tab-name">{x.label}</span>
                <span className="finder__tab-count">{x.offers.length} services</span>
              </button>
            ))}
          </div>
        </div>

        <div className="finder__panel" role="tabpanel" id="finder-panel" aria-labelledby={`finder-tab-${d.id}`} key={d.id}>
          <div className="finder__panel-head">
            <div>
              <Lockup code={d.code} size="xs" />
              <h3 className="finder__panel-title">{d.offerTitle}</h3>
            </div>
            <ArrowLink to={divisionPath(d)}>Visit {d.label.toLowerCase()}</ArrowLink>
          </div>
          <ul className="finder__items">
            {d.offers.map((o, i) => (
              <li key={o.name} className="finder__item" style={{ '--i': i }}>
                <OfferCard {...o} division={d.id} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}

/**
 * How we work: four steps along one rule on charcoal. Each step owns a
 * quarter of the line; the red mark shows where it starts.
 */
// oxlint-disable-next-line no-unused-vars -- parked, see Home()
function HowWeWork() {
  return (
    <Section tone="charcoal" className="howwe">
      <header className="split-head">
        <LineReveal as="h2" lines={['One team, from first call', 'to final delivery.']} className="split-head__title" />
        <Reveal delay={160} className="split-head__aside">
          <p className="split-head__sub">One point of contact runs your project across every division it needs.</p>
          <Button to="/contact" variant="primary" icon="arrow">Book a free consultation</Button>
        </Reveal>
      </header>
      <ol className="howwe__steps">
        {PROCESS.map((s, k) => (
          <Reveal as="li" key={s.n} delay={k * 110} className="howwe__step">
            <span className="howwe__n" aria-hidden="true">{s.n}</span>
            <h3 className="howwe__title">
              <span className="visually-hidden">Step {k + 1}: </span>
              {s.title}
            </h3>
            <p className="howwe__text">{s.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

/**
 * Selected work, set like a magazine spread: the lead project large, with
 * its story; the others as a ruled index beside it.
 */
// oxlint-disable-next-line no-unused-vars -- parked, see Home()
function SelectedWork() {
  const [lead, ...rest] = CASE_STUDIES
  const labels = (s) => s.divisions.map((id) => divisionById(id)?.label).filter(Boolean).join(', ')
  return (
    <Section tone="white" className="picks">
      <header className="picks__head">
        <LineReveal as="h2" lines={['Selected work']} className="split-head__title" />
        <ArrowLink to="/gallery">See all our work</ArrowLink>
      </header>

      <div className="picks__grid">
        <Reveal as="article" className="picks__lead">
          <Link to={`/case-studies/${lead.slug}`} className="picks__lead-link">
            <Photo name={lead.image} ratio="16 / 10" sizes="(max-width: 900px) 100vw, 680px" />
            <span className="picks__client">{lead.client}</span>
            <span className="picks__lead-title">{lead.title}</span>
            <span className="picks__summary">{lead.summary}</span>
            <span className="picks__more">
              Read the case study <Icon name="arrow" size={16} />
            </span>
          </Link>
        </Reveal>

        <ol className="picks__index">
          {rest.map((s, k) => (
            <Reveal as="li" key={s.slug} delay={(k + 1) * 100} className="picks__entry">
              <Link to={`/case-studies/${s.slug}`} className="picks__entry-link">
                <span className="picks__thumb">
                  <img src={imageSrc(s.image)} srcSet={imageSrcSet(s.image)} sizes="(max-width: 760px) 40vw, 220px" alt="" width="720" height="540" loading="lazy" decoding="async" />
                </span>
                <span className="picks__entry-body">
                  <span className="picks__client">{s.client}</span>
                  <span className="picks__entry-title">{s.title}</span>
                  <span className="picks__divs">{labels(s)}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  )
}

// oxlint-disable-next-line no-unused-vars -- parked, see Home()
function Numbers() {
  return (
    <Section tone="navy" className="numbers">
      <SectionHead title="Built on decades of delivery" light />
      <div className="stats">
        {STATS.map((s, k) => (
          <Stat key={s.label} {...s} delay={k * 120} />
        ))}
      </div>
      <div className="numbers__quote">
        <Quote text={TESTIMONIAL.quote} name={TESTIMONIAL.name} org={TESTIMONIAL.org} light />
      </div>
    </Section>
  )
}

/**
 * Our story: one archive photograph beside the account, and the company's
 * path laid along a single line from the first press to today.
 */
// oxlint-disable-next-line no-unused-vars -- parked, see Home()
function Story() {
  const marks = [TIMELINE[0], TIMELINE[1], TIMELINE[2], TIMELINE[TIMELINE.length - 1]]
  return (
    <Section tone="paper" className="story2">
      <div className="story2__grid">
        <Reveal className="story2__media">
          <Photo name="press-bw" ratio="4 / 5" alt="A printer at work on the press floor" sizes="(max-width: 900px) 92vw, 480px" />
          <span className="story2__caption">The press floor, Islamabad</span>
        </Reveal>
        <div className="story2__copy">
          <LineReveal as="h2" lines={['A legacy,', 'set in ink.']} className="split-head__title" />
          <Reveal as="p" delay={160} className="story2__lead">
            Profile began in 1988 with a single press in Islamabad and a simple rule: check everything twice, and deliver when we said we
            would. Clients kept asking for more, and the work grew into five divisions under one name.
          </Reveal>
          <ol className="story2__line">
            {marks.map((m, k) => (
              <Reveal as="li" key={m.title} delay={220 + k * 90} className="story2__mark">
                <span className="story2__year">{m.year || `Chapter ${k + 1}`}</span>
                <span className="story2__what">{m.title}</span>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={300}>
            <Button to="/about" variant="outline" icon="arrow">Read our full story</Button>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description="Profile, established 1988 in Islamabad: a parent company with five divisions for printing, facility management, architecture and interiors, corporate merchandise and events."
      />
      <Hero />
      <Clientele />
      <QuickEnquiry />
      {/*
        Parked to keep the home page to two screens. Each section below is
        still built and styled; put a line back to bring it back.
        <Businesses />
        <Explore />
        <HowWeWork />
        <SelectedWork />
        <Numbers />
        <Story />
        <LeadForm tone="white" />  (the full form; it needs its import back)
      */}
    </>
  )
}
