import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { Lockup } from '../components/brand/Brand'
import Icon from '../components/ui/Icon'
import { Button, Photo, Section, Seo } from '../components/ui/UI'
import { PageHero } from '../components/sections/Blocks'
import LeadForm from '../components/forms/LeadForm'
import { GALLERY } from '../data/catalogue'
import { DIVISIONS, divisionById, divisionPath } from '../data/divisions'

const PAGE = 9

/* Which cards span two columns in the three-column grid. Every sixth card is
   wide, then the set is adjusted so the cells fill whole rows (the grid packs
   densely, so the only possible gap is at the end). */
function wideCards(n) {
  const wide = Array.from({ length: n }, (_, i) => i % 6 === 0 && n > 1)
  const total = () => n + wide.filter(Boolean).length
  if (total() % 3 === 2) {
    const j = wide.lastIndexOf(false)
    if (j > -1) wide[j] = true
  } else if (total() % 3 === 1) {
    const j = wide.lastIndexOf(true)
    if (j > -1) wide[j] = false
    else for (let k = n - 1; k >= 0 && total() % 3 !== 0; k--) wide[k] = true
  }
  return wide
}

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [count, setCount] = useState(PAGE)

  const items = useMemo(() => (filter === 'all' ? GALLERY : GALLERY.filter((g) => g.division === filter)), [filter])
  const shown = items.slice(0, count)
  const wide = wideCards(shown.length)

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
        <div className="filter" role="group" aria-label="Filter by division">
          <button type="button" className={`filter__btn ${filter === 'all' ? 'is-on' : ''}`} aria-pressed={filter === 'all'} onClick={() => choose('all')}>
            All work <span>{GALLERY.length}</span>
          </button>
          {DIVISIONS.map((d) => {
            const n = GALLERY.filter((g) => g.division === d.id).length
            return (
              <button type="button" key={d.id} className={`filter__btn ${filter === d.id ? 'is-on' : ''}`} aria-pressed={filter === d.id} onClick={() => choose(d.id)}>
                {d.code.charAt(0) + d.code.slice(1).toLowerCase()} <span>{n}</span>
              </button>
            )
          })}
        </div>

        <p className="visually-hidden" aria-live="polite">
          Showing {shown.length} of {items.length} projects
        </p>

        <ul className="works" key={filter}>
          {shown.map((g, i) => {
            const d = divisionById(g.division)
            const to = g.caseStudy ? `/case-studies/${g.caseStudy}` : divisionPath(d)
            const isWide = wide[i]
            return (
              <li key={g.id} className={`work ${isWide ? 'work--wide' : ''}`} style={{ '--i': i % PAGE }}>
                <Link to={to} className="work__link">
                  <Photo name={g.image} ratio={isWide ? '16 / 9' : '4 / 3'} sizes={isWide ? '(max-width: 760px) 100vw, 66vw' : '(max-width: 760px) 100vw, 33vw'} />
                  {g.caseStudy && <span className="work__tag">Case study</span>}
                  <span className="work__body">
                    <Lockup code={d.code} size="xs" />
                    <span className="work__title">{g.title}</span>
                    <span className="work__client">{g.client}</span>
                    <span className="arrow-link">
                      <span>{g.caseStudy ? 'Read the story' : 'View division'}</span>
                      <Icon name="arrow" size={14} />
                    </span>
                  </span>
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
