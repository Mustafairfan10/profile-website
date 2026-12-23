import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import Icon from '../components/ui/Icon'
import { Button, Section, Seo } from '../components/ui/UI'
import { PageHero } from '../components/sections/Blocks'
import LeadForm from '../components/forms/LeadForm'
import { GALLERY } from '../data/catalogue'
import { DIVISIONS, divisionById, divisionPath } from '../data/divisions'
import { imageSrc, imageSrcSet } from '../lib/images'

const PAGE = 9

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [count, setCount] = useState(PAGE)

  const items = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.division === filter)), [filter])
  const shown = items.slice(0, count)

  const choose = (id) => {
    setFilter(id)
    setCount(PAGE)
  }

  return (
    <>
      <Seo
        title="Our work since 1988"
        path="/gallery"
        description="Printing, interiors, facility management, merchandise and events work for organisations in Islamabad and Rawalpindi, since 1988."
      />
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Our work' }]}
        lines={['Our work, in one place.']}
        sub="Browse projects by division. Projects marked “Case study” open the full story."
        className="page-hero--compact"
      />

      <Section tone="white" className="gallery">
        <div className="tabs" role="group" aria-label="Filter by division">
          <button type="button" className={`tabs__btn ${filter === 'all' ? 'is-on' : ''}`} aria-pressed={filter === 'all'} onClick={() => choose('all')}>
            All work <span className="tabs__n">{GALLERY.length}</span>
          </button>
          {DIVISIONS.map((d) => {
            const n = GALLERY.filter((g) => g.division === d.id).length
            return (
              <button type="button" key={d.id} className={`tabs__btn ${filter === d.id ? 'is-on' : ''}`} aria-pressed={filter === d.id} onClick={() => choose(d.id)}>
                {d.label} <span className="tabs__n">{n}</span>
              </button>
            )
          })}
        </div>

        <p className="visually-hidden" aria-live="polite">
          Showing {shown.length} of {items.length} projects
        </p>

        {/* Three columns, the middle one set lower; each card rises into place as it scrolls in. */}
        <ul className="wall" key={filter}>
          {shown.map((g, i) => {
            const d = divisionById(g.division)
            const to = g.caseStudy ? `/case-studies/${g.caseStudy}` : divisionPath(d)
            return (
              <li key={g.id} className="wcard" style={{ '--i': i % PAGE }}>
                <Link to={to} className="wcard__link">
                  <span className="wcard__media">
                    <img
                      src={imageSrc(g.image)}
                      srcSet={imageSrcSet(g.image)}
                      sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      alt=""
                      loading={i < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                    <span className="wcard__go" aria-hidden="true">
                      <Icon name="arrow" size={18} />
                    </span>
                  </span>
                  <span className="wcard__meta">
                    <span className="wcard__div">{d.label}</span>
                    {g.caseStudy && <span>Case study</span>}
                  </span>
                  <span className="wcard__title">{g.title}</span>
                  <span className="wcard__client">{g.client}</span>
                </Link>
              </li>
            )
          })}
        </ul>

        {count < items.length && (
          <div className="center-actions">
            <Button variant="outline" onClick={() => setCount((c) => c + PAGE)}>Load more work</Button>
          </div>
        )}
      </Section>

      <LeadForm numeral="I" title="Like what you see?" intro="Tell us about your project and we will show you similar work we have done." />
    </>
  )
}
