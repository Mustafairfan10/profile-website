import { Link } from 'react-router'
import { InkMark } from '../components/brand/Brand'
import { Button, LineReveal, Reveal, Seo } from '../components/ui/UI'
import HeroWall from '../components/sections/HeroWall'
import { HomeIntro } from '../components/sections/LogoIntro'
import QuickEnquiry from '../components/forms/QuickEnquiry'
import { CLIENT_STRIP } from '../data/site'
import { DIVISIONS, divisionPath } from '../data/divisions'

const ROMAN = ['I', 'II', 'III', 'IV', 'V']

/**
 * The hero: Profile as a parent company, "everything under one roof". The
 * promise on the left, with the five divisions listed as links under it; on
 * the right a tilted wall of real work from every division, drifting
 * (HeroWall.jsx).
 */
function Hero() {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <LineReveal
            as="h1"
            className="display hero__title"
            label="Everything your brand needs, under one roof."
            lines={[
              'Everything your brand needs,',
              <span key="roof" className="hero__title-soft">
                under <InkMark>one roof.</InkMark>
              </span>,
            ]}
            delay={100}
          />
          <Reveal as="p" delay={180} className="hero__sub">
            Business cards to boardrooms, uniforms to product launches. Five specialist teams,{' '}
            <strong>one point of contact</strong>, trusted across Islamabad since 1988.
          </Reveal>
          <Reveal delay={260} className="hero__actions">
            <Button to="/products" variant="primary" icon="arrow">Explore products</Button>
            <Button to="/contact" variant="outline">Talk to our team</Button>
          </Reveal>
          <Reveal as="nav" delay={340} className="hero__rooms" aria-label="Our divisions">
            {DIVISIONS.map((d, i) => (
              <Link key={d.id} to={divisionPath(d)} className="hero__room">
                <span className="hero__room-n" aria-hidden="true">{ROMAN[i]}</span>
                {d.label}
              </Link>
            ))}
          </Reveal>
        </div>
        <div className="hero__wall" id="divisions">
          <HeroWall />
        </div>
      </div>
    </section>
  )
}

/**
 * Who we work with: two rows of client logos drifting past each other under
 * the hero (the top row left to right, the bottom right to left). Same ground
 * as the enquiry below, so the two read as one screen. Hover holds them still.
 * A client without a logo file yet shows its name in type (data/site.js).
 */
const PLATES_PER_LOOP = 8 // enough plates in each half of a row to cover a wide screen

function LogoRow({ clients, dir }) {
  // Short lists repeat so the row never runs out before it loops.
  const plates = []
  while (plates.length < PLATES_PER_LOOP) plates.push(...clients)
  return (
    <div className={`ticker__line ticker__line--${dir}`}>
      <div className="ticker__track">
        {[0, 1].map((copy) => (
          <ul key={copy} className="ticker__list" aria-hidden={copy === 1 ? 'true' : undefined}>
            {plates.map((c, i) => (
              <li key={i} className={`plate ${c.logo ? 'plate--named' : ''}`} aria-hidden={copy === 0 && i >= clients.length ? 'true' : undefined}>
                {c.src ? <img src={c.src} alt={c.name} loading="lazy" decoding="async" /> : <span className="plate__name">{c.name}</span>}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

function Ticker() {
  const half = Math.ceil(CLIENT_STRIP.length / 2)
  return (
    <section className="ticker" aria-labelledby="ticker-title">
      <h2 id="ticker-title" className="ticker__title container">
        Trusted by institutions across the capital
      </h2>
      <LogoRow clients={CLIENT_STRIP.slice(0, half)} dir="right" />
      <LogoRow clients={CLIENT_STRIP.slice(half)} dir="left" />
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Seo
        path="/"
        description="Profile, established 1988 in Islamabad: a parent company with five divisions for printing, corporate facility management, architecture and interiors, corporate merchandise and events."
      />
      <HomeIntro />
      <Hero />
      <Ticker />
      <QuickEnquiry />
    </>
  )
}
