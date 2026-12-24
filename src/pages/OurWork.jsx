import { useRef, useState } from 'react'
import { Link } from 'react-router'
import Icon from '../components/ui/Icon'
import { ArrowLink, Breadcrumb, LineReveal, Reveal, Section, Seo } from '../components/ui/UI'
import QuoteSection from '../components/forms/QuoteSection'
import { CASE_STUDIES, GALLERY } from '../data/catalogue'
import { DIVISIONS, divisionById } from '../data/divisions'
import { imageSrc, imageSrcSet } from '../lib/images'

// Divisions in the site's own order, each with its project count and first photograph; divisions without work are left out.
const INDEX = DIVISIONS.map((d) => {
  const items = GALLERY.filter((g) => g.division === d.id)
  return { division: d, count: items.length, cover: items[0]?.image }
}).filter((x) => x.count)

const pad = (n) => String(n).padStart(2, '0')

function Img({ name, sizes, eager = false }) {
  return (
    <img
      src={imageSrc(name)}
      srcSet={imageSrcSet(name)}
      sizes={sizes}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

/* Case studies: one large photograph with a navy caption, and the list beside
   it. Pointing at, focusing or choosing a title brings its project forward. */
function Featured() {
  const [active, setActive] = useState(0)
  const c = CASE_STUDIES[active]

  return (
    <div className="wk-feature">
      <div className="wk-feature__stage" id="wk-feature-stage">
        {CASE_STUDIES.map((cs, i) => (
          <span key={cs.slug} className={`wk-feature__photo ${i === active ? 'is-on' : ''}`} aria-hidden="true">
            <Img name={cs.image} sizes="(max-width: 900px) 100vw, 60vw" />
          </span>
        ))}
        <div className="wk-feature__card" key={c.slug} aria-live="polite">
          <p className="wk-feature__client">
            <span>{c.client}</span>
            <span className="wk-feature__divs">{c.divisions.map((id) => divisionById(id)?.label).filter(Boolean).join(', ')}</span>
          </p>
          <h3 className="wk-feature__title">{c.title}</h3>
          <p className="wk-feature__sum">{c.summary}</p>
          <ArrowLink to={`/case-studies/${c.slug}`} className="wk-feature__go">
            Read the case study
          </ArrowLink>
        </div>
      </div>

      <ol className="wk-feature__list">
        {CASE_STUDIES.map((cs, i) => (
          <li key={cs.slug}>
            <button
              type="button"
              className={`wk-feature__item ${i === active ? 'is-on' : ''}`}
              aria-pressed={i === active}
              aria-controls="wk-feature-stage"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="wk-feature__n">{pad(i + 1)}</span>
              <span className="wk-feature__item-text">
                <span className="wk-feature__item-title">{cs.title}</span>
                <span className="wk-feature__item-client">{cs.client}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

function WorkCard({ item, index, eager }) {
  const to = item.caseStudy ? `/case-studies/${item.caseStudy}` : null
  const division = divisionById(item.division)
  const body = (
    <>
      <span className="wk-card__media">
        <Img name={item.image} sizes="(max-width: 760px) 50vw, (max-width: 1100px) 45vw, 380px" eager={eager} />
        <span className="wk-card__veil" aria-hidden="true">
          <span className="wk-card__veil-div">{division?.label}</span>
          {to && (
            <span className="wk-card__veil-go">
              Read the case study <Icon name="arrow" size={14} />
            </span>
          )}
        </span>
        {to && <span className="wk-card__tag">Case study</span>}
      </span>
      <span className="wk-card__text">
        <span className="wk-card__title">{item.title}</span>
        <span className="wk-card__client">{item.client}</span>
      </span>
    </>
  )
  return (
    <li className="wk-card" style={{ '--i': index }}>
      {to ? (
        <Link to={to} className="wk-card__inner is-link">
          {body}
        </Link>
      ) : (
        <div className="wk-card__inner">{body}</div>
      )}
    </li>
  )
}

export default function OurWork() {
  const [filter, setFilter] = useState('all')
  const archive = useRef(null)
  const shown = filter === 'all' ? GALLERY : GALLERY.filter((g) => g.division === filter)

  // From the opening's index: choose the division, then bring the archive into view.
  const jumpTo = (id) => {
    setFilter(id)
    const el = archive.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // The heading's scroll margin keeps it clear of the fixed header.
    const top = el.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0)
    window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <Seo
        title="Our work since 1988"
        path="/our-work"
        description="Printing, interiors, corporate facility management, merchandise and events work for organisations in Islamabad and Rawalpindi, since 1988."
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Our work' }]} />

      {/* The opening, on paper: the title, then one photograph per division, each opening its work below. */}
      <section className="wk-hero">
        <div className="container">
          <div className="wk-hero__head">
            <LineReveal as="h1" className="wk-hero__title" lines={['Our work,', 'division by division.']} />
            <Reveal as="p" delay={160} className="wk-hero__sub">
              {GALLERY.length} projects, from annual reports to head-office fit-outs. Choose a division to see its work.
            </Reveal>
          </div>

          <nav aria-label="Jump to a division's work">
            <ol className="wk-hero__cols">
              {INDEX.map(({ division: d, count, cover }, i) => (
                <li key={d.id} className="wk-hero__col" style={{ '--i': i }}>
                  <button type="button" className="wk-hero__room" onClick={() => jumpTo(d.id)}>
                    <span className="wk-hero__media">
                      <Img name={cover} sizes="(max-width: 900px) 60vw, 240px" eager />
                    </span>
                    <span className="wk-hero__label">
                      <span className="wk-hero__room-n">{pad(i + 1)}</span>
                      <span className="wk-hero__room-name">{d.label}</span>
                      <span className="wk-hero__room-count">
                        {count} {count === 1 ? 'project' : 'projects'}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <Section tone="white" className="wk-cases" aria-label="Case studies">
        <header className="wk-cases__head">
          <LineReveal as="h2" className="wk-cases__title" lines={['Told in full']} />
          <Reveal as="p" delay={120} className="wk-cases__sub">
            {CASE_STUDIES.length} projects with the whole story: what was asked, what we did and how it went.
          </Reveal>
        </header>
        <Featured />
      </Section>

      <Section tone="paper" className="wk" aria-labelledby="wk-archive-title">
        <header ref={archive} className="wk__head">
          <h2 id="wk-archive-title" className="wk__title">
            Every project
          </h2>
          <p className="wk__count" aria-live="polite">
            Showing {shown.length} of {GALLERY.length}
          </p>
        </header>

        <div className="wk__bar">
          <div className="tabs wk__tabs" role="group" aria-label="Filter by division">
            <button type="button" className={`tabs__btn ${filter === 'all' ? 'is-on' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
              All work <span className="tabs__n">{GALLERY.length}</span>
            </button>
            {INDEX.map(({ division: d, count }) => (
              <button
                type="button"
                key={d.id}
                className={`tabs__btn ${filter === d.id ? 'is-on' : ''}`}
                aria-pressed={filter === d.id}
                onClick={() => setFilter(d.id)}
              >
                {d.label} <span className="tabs__n">{count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Keyed by the filter, so a new choice deals its cards in one by one. */}
        <ul className="wk-grid" key={filter}>
          {shown.map((g, i) => (
            <WorkCard key={g.id} item={g} index={i} eager={i < 3} />
          ))}
        </ul>
      </Section>

      {/* The same quote request as the Contact page. */}
      <QuoteSection />
    </>
  )
}
