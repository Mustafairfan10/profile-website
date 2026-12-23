import { Seal } from '../components/brand/Brand'
import PressSketch from '../components/sections/PressSketch'
import { Breadcrumb, LineReveal, Photo, Reveal, Section, Seo } from '../components/ui/UI'
import { FOUNDER_LETTER, MISSION, SITE, TIMELINE, VALUES, VISION } from '../data/site'

const ROMAN = ['I', 'II', 'III', 'IV', 'V']
const YEARS = new Date().getFullYear() - SITE.founded

// The road, drawn like a pen sketch on a 1000 × 120 grid: a sine wave that
// crosses the middle at 10%, 30%, 50%, 70% and 90%, where the five
// milestones stand. Its two edges run a half-width either side, along the
// wave's normal, with a slight wobble as a hand would draw them; the band
// between is the road, and a dotted line runs down its middle.
const HALF = 22
const wave = (x) => 60 + 34 * Math.sin((Math.PI * (x - 100)) / 200)
const slope = (x) => ((34 * Math.PI) / 200) * Math.cos((Math.PI * (x - 100)) / 200)
const XS = Array.from({ length: 201 }, (_, k) => k * 5)
const pts = (list) => list.map(([x, y], k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')
const edge = (side, shift = 0) =>
  XS.map((x) => {
    const n = 1 / Math.hypot(1, slope(x))
    const h = side * (HALF + shift) + Math.sin(x / 41 + side * 2) * 1.2
    return [x - h * slope(x) * n, wave(x) + h * n]
  })
const ROAD = pts(XS.map((x) => [x, wave(x)]))
const ROAD_UP = edge(-1)
const ROAD_DOWN = edge(1)
const ROAD_BAND = `${pts(ROAD_UP)}${pts([...ROAD_DOWN].reverse()).replace('M', 'L')}Z`
const ROAD_SKETCH = `${pts(edge(-1, 2.5))}${pts(edge(1, -2.5))}`

// A drawn mark for each value, in the order of VALUES: a speech bubble
// (we listen first), a double tick (checked twice), a compass (design) and
// an endless loop (for the longer run).
const VALUE_MARKS = [
  <path key="talk" d="M7 9h26v17H19l-7 6v-6H7zM13 16h14M13 21h9" />,
  <path key="ticks" d="M5 21l6 6L23 13M17 25l2 2 14-15" />,
  <g key="compass">
    <circle cx="20" cy="8" r="2.5" />
    <path d="M20 10.5l-8 23.5M20 10.5l8 23.5M14 27h12" />
  </g>,
  <path key="loop" d="M20 20c-4-5-7-7-10-7a7 7 0 000 14c3 0 6-2 10-7s7-7 10-7a7 7 0 010 14c-3 0-6-2-10-7z" />,
]

export default function About() {
  return (
    <>
      <Seo
        title="About Profile, our story since 1988"
        path="/about"
        description="Profile is a family business founded in Islamabad in 1988. Our mission, vision, values and story: from one press to a parent company with five divisions."
      />

      {/* Opening: the title page, then the plate it was printed beside. */}
      <section className="ab-open">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About' }]} />
          <div className="ab-open__head">
            <LineReveal as="h1" className="ab-open__title" lines={['A family business,', 'since 1988.']} />
            <div className="ab-open__aside">
              <Reveal as="p" delay={160} className="ab-open__sub">
                From a single press in Islamabad to a parent company with five divisions, built one client and one checked job at a time.
              </Reveal>
              <Reveal delay={200} className="ab-open__sketch">
                <PressSketch />
              </Reveal>
            </div>
          </div>
        </div>
        <figure className="container ab-plate">
          <div className="ab-plate__frame">
            <Photo name="press-vintage" alt="A craftsman at an old printing press" priority sizes="(max-width: 1320px) 100vw, 1240px" className="photo--sepia" />
          </div>
          <figcaption>Where it began: one press, and a rule to check everything twice.</figcaption>
        </figure>
      </section>

      {/* The story, set as one column of reading, with the heading in the margin. */}
      <Section tone="white" className="ab-essay">
        <div className="ab-essay__grid">
          <header className="ab-essay__margin">
            <LineReveal as="h2" lines={['From one press', 'to five divisions']} className="ab-essay__title" />
            <Reveal delay={120} className="ab-essay__photo">
              <Photo name="letterpress-drawer" ratio="4 / 5" alt="Drawers of vintage letterpress type" sizes="(max-width: 900px) 90vw, 320px" />
            </Reveal>
          </header>
          <div className="ab-essay__text">
            <Reveal as="p" className="dropcap ab-essay__lead">
              Profile opened in Islamabad in 1988 with one press and a handful of loyal clients. The promise was simple: work that is checked
              twice, and delivered when we said it would be.
            </Reveal>
            <Reveal as="p">
              As clients grew, they asked us for more. We added a design studio, then publishing. The same eye for detail moved from paper to
              places with our architecture and interiors team.
            </Reveal>
            <Reveal as="blockquote" className="ab-quote">
              <p>Check everything twice, and deliver when we said we would.</p>
              <footer>The house rule, since the first press</footer>
            </Reveal>
            <Reveal as="p">
              Long-standing clients then trusted us to keep their buildings running, brand their gifts and stage their biggest days.
            </Reveal>
            <Reveal as="p">
              Today Profile is one parent company with five specialist divisions, and a family business still: a new generation of the family
              carries the work forward, with the same care, for the longer run.
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Mission and vision: two statements, side by side, under a double rule. */}
      <Section tone="paper" className="ab-purpose">
        <div className="ab-purpose__grid">
          {[
            ['Our mission', MISSION],
            ['Our vision', VISION],
          ].map(([label, m], i) => (
            <Reveal key={label} delay={i * 140} className="ab-purpose__col">
              <h2 className="ab-purpose__label">{label}</h2>
              <p className="ab-purpose__statement">{m.statement}</p>
              <p className="ab-purpose__detail">{m.detail}</p>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* The chapters: a spine that inks itself in as the reader scrolls. */}
      <Section tone="white" className="ab-chapters">
        <header className="ab-chapters__head">
          <LineReveal as="h2" lines={[`${YEARS} years, in five chapters`]} className="ab-chapters__title" />
        </header>
        <Reveal className="road">
          {/* The road itself, a pen sketch: a gentle wave that crosses its centre line at each milestone. */}
          <svg className="road__way" viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path className="road__band" d={ROAD_BAND} />
            <path className="road__sketch" d={ROAD_SKETCH} />
            <path className="road__edge" d={`${pts(ROAD_UP)}${pts(ROAD_DOWN)}`} />
            <path className="road__centre" d={ROAD} />
          </svg>
          <ol className="road__stops">
            {TIMELINE.map((t, i) => (
              <li key={t.title} className={`stop ${i % 2 ? 'stop--below' : 'stop--above'}`} style={{ '--i': i }}>
                <span className="stop__stone" aria-hidden="true">
                  <span className="stop__n">{ROMAN[i]}</span>
                </span>
                <article className="stop__card">
                  <Photo name={t.image} ratio="16 / 9" alt="" sizes="(max-width: 900px) 78vw, 300px" className={i === 0 ? 'photo--sepia' : ''} />
                  <p className="stop__when">
                    <span className="visually-hidden">Chapter {i + 1}: </span>
                    {t.year || `Chapter ${ROMAN[i]}`}
                  </p>
                  <h3 className="stop__title">{t.title}</h3>
                  <p className="stop__text">{t.text}</p>
                </article>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      {/* The founder's letter, alone on the page. */}
      <Section tone="paper" className="ab-letter">
        <div className="ab-letter__grid">
          <Reveal className="ab-letter__aside">
            <h2 id="founder-title" className="ab-letter__title">A letter from our founder</h2>
            <p className="ab-letter__lede">On the rule the business was built on, and why it has not changed.</p>
            <span className="ab-letter__seal" aria-hidden="true">
              <Seal size={112} />
            </span>
          </Reveal>
          <Reveal as="article" delay={120} className="letter ab-letter__sheet" aria-labelledby="founder-title">
            <p className="letter__place">Islamabad</p>
            <p className="letter__salutation">{FOUNDER_LETTER.salutation}</p>
            {FOUNDER_LETTER.paragraphs.map((t) => (
              <p key={t.slice(0, 24)} className="letter__p">{t}</p>
            ))}
            <p className="letter__signoff">{FOUNDER_LETTER.signoff}</p>
            <p className="letter__signature script">{FOUNDER_LETTER.name}</p>
            <p className="letter__role">{FOUNDER_LETTER.role}</p>
          </Reveal>
        </div>
      </Section>

      {/* The values: four cards, each with its own drawn mark. */}
      <Section tone="navy" className="ab-values">
        <header className="ab-values__head">
          <LineReveal as="h2" lines={['Four values, since day one']} className="ab-values__title" />
          <Reveal as="p" delay={120} className="ab-values__lede">
            The rules the business was built on in 1988, and the ones we still hire for.
          </Reveal>
        </header>
        <ol className="tenets">
          {VALUES.map((v, i) => (
            <Reveal as="li" key={v.title} delay={i * 110} className="tenet">
              <span className="tenet__n" aria-hidden="true">{ROMAN[i]}</span>
              <svg className="tenet__mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
                {VALUE_MARKS[i]}
              </svg>
              <h3 className="tenet__title">{v.title}</h3>
              <p className="tenet__text">{v.text}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
    </>
  )
}
