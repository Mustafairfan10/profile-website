import { Link } from 'react-router'
import Icon from '../ui/Icon'
import { Reveal } from '../ui/UI'
import { usePriceRequest } from '../forms/priceContext'
import { PRODUCTS, PRODUCT_CATEGORIES } from '../../data/catalogue'

/**
 * A division's services as an index into the catalogue (print: "Everything
 * your brand needs on paper", merch: "Merchandise people keep and use"). One
 * tile per category of that division, each drawn as a small proof in the
 * site's ink (navy line, red accent, silver and paper), opening that category
 * on the Products page. Photos and price requests live in the shop rail below
 * and on the Products page, so they are not repeated here.
 *
 * A division that sells services rather than products (facilities) passes
 * them as `services` instead: the same tiles, drawn from each service's
 * `art`, each opening the quote request for that service.
 */

/* Colours come from divisions.css (.ptile__art): l = navy line, w = white
   stock, f = silver stock, r = red ink. */
const ART = {
  'business-cards': (
    <>
      <rect className="f l" x="10" y="15" width="38" height="24" rx="1.5" transform="rotate(-10 29 27)" />
      <rect className="w l" x="16" y="24" width="38" height="24" rx="1.5" />
      <rect className="r" x="21" y="30" width="7" height="7" />
      <path className="l" d="M32 32h16M32 36h11M21 43h14" />
    </>
  ),
  'letterheads-envelopes': (
    <>
      <rect className="w l" x="18" y="8" width="28" height="34" />
      <rect className="r" x="22" y="12" width="6" height="6" />
      <path className="l" d="M31 14h11M22 23h20M22 27h20M22 31h14" />
      <path className="f l" d="M10 30h44v24H10z" />
      <path className="w l" d="M10 30l22 14 22-14" />
    </>
  ),
  'brochures-catalogues': (
    <>
      <path className="w l" d="M9 15l15 4v32l-15-4z" />
      <path className="r" d="M9.9 16.2l13.2 3.5v7.2l-13.2-3.5z" />
      <path className="f l" d="M24 19l15-4v32l-15 4z" />
      <path className="w l" d="M39 15l15 4v32l-15-4z" />
      <path className="l" d="M42 26l9 2.4M42 31l9 2.4M42 36l6 1.6M12 31l9 2.4M12 36l9 2.4" />
    </>
  ),
  'books-reports': (
    <>
      <rect className="w l" x="12" y="12" width="12" height="40" />
      <path className="r" d="M16.5 12h4v12l-2-2-2 2z" />
      <path className="l" d="M14.5 44h7" />
      <rect className="f l" x="24" y="17" width="10" height="35" />
      <path className="l" d="M26.5 22h5M26.5 46h5" />
      <path className="w l" d="M36 20l8-2.2 9 33-8 2.2z" />
      <path className="l" d="M8 52h48" />
    </>
  ),
  packaging: (
    <>
      <path className="w l" d="M31 22h21l-2 30H33z" />
      <path className="l" d="M36.5 22v-4a5 5 0 0 1 10 0v4" />
      <path className="r" d="M31.6 30h19.8l-.4 5H32z" />
      <path className="f l" d="M9 34l12-5 12 5v17l-12 5-12-5z" />
      <path className="l" d="M9 34l12 5 12-5M21 39v17" />
    </>
  ),
  'signage-panaflex': (
    <>
      <rect className="w l" x="7" y="11" width="33" height="19" />
      <rect className="r" x="11" y="16" width="15" height="4" />
      <path className="l" d="M11 25h23M14 30v22M33 30v22" />
      <rect className="w l" x="44" y="14" width="12" height="36" />
      <rect className="r" x="44.9" y="14.9" width="10.2" height="6" />
      <path className="l" d="M47 26h6M47 30h6M42 52h16M5 52h40" />
    </>
  ),

  /* Merchandise */
  'gift-boxes': (
    <>
      <rect className="w l" x="12" y="28" width="40" height="24" />
      <rect className="w" x="9" y="20" width="46" height="9" />
      <rect className="r" x="29" y="20.8" width="6" height="30.4" />
      <rect className="l" x="9" y="20" width="46" height="9" />
      <path className="l" d="M32 20c-3-7-11-8-11-3.5S28 20 32 20s11-.5 11-3.5-8-3.5-11 3.5z" />
    </>
  ),
  'notebooks-diaries': (
    <>
      <rect className="w l" x="22" y="12" width="30" height="40" rx="2" transform="rotate(8 37 32)" />
      <rect className="f l" x="12" y="10" width="30" height="42" rx="2" />
      <rect className="r" x="35.5" y="10.8" width="3" height="40.4" />
      <rect className="w l" x="21" y="20" width="9" height="9" />
      <path className="l" d="M17 10v42M21 35h10M21 39h6" />
    </>
  ),
  'pens-desk': (
    <>
      <path className="l" d="M23 30L18 11M29 30V8M35 30l5-17" />
      <rect className="r" x="27.6" y="8" width="2.8" height="9" />
      <path className="w l" d="M17 30h22l-2 22H19z" />
      <path className="w l" d="M43 33h11v10H43z" />
      <path className="f l" d="M40 41h17v11H40z" />
      <path className="l" d="M8 52h52" />
    </>
  ),
  'apparel-uniforms': (
    <>
      <path className="w l" d="M23 11l-12 6 4 10 6-3v28h22V24l6 3 4-10-12-6c-1 4-4.5 6-9 6s-8-2-9-6z" />
      <path className="f l" d="M23 11c1 4 4.5 6 9 6s8-2 9-6l-4 9-5-3-5 3z" />
      <rect className="r" x="35" y="28" width="5" height="5" />
      <path className="l" d="M32 17v10" />
    </>
  ),
  'event-kits': (
    <>
      <path className="l" d="M14 27c0-11 14-11 14 0" />
      <path className="w l" d="M8 27h26l-2 25H10z" />
      <rect className="r" x="17" y="35" width="8" height="8" />
      <path className="l" d="M42 8l6 22M56 8l-6 22" />
      <rect className="w l" x="41" y="30" width="16" height="22" rx="1.5" />
      <rect className="r" x="41.9" y="30.9" width="14.2" height="4" />
      <path className="l" d="M45 41h8M45 45h5" />
    </>
  ),
  'drinkware-tech': (
    <>
      <path className="l" d="M18 19c-2-3 2-4 0-7M26 19c-2-3 2-4 0-7M34 29h3a5 5 0 0 1 0 10h-3" />
      <path className="w l" d="M10 24h24v22a6 6 0 0 1-6 6H16a6 6 0 0 1-6-6z" />
      <rect className="r" x="10.9" y="30" width="22.2" height="5" />
      <rect className="f l" x="43" y="20" width="13" height="32" rx="2.5" />
      <path className="l" d="M47 24h5" />
      <rect className="r" x="47" y="44" width="5" height="2.4" />
    </>
  ),

  /* Facility management (services, not catalogue categories) */
  housekeeping: (
    <>
      <path className="l" d="M12 30c0-9 22-9 22 0" />
      <path className="w l" d="M10 30h26l-3 22H13z" />
      <rect className="r" x="11.3" y="36" width="23.4" height="4" />
      <path className="l" d="M44 24h-6l-1.5 3M49 22v-4h-4" />
      <rect className="w l" x="44" y="22" width="9" height="8" />
      <path className="f l" d="M42 30h13v20a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2z" />
      <rect className="r" x="44.5" y="38" width="8" height="6" />
      <path className="l" d="M6 52h52" />
    </>
  ),
  maintenance: (
    <>
      <path className="l" d="M25 24v-5h14v5" />
      <rect className="w l" x="8" y="34" width="48" height="18" />
      <rect className="f l" x="8" y="24" width="48" height="10" />
      <rect className="r" x="29" y="30" width="6" height="8" />
      <path className="l" d="M14 43h12M38 43h12" />
    </>
  ),
  'front-desk': (
    <>
      <path className="l" d="M32 21v-3M29 18h6" />
      <path className="w l" d="M23 30a9 9 0 0 1 18 0z" />
      <rect className="f l" x="6" y="30" width="52" height="5" />
      <rect className="w l" x="10" y="35" width="44" height="17" />
      <rect className="r" x="16" y="41" width="12" height="4" />
      <path className="l" d="M34 41h14M34 46h10" />
    </>
  ),
  hygiene: (
    <>
      <path className="w l" d="M32 9l18 6v13c0 12-8 20-18 25-10-5-18-13-18-25V15z" />
      <path className="r" d="M29 21h6v6h6v6h-6v6h-6v-6h-6v-6h6z" />
      <path className="l" d="M55 42v8M51 46h8M9 12v6M6 15h6" />
    </>
  ),
  grounds: (
    <>
      <path className="l" d="M20 34V22M20 29l-5-4" />
      <path className="f l" d="M20 22c-6-2-7-10 0-13 7 3 6 11 0 13z" />
      <path className="w l" d="M10 34h20l-2 18H12z" />
      <rect className="r" x="10.8" y="38" width="18.4" height="3.5" />
      <path className="l" d="M45 52V37" />
      <circle className="f l" cx="45" cy="28" r="10" />
      <path className="l" d="M6 52h52" />
    </>
  ),
  moves: (
    <>
      <path className="l" d="M14 10l4 2v38h32" />
      <circle className="w l" cx="21" cy="53" r="3.5" />
      <rect className="w l" x="22" y="32" width="26" height="18" />
      <rect className="f l" x="26" y="16" width="18" height="16" />
      <rect className="r" x="33" y="16.8" width="4" height="6" />
      <rect className="r" x="33" y="32.8" width="4" height="6" />
    </>
  ),
}

