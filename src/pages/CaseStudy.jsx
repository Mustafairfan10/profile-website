import { useParams } from 'react-router'
import { Breadcrumb, FilmBlock, LineReveal, Photo, Quote, Reveal, Section, SectionHead, Seo } from '../components/ui/UI'
import LeadForm from '../components/forms/LeadForm'
import { CaseCard } from '../components/sections/Blocks'
import { CASE_STUDIES, caseStudyBySlug } from '../data/catalogue'
import { divisionById } from '../data/divisions'
import NotFound from './NotFound'

const ROMAN = ['I', 'II', 'III']

export default function CaseStudy() {
  const { slug } = useParams()
  const study = caseStudyBySlug(slug)
  if (!study) return <NotFound />

  const divNames = study.divisions.map(divisionById).map((d) => d.code.charAt(0) + d.code.slice(1).toLowerCase())
  const others = CASE_STUDIES.filter((c) => c.slug !== slug).slice(0, 2)

  return (
    <>
      <Seo title={`${study.client}: ${study.title}`} path={`/case-studies/${slug}`} description={study.summary} />

      <section className="case-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'How we do', to: '/our-work' }, { label: study.client }]} />
          <div className="case-hero__head">
            <div>
              <LineReveal as="h1" lines={[`${study.client}: ${study.title}`]} className="page-hero__title" />
              <Reveal as="p" delay={180} className="page-hero__sub">{study.summary}</Reveal>
            </div>
            <Reveal as="dl" delay={240} className="case-meta">
              <div><dt>Client</dt><dd>{study.client}</dd></div>
              <div><dt>Divisions</dt><dd>{divNames.join(', ')}</dd></div>
              <div><dt>Year</dt><dd>{study.year}</dd></div>
            </Reveal>
          </div>
          <Reveal delay={300}>
            <FilmBlock url={study.filmUrl} poster={study.image} caption="The story in 60 to 90 seconds: client, challenge, work, result" ratio="21 / 9" />
          </Reveal>
        </div>
      </section>

      <Section numeral="I" tone="paper" className="case-story">
        <div className="case-story__grid">
          {study.story.map((s, i) => (
            <Reveal key={s.label} delay={i * 130} className="story-block">
              <p className="story-block__label">
                <span>{ROMAN[i]}</span> {s.label}
              </p>
              <h2 className="story-block__title">{s.title}</h2>
              <p className={`story-block__text ${i === 0 ? 'dropcap' : ''}`}>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section numeral="II" tone="navy" className="case-numbers">
        <SectionHead title="Results" light />
        <div className="stats stats--3">
          {study.stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 120} className="stat">
              <span className="stat__value">{s.value}</span>
              <span className="stat__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section numeral="III" tone="white" className="case-gallery">
        <SectionHead title="Behind the work" />
        <div className="mosaic">
          {study.gallery.map((g, i) => (
            <Reveal key={g.image} delay={(i % 3) * 100} className={`mosaic__item ${i % 3 === 0 ? 'mosaic__item--tall' : ''}`}>
              <Photo name={g.image} caption={g.caption} ratio={i % 3 === 0 ? '4 / 5' : '3 / 2'} sizes="(max-width: 760px) 100vw, 40vw" />
            </Reveal>
          ))}
        </div>
        <div className="case-quote">
          <Quote text={study.quote.text} name={study.quote.name} org={study.quote.org} />
        </div>
      </Section>

      <LeadForm
        numeral="IV"
        preselect={study.divisions}
        title="Planning something similar?"
        intro="Tell us about your project and we will share how we would approach it."
      />

      {others.length > 0 && (
        <Section tone="white" className="more-cases">
          <SectionHead title="Other case studies" />
          <div className="cases__grid cases__grid--two">
            {others.map((s, i) => (
              <CaseCard key={s.slug} study={s} delay={i * 120} />
            ))}
          </div>
        </Section>
      )}
    </>
  )
}
