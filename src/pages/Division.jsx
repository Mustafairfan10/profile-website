import { useParams } from 'react-router'
import { ArrowLink, Button, JsonLd, Photo, Reveal, Section, SectionHead, Seo } from '../components/ui/UI'
import { CtaPanel, DivisionIndex, OfferCard, ProgrammeCard } from '../components/sections/Blocks'
import { CareHero, PressHero, ShelfHero, StageHero, StudioHero, StudioIndex } from '../components/sections/DivisionHeroes'
import LeadForm from '../components/forms/LeadForm'
import ConsultDialog from '../components/forms/ConsultDialog'
import { divisionBySlug, divisionPath } from '../data/divisions'
import { CASE_STUDIES, PRODUCTS, categoryBySlug } from '../data/catalogue'
import ProductTile from '../components/sections/ProductTile'
import PressIntro from '../components/sections/PressIntro'
import { MerchIntro } from '../components/sections/LogoIntro'
import StudioIntro from '../components/sections/StudioIntro'
import CategoryTiles from '../components/sections/CategoryTiles'
import MerchDoodles, { DoodleDefs } from '../components/sections/MerchDoodles'
import { SITE } from '../data/site'
import { waLink } from '../lib/contact'
import NotFound from './NotFound'

/**
 * Each division's register: its hero, how its services are laid out, the
 * ground of the services and story sections, whether its sheets tear
 * (print and merchandise, made of paper) or meet on a clean line, and an
 * optional Intro that opens the page (print: the press, merch: the stamp,
 * architecture: the studio, in three versions to choose from; StudioIntro.jsx).
 * Print and merch also lay out their services as category tiles into the
 * catalogue (tiles), show a short shop rail of hand-picked products
 * (shopPicks) instead of the first eight, take enquiries in a dialog rather
 * than a form section (enquiry: 'dialog'), leave out "Our other divisions"
 * for now (others: false), and show their case study as a short proof band
 * (caseBand: true). Architecture follows them in that, and leaves out the
 * "Not sure what you need?" band too (consultBand: false): its services
 * board ends on its own call to action. Facilities takes print and merch's
 * shape too, with its services as the tiles (services: true; they open a
 * quote request, as it sells no catalogue products). Merch also has static pencil sketches of mugs, cups and
 * the like in its margins, section by section (doodles; MerchDoodles.jsx).
 */