const countOf = (slug) => PRODUCTS.filter((p) => p.category === slug).length

/* division: whose categories to show ('print' or 'merch'), or whose services
   (with services: the division's offers, each with an `art` key above).
   children: shown right under the grid (the page puts its "Not sure what you
   need?" panel there). */
export default function CategoryTiles({ division, services, children }) {
  const requestPrice = usePriceRequest()
  const art = (key) => (
    <span className="ptile__art" aria-hidden="true">
      <svg viewBox="0 0 64 64" width="46" height="46" focusable="false">
        {ART[key]}
      </svg>
    </span>
  )

  if (services) {
    return (
      <>
        <ul className="ptiles">
          {services.map((s, i) => (
            <li key={s.name}>
              <Reveal
                as="button"
                type="button"
                delay={(i % 3) * 110}
                className="ptile"
                onClick={() => requestPrice({ product: s.name, division })}
              >
                {art(s.art)}
                <span className="ptile__name">{s.name}</span>
                {s.examples && <span className="ptile__text">{s.examples}</span>}
                <span className="ptile__more">
                  Request a quote
                  <Icon name="arrow" size={14} />
                </span>
              </Reveal>
            </li>
          ))}
        </ul>
        {children}
      </>
    )
  }

  const categories = PRODUCT_CATEGORIES.filter((c) => c.division === division)
  return (
    <>
      <ul className="ptiles">
        {categories.map((c, i) => {
          const n = countOf(c.slug)
          return (
            <li key={c.slug}>
              <Reveal as={Link} to={`/products/${c.slug}`} delay={(i % 3) * 110} className="ptile">
                {art(c.slug)}
                <span className="ptile__name">{c.name}</span>
                {c.examples && <span className="ptile__text">{c.examples}</span>}
                <span className="ptile__more">
                  {n} {n === 1 ? 'product' : 'products'}
                  <Icon name="arrow" size={14} />
                </span>
              </Reveal>
            </li>
          )
        })}
      </ul>
      {children}
      {/* Hidden for now: the shop row below already links to the same page
          ("See all 15 products"). To restore, bring this back and add Button
          to the import from '../ui/UI'.
      <div className="ptiles__cta">
        <Button to={`/products?d=${division}`} variant="primary" icon="arrow">
          Browse all products
        </Button>
      </div> */}
    </>
  )
}
