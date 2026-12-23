import { Flourish, InkMark, Seal } from '../components/brand/Brand'
import { Breadcrumb, Button, LineReveal, Photo, Reveal, Section, SectionHead, Seo } from '../components/ui/UI'
import { CtaPanel } from '../components/sections/Blocks'
import { ABOUT_FACTS, FOUNDER_LETTER, MISSION, SITE, TIMELINE, VALUES, VISION } from '../data/site'

const ROMAN = ['I', 'II', 'III', 'IV', 'V']
const YEARS = new Date().getFullYear() - SITE.founded

export default function About() {
  return (
    <>
      <Seo
        title="About Profile, our story since 1988"
        path="/about"
        description="Profile is a family business founded in Islamabad in 1988. Our mission, vision, values and story: from one press to a parent company with five divisions."
      />

      {/* The frontispiece: set like the opening page of a bound history. */}
      <section className="ab-hero">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="ab-hero__head">
            <Seal tone="navy" size={84} className="ab-hero__seal" />
            <LineReveal
              as="h1"
              className="ab-hero__title"
              label="A family business, since 1988."
              lines={[
                'A family business,',
                <>
                  since <InkMark>1988</InkMark>.
                </>,
              ]}
            />
            <span className="ab-rule" aria-hidden="true" />
            <Reveal as="p" delay={140} className="ab-hero__sub">
              From a single press in Islamabad to a parent company with five divisions, built one client and one checked job at a time.
            </Reveal>
            <Reveal as="dl" delay={200} className="ab-facts">
              {ABOUT_FACTS.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal delay={120} as="figure" className="ab-plate">
            <Photo name="press-vintage" ratio="21 / 8" alt="A craftsman at an old printing press" priority sizes="(max-width: 1320px) 100vw, 1240px" className="photo--sepia" />
            <figcaption>Where it began: one press, and a rule to check everything twice.</figcaption>
          </Reveal>
        </div>
      </section>

      {/* I. Mission and vision, as the two columns of a page */}
      <Section tone="white" className="ab-purpose">
        <div className="ab-purpose__grid">
          {[
            ['I', 'Our mission', MISSION],
            ['II', 'Our vision', VISION],
          ].map(([n, label, m], i) => (
            <Reveal key={label} delay={i * 140} className="ab-purpose__col">
              <p className="ab-purpose__label">
                <span>{n}</span>
                {label}
              </p>
              <p className="ab-purpose__statement">{m.statement}</p>
              <p className="ab-purpose__detail">{m.detail}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* II. Story */}
      <Section tone="paper" className="about-story">
        <div className="about-story__grid">
          <div className="about-story__copy">
            <LineReveal as="h2" lines={['From one press', 'to five divisions']} className="h2" />
            <Reveal as="p" delay={120} className="dropcap about-story__lead">
              Profile opened in Islamabad in 1988 with one press and a handful of loyal clients. The promise was simple: work that is
              checked twice and delivered when we said it would be.
            </Reveal>
            <Reveal as="p" delay={180}>
              As clients grew, they asked us for more. We added a design studio, then publishing. The same eye for detail moved from paper
              to places with our architecture and interiors team, and long-standing clients trusted us to keep their buildings running, brand
              their gifts and stage their biggest days.
            </Reveal>
            <Reveal as="p" delay={240}>
              Today Profile is one parent company with five specialist divisions, and a family business still: a new generation of the family now
              carries the work forward, with the same care, for the longer run.
            </Reveal>
            <Reveal delay={300}>
              <Flourish className="about-story__flourish" />
            </Reveal>
          </div>
          <Reveal delay={120} className="about-story__media">
            <Photo name="letterpress-drawer" ratio="4 / 5" frame="album" alt="Drawers of vintage letterpress type" sizes="(max-width: 900px) 90vw, 40vw" />
            <span className="about-story__note script" aria-hidden="true">Every letter, set by hand</span>
          </Reveal>
        </div>
      </Section>

      {/* III. Founder's letter */}
      <Section tone="white" className="founder">
        <div className="founder__grid">
          <Reveal className="founder__media">
            <Photo name="calligraphy" ratio="3 / 4" frame="mat" alt="A fountain pen resting on handwritten script" sizes="(max-width: 900px) 90vw, 36vw" />
          </Reveal>
          <Reveal delay={140} as="article" className="letter founder__letter" aria-labelledby="founder-title">
            <h2 id="founder-title" className="visually-hidden">A letter from our founder</h2>
            <p className="letter__place">Islamabad</p>
            <p className="letter__salutation">{FOUNDER_LETTER.salutation}</p>
            {FOUNDER_LETTER.paragraphs.map((t) => (
              <p key={t.slice(0, 24)} className="letter__p">{t}</p>
            ))}
            <p className="letter__signoff">{FOUNDER_LETTER.signoff}</p>
            <p className="letter__signature script">{FOUNDER_LETTER.name}</p>
            <p className="letter__role">{FOUNDER_LETTER.role}</p>
            <span className="letter__seal" aria-hidden="true">
              <Seal size={96} />
            </span>
          </Reveal>
        </div>
      </Section>

      {/* IV. Timeline, kept like a ledger: the year, the entry, the picture */}
      <Section tone="paper" className="ab-ledger">
        <SectionHead title={`${YEARS} years, in five chapters`} />
        <ol className="ledger">
          {TIMELINE.map((t, i) => (
            <Reveal as="li" key={t.title} delay={60} className="ledger__row">
              <p className="ledger__mark">
                <span className="ledger__ch" aria-label={`Chapter ${i + 1}`}>{ROMAN[i]}</span>
                {t.year && <span className="ledger__year">{t.year}</span>}
              </p>
              <div className="ledger__body">
                <h3 className="ledger__title">{t.title}</h3>
                <p className="ledger__text">{t.text}</p>
              </div>
              <div className="ledger__media">
                <Photo name={t.image} ratio="3 / 2" alt="" sizes="(max-width: 900px) 90vw, 280px" className={i === 0 ? 'photo--sepia' : ''} />
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* V. Values */}
      <Section tone="navy" className="values-sec">
        <SectionHead title="Four values, since day one" light />
        <ul className="values">
          {VALUES.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 110} className="value">
              <span className="value__n">{ROMAN[i]}</span>
              <h3 className="value__title">{v.title}</h3>
              <p className="value__text">{v.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="paper" className="about-cta">
        <CtaPanel title="Be part of the next chapter." text="Tell us what you need. One team will listen, advise and bring in the right division.">
          <Button to="/contact" variant="primary" icon="arrow">Start a conversation</Button>
          <Button to="/gallery" variant="outline">See our work</Button>
        </CtaPanel>
      </Section>
    </>
  )
}