const VIBES = {
  print: {
    Hero: PressHero,
    Intro: PressIntro,
    tiles: true,
    shopPicks: ['std-cards', 'brochure', 'profile-book', 'paper-bags'],
    enquiry: 'dialog',
    others: false, // "Our other divisions" hidden on this page for now: set true to bring it back
    caseBand: true,
    offersTone: 'paper',
    caseTone: 'navy',
    torn: true,
  },
  // Facilities follows print and merch: its services as drawn tiles (with
  // services: they open a quote request, as it has no catalogue), enquiries
  // in the dialog, its own case study as the short band, no other divisions.
  facilities: {
    Hero: CareHero,
    tiles: true,
    services: true,
    enquiry: 'dialog',
    others: false,
    caseBand: true,
    offersTone: 'paper',
    caseTone: 'navy',
    torn: false,
  },
  // index: one line per studio model, each model shown beside its line (StudioIndex).
  spaces: {
    Hero: StudioHero,
    Intro: StudioIntro,
    index: true,
    enquiry: 'dialog',
    others: false, // as on print and merch
    caseBand: true,
    consultBand: false,
    caseTone: 'navy', // the case band is styled for navy, as on print and merch
    torn: false,
  },
  merch: {
    Hero: ShelfHero,
    Intro: MerchIntro,
    tiles: true,
    shopPicks: ['gift-box', 'diary', 'pen-set', 'polo'],
    enquiry: 'dialog',
    others: false, // as on print: set true to bring "Our other divisions" back
    caseBand: true,
    // Sketches round the sections (the hero draws its own). side and x: how
    // far in from that side; top/bottom: from the section's edge; show: from
    // which screen ('md' 1000px, 'lg' 1240px; out in the page margin, 'xl'
    // 1440px). Sections with a torn top start their sketches below the tear. Placed in the gaps: above and beside headings, between the
    // shop title and "See all", and under the cards. See MerchDoodles.jsx.
    doodles: {
      offers: [
        { piece: 'badge', side: 'left', x: '13%', top: '0px', tilt: 6, size: 54 },
        { piece: 'shirt', side: 'left', x: '6%', top: '58px', tilt: -5, size: 104, show: 'lg' },
        { piece: 'hoodie', side: 'left', x: '24%', top: '0px', tilt: 4, size: 52 },
        { piece: 'bottle', side: 'right', x: '18%', top: '0px', tilt: 7, size: 46 },
        { piece: 'cap', side: 'right', x: '4.5%', top: '104px', tilt: 5, size: 110, show: 'lg' },
        { piece: 'penset', side: 'left', x: '5%', bottom: '18px', tilt: -3, size: 118 },
        { piece: 'diary', side: 'right', x: '5%', bottom: '14px', tilt: 4, size: 52 },
        { piece: 'tumbler', side: 'right', x: '12%', bottom: '16px', tilt: -6, size: 36, show: 'lg' },
        { piece: 'mug', side: 'left', top: '42%', tilt: -4 },
        { piece: 'gift', side: 'right', top: '46%', tilt: 4 },
      ],
      shop: [
        { piece: 'tote', side: 'left', x: '50%', top: '18px', tilt: -4, size: 66 },
        { piece: 'hoodie', side: 'right', x: '6%', top: '12px', tilt: 5, size: 64 },
        { piece: 'kit', side: 'left', x: '57%', top: '38px', tilt: -2, size: 116, show: 'lg' },
        { piece: 'mug', side: 'left', x: '67%', top: '78px', tilt: 5, size: 72 },
        { piece: 'penset', side: 'left', x: '5%', bottom: '28px', tilt: 3, size: 104 },
        { piece: 'diary', side: 'right', x: '14%', bottom: '28px', tilt: -5, size: 46, show: 'lg' },
        { piece: 'bottle', side: 'right', x: '6%', bottom: '30px', tilt: 6, size: 34 },
        { piece: 'cup', side: 'right', top: '28%', tilt: 6 },
        { piece: 'notebook', side: 'left', top: '50%', tilt: -4 },
      ],
      case: [{ piece: 'tumbler', side: 'right', x: '8%', top: '42%', tilt: -5, size: 84, show: 'lg' }],
    },
    offersTone: 'paper',
    caseTone: 'navy',
    torn: true,
  },
  // Events keeps its own stage hero, but takes the others' palette and shape
  // below it: paper ground, its services as programme cards (programme:
  // ProgrammeCard, compact and numbered like a running order) with "Not sure
  // what you need?" under them, enquiries in the dialog (no "Tell us what you
  // need" section), no other divisions, and its case study as the short band.
  // DRAFT: the band shows the first case study tagged 'events' (UNDP's
  // report launch) until the client names the events case study to feature.
  events: {
    Hero: StageHero,
    programme: true,
    enquiry: 'dialog',
    others: false,
    caseBand: true,
    consultBand: false,
    offersTone: 'paper',
    caseTone: 'navy',
    torn: false,
  },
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
  // Only a division's own entry brings these, never the fallback above.
  const { Intro, tiles, services, programme, shopPicks, enquiry, others = true, caseBand, consultBand = true, doodles } = VIBES[d.id] || {}
  // "Not sure what you need?": a band of its own, or (with tiles) the row under
  // the tiles, so it never sits alone between two sections.
  const consult = (
    <CtaPanel title="Not sure what you need?" text={d.consultText} tone={vibe.offersTone === 'charcoal' ? 'dark' : 'light'}>
      <Button href="#enquire" variant="primary">Book a free consultation</Button>
      <Button href={waLink(d.whatsapp)} variant="outline" iconLeft="whatsapp" track="whatsapp" division={d.id}>
        WhatsApp
      </Button>
    </CtaPanel>
  )
  const shopRail = shopPicks
    ? shopPicks.map((id) => products.find((p) => p.id === id)).filter(Boolean)
    : products.slice(0, 8)

  return (
    <div className={`vibe vibe--${d.id} ${vibe.torn ? '' : 'vibe--clean'}`}>
      {Intro && <Intro />}
      {doodles && <DoodleDefs />}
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
        <Button to="/our-work" variant="outline">{d.workLabel}</Button>
      </Hero>

      {vibe.index ? (
        <StudioIndex d={d} />
      ) : programme ? (
        <Section tone={vibe.offersTone} className="offers offers--programme">
          <SectionHead title={d.offerTitle} />
          <ol className="programme">
            {d.offers.map((o, i) => (
              <ProgrammeCard key={o.name} no={i + 1} {...o} division={d.id} delay={(i % 3) * 90} />
            ))}
          </ol>
          <div className="ptiles__help">{consult}</div>
        </Section>
      ) : tiles ? (
        <Section tone={vibe.offersTone} className="offers offers--tiles">
          <MerchDoodles items={doodles?.offers} />
          <SectionHead title={d.offerTitle} />
          <CategoryTiles division={d.id} services={services ? d.offers : undefined}>
            <div className="ptiles__help">{consult}</div>
          </CategoryTiles>
        </Section>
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

      {!tiles && consultBand && (
        <Section tone={vibe.offersTone || 'white'} className="consult">
          {consult}
        </Section>
      )}

      {products.length > 0 && (
        <Section tone="white" className="division-shop">
          <MerchDoodles items={doodles?.shop} />
          <header className="shop-row__head">
            <h2 className="shop-row__title">Order from {d.label.toLowerCase()}</h2>
            <ArrowLink to={`/products?d=${d.id}`}>See all {products.length} products</ArrowLink>
          </header>
          <ul className="products">
            {shopRail.map((p, i) => (
              <ProductTile key={p.id} product={p} index={i} sizes="(max-width: 900px) 50vw, 280px" />
            ))}
          </ul>
        </Section>
      )}

      {caseBand ? (
        // The short version: a headline, one line, then the full story.
        <Section tone={vibe.caseTone} className="division-case division-case--band">
          <MerchDoodles items={doodles?.case} dark />
          <div className="caseband">
            <Reveal className="caseband__media">
              <Photo name={study.image} frame="mat" sizes="(max-width: 900px) 100vw, 40vw" />
            </Reveal>
            <div className="caseband__copy">
              <h2 className="caseband__title">{study.headline || `${study.client}: ${study.title}`}</h2>
              <Reveal as="p" delay={120} className="caseband__text">{study.summary}</Reveal>
              <Reveal delay={200} className="caseband__actions">
                <ArrowLink to={`/case-studies/${study.slug}`}>Read the full story</ArrowLink>
              </Reveal>
            </div>
          </div>
        </Section>
      ) : (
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
      )}

      {/* The enquiry form: a section of its own, or (print, merch) a dialog that
          every #enquire link opens. */}
      {enquiry === 'dialog' ? (
        <ConsultDialog d={d} />
      ) : (
        <LeadForm
          preselect={[d.id]}
          title="Tell us what you need"
          intro={d.formIntro}
          upload
          whatsappText={d.whatsapp}
          division={d.id}
        />
      )}

      {others && (
        <Section tone="white" className="divisions divisions--more">
          <SectionHead title="Our other divisions" sub="One parent company, one point of contact. Bring in any of our teams when you need them." />
          <DivisionIndex exclude={d.id} />
        </Section>
      )}
    </div>
  )
}

