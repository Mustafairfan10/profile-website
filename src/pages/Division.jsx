import { useParams } from 'react-router'
import { ArrowLink, Button, JsonLd, Photo, Reveal, Section, SectionHead, Seo } from '../components/ui/UI'
import { CtaPanel, DivisionIndex, OfferCard } from '../components/sections/Blocks'
import { CareHero, PressHero, ShelfHero, StageHero, StudioHero, StudioIndex } from '../components/sections/DivisionHeroes'
import LeadForm from '../components/forms/LeadForm'
import { divisionBySlug, divisionPath } from '../data/divisions'
import { CASE_STUDIES, PRODUCTS, categoryBySlug } from '../data/catalogue'
import ProductTile from '../components/sections/ProductTile'
import { SITE } from '../data/site'
import { waLink } from '../lib/contact'
import NotFound from './NotFound'

/**
 * Each division's register: its hero, how its services are laid out, the
 * ground of the services and story sections, and whether its sheets tear
 * (print and merchandise, made of paper) or meet on a clean line.
 */
const VIBES = {
  print: { Hero: PressHero, offersTone: 'paper', caseTone: 'navy', torn: true },
  facilities: { Hero: CareHero, offersTone: 'white', caseTone: 'navy', torn: false },
  spaces: { Hero: StudioHero, index: true, caseTone: 'charcoal', torn: false },
  merch: { Hero: ShelfHero, offersTone: 'white', caseTone: 'navy', torn: true },
  events: { Hero: StageHero, offersTone: 'charcoal', caseTone: 'navy', torn: false },
}

export default function Division() {
  const { slug } = useParams()
  const d = divisionBySlug(slug)
  if (!d) return <NotFound />

  // The catalogue items this division sells, if it sells products at all.
  const products = PRODUCTS.filter((p) => categoryBySlug(p.category).division === d.id)
  const study = CASE_STUDIES.find((c) => c.divisions.includes(d.id)) || CASE_STUDIES[0]

  const vibe = VIBES[d.id] || VIBES.print
  const { Hero } = vibe

  return (
    <div className={`vibe vibe--${d.id} ${vibe.torn ? '' : 'vibe--clean'}`}>
      <Seo title={d.seoTitle} path={divisionPath(d)} description={`${d.heroTitle} ${d.heroText}`} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: d.name,
          serviceType: d.name,
          areaServed: SITE.areasServed,
          provider: { '@type': 'LocalBusiness', name: SITE.name, foundingDate: String(SITE.founded) },
        }}
      />

      <Hero d={d} crumbs={[{ label: 'Home', to: '/' }, { label: 'Divisions', to: '/#divisions' }, { label: d.name }]}>
        <Button href="#enquire" variant="primary" icon="arrow">{d.quoteLabel}</Button>
        <Button to="/gallery" variant="outline">{d.workLabel}</Button>
      </Hero>

      {vibe.index ? (
        <StudioIndex d={d} />
      ) : (
        <Section tone={vibe.offersTone} className="offers">
          <SectionHead title={d.offerTitle} light={vibe.offersTone === 'charcoal'} />
          <div className="offers__grid">
            {d.offers.map((o, i) => (
              <OfferCard key={o.name} {...o} division={d.id} delay={(i % 3) * 110} />
            ))}
          </div>
        </Section>
      )}

      <Section tone={vibe.offersTone || 'white'} className="consult">
        <CtaPanel title="Not sure what you need?" text={d.consultText} tone={vibe.offersTone === 'charcoal' ? 'dark' : 'light'}>
          <Button href="#enquire" variant="primary">Book a free consultation</Button>
          <Button href={waLink(d.whatsapp)} variant="outline" iconLeft="whatsapp" track="whatsapp" division={d.id}>
            WhatsApp
          </Button>
        </CtaPanel>
      </Section>

      {products.length > 0 && (
        <Section tone="white" className="division-shop">
          <header className="shop-row__head">
            <h2 className="shop-row__title">Order from {d.label.toLowerCase()}</h2>
            <ArrowLink to={`/products?d=${d.id}`}>See all {products.length} products</ArrowLink>
          </header>
          <ul className="products">
            {products.slice(0, 8).map((p, i) => (
              <ProductTile key={p.id} product={p} index={i} sizes="(max-width: 900px) 50vw, 280px" />
            ))}
          </ul>
        </Section>
      )}

      <Section tone={vibe.caseTone} className="division-case">
        <div className="division-case__grid">
          <Reveal className="division-case__media">
            <Photo name={study.image} ratio="4 / 5" frame="mat" sizes="(max-width: 900px) 100vw, 44vw" />
          </Reveal>
          <div className="division-case__copy">
            <h2 className="h2">{study.client}: {study.title}</h2>
            <Reveal as="p" className="lede">{study.summary}</Reveal>
            <dl className="mini-story">
              {study.story.map((s, i) => (
                <Reveal key={s.label} delay={i * 100} className="mini-story__item">
                  <dt>
                    <span>{['I', 'II', 'III'][i]}</span> {s.label}
                  </dt>
                  <dd>{s.text}</dd>
                </Reveal>
              ))}
            </dl>
            <ArrowLink to={`/case-studies/${study.slug}`}>Read the full story</ArrowLink>
          </div>
        </div>
      </Section>

      <LeadForm
        preselect={[d.id]}
        title="Tell us what you need"
        intro={d.formIntro}
        upload
        whatsappText={d.whatsapp}
        division={d.id}
      />

      <Section tone="white" className="divisions divisions--more">
        <SectionHead title="Our other divisions" sub="One parent company, one point of contact. Bring in any of our teams when you need them." />
        <DivisionIndex exclude={d.id} />
      </Section>
    </div>
  )
}

