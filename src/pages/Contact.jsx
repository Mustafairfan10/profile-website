import { Logo, Seal } from '../components/brand/Brand'
import { Breadcrumb, Button, LineReveal, Reveal, Section, Seo } from '../components/ui/UI'
import QuoteSection from '../components/forms/QuoteSection'
import { CONTACT } from '../data/site'
import { mailLink, mapLink, telLink, waLink } from '../lib/contact'
import { logContactClick } from '../lib/leads'

/* Pencil marks round the cards on the desk: printer's crop marks, the card's
   size measured off below it, and a note in the margin. Drawn in graphite,
   each line traced on as the cards arrive (inner.css, .doodles). */
function CardDoodles() {
  return (
    <svg className="doodles" viewBox="0 0 564 358" preserveAspectRatio="xMinYMin meet" aria-hidden="true" focusable="false">
      <defs>
        <filter id="pencil" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.6" />
        </filter>
      </defs>
      <g filter="url(#pencil)">
        {/* crop marks at the front card's corners, turned with the card */}
        <g transform="rotate(-2.5 240 181)">
          <path pathLength="1" style={{ '--o': 0 }} d="M-6 34h-16M4 24V8M486 34h16M476 24V8M-6 328h-16M4 338v16M486 328h16M476 338v16" />
        </g>
        {/* its size, measured off below */}
        <path pathLength="1" style={{ '--o': 1 }} d="M8 346c80-3 170-2 230-1m60 0c60-1 120 1 176 3M8 339v14M474 340v14" />
        {/* a note in the margin, and its arrow */}
        <path pathLength="1" style={{ '--o': 2 }} d="M112 14c34-2 56 8 62 30M166 36l8 10 5-12" />
        {/* a scribbled star and a little hatching beside the card */}
        <path pathLength="1" style={{ '--o': 3 }} d="M528 262l7 18 18 1-14 11 5 18-16-10-15 10 5-18-14-11 18-1z" />
        <path pathLength="1" style={{ '--o': 4 }} d="M506 318l20-20M514 324l22-22M524 328l18-18" />
      </g>
      <text x="268" y="350" textAnchor="middle">85 × 55 mm</text>
      <text x="8" y="18">come say hello</text>
    </svg>
  )
}

export default function Contact() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT.mapQuery)}&output=embed`
  const directions = mapLink()
  return (
    <>
      <Seo
        title="Contact and get a quote"
        path="/contact"
        description="Get a quote from Profile in Islamabad for printing, corporate facility management, interiors, corporate gifts or events. WhatsApp, call or send a request."
      />

      {/* The opening is the studio's own card, laid on the desk: every line on it is a working link. */}
      <section className="ct-desk">
        <div className="container">
          <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />
          <div className="ct-desk__grid">
            <div className="ct-desk__copy">
              <LineReveal as="h1" className="ct-desk__title" lines={['Write, call,', 'or come by.']} />
              <Reveal as="p" delay={140} className="ct-desk__sub">
                One team answers for all five divisions, within one working day.
              </Reveal>
              <Reveal delay={220} className="ct-desk__actions">
                <Button href={waLink()} variant="primary" iconLeft="whatsapp" track="whatsapp">Chat on WhatsApp</Button>
                <Button href={telLink()} variant="outline" iconLeft="phone" track="call">Call the studio</Button>
              </Reveal>
            </div>

            <Reveal delay={120} className="cards">
              <CardDoodles />
              <div className="bcard bcard--back" aria-hidden="true">
                <Seal tone="navy" size={96} />
              </div>
              <address className="bcard bcard--front">
                <Logo variant="light" className="bcard__logo" />
                <div className="bcard__body">
                  <p className="bcard__where">
                    {CONTACT.addressLine}
                    <br />
                    {CONTACT.addressCity}
                    <span className="bcard__hours">{CONTACT.hours}</span>
                  </p>
                  <dl className="bcard__lines">
                    <div>
                      <dt>Tel</dt>
                      <dd><a href={telLink()} onClick={() => logContactClick('call')}>{CONTACT.phoneDisplay}</a></dd>
                    </div>
                    <div>
                      <dt>WhatsApp</dt>
                      <dd>
                        <a href={waLink()} target="_blank" rel="noopener noreferrer" onClick={() => logContactClick('whatsapp')}>
                          {CONTACT.whatsappDisplay}
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt>Email</dt>
                      <dd><a href={mailLink()}>{CONTACT.email}</a></dd>
                    </div>
                  </dl>
                </div>
              </address>
            </Reveal>
          </div>
        </div>
      </section>

      <QuoteSection />

      {/* The studio: how to find it on the left, the map in a mat on the right. */}
      <Section tone="white" className="ct-map">
        <div className="ct-map__grid">
          <Reveal className="ct-map__info">
            <h2 className="ct-map__title">Visit the studio</h2>
            <address className="ct-map__where">
              {CONTACT.addressLine}, {CONTACT.addressCity}
            </address>
            <dl className="ct-map__facts">
              <div>
                <dt>Hours</dt>
                <dd>{CONTACT.hours}</dd>
              </div>
              <div>
                <dt>Phone</dt>
                <dd><a href={telLink()} onClick={() => logContactClick('call')}>{CONTACT.phoneDisplay}</a></dd>
              </div>
            </dl>
            <div className="ct-map__actions">
              <Button href={directions} variant="primary" icon="arrow" track="directions">
                Get directions
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120} className="ct-map__plate">
            <div className="ct-map__frame">
              <iframe
                title="Map: Profile studio location"
                src={mapSrc}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
              />
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
