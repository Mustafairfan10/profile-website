import { useDeferredValue, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import Icon from '../components/ui/Icon'
import { Button, Section, Seo } from '../components/ui/UI'
import { CtaPanel, PageHero } from '../components/sections/Blocks'
import ProductTile from '../components/sections/ProductTile'
import ProductDeck from '../components/sections/ProductDeck'
import { PRODUCTS, PRODUCT_CATEGORIES, categoryBySlug } from '../data/catalogue'
import NotFound from './NotFound'
import { cleanQuery, stripUnsafe } from '../lib/sanitize'
import { makeSearch } from '../lib/fuzzy'

/** The three divisions that sell products, with plain names for shoppers. */
const SHELVES = [
  { id: 'print', label: 'Printing' },
  { id: 'merch', label: 'Merchandise' },
  { id: 'events', label: 'Event displays' },
]
const SHELF_IDS = SHELVES.map((s) => s.id)

const divisionOf = (p) => categoryBySlug(p.category).division
const countIn = (shelf) => PRODUCTS.filter((p) => divisionOf(p) === shelf).length
const countCat = (slug) => PRODUCTS.filter((p) => p.category === slug).length

/* Products are found by their name first, then their spec, category, the
   category's examples and the range they sit in, forgiving typos (lib/fuzzy.js). */
const searchProducts = makeSearch(PRODUCTS, (p) => {
  const c = categoryBySlug(p.category)
  return [p.name, p.spec, c.name, c.examples, SHELVES.find((s) => s.id === c.division)?.label]
})

export default function Products() {
  const { category } = useParams()
  const [params] = useSearchParams()
  // The header search lands here as ?q=; a new search replaces the field.
  // Whatever arrives in the address is cleaned like anything typed.
  const urlQ = cleanQuery(params.get('q'))
  const [query, setQuery] = useState(urlQ)
  const [seenQ, setSeenQ] = useState(urlQ)
  if (urlQ !== seenQ) {
    setSeenQ(urlQ)
    setQuery(urlQ)
  }
  const deferred = useDeferredValue(query)

  const activeCat = category ? categoryBySlug(category) : null
  const asked = params.get('d')
  const shelf = activeCat ? activeCat.division : SHELF_IDS.includes(asked) ? asked : 'all'
  const q = cleanQuery(deferred).toLowerCase()

  const { list, guess } = useMemo(() => {
    if (q) {
      const { results, guess } = searchProducts(q)
      return { list: results, guess }
    }
    if (activeCat) return { list: PRODUCTS.filter((p) => p.category === activeCat.slug), guess: '' }
    if (shelf !== 'all') return { list: PRODUCTS.filter((p) => divisionOf(p) === shelf), guess: '' }
    return { list: PRODUCTS, guess: '' }
  }, [q, activeCat, shelf])

  if (category && !activeCat) return <NotFound />

  const cats = PRODUCT_CATEGORIES.filter((c) => shelf === 'all' || c.division === shelf)
  const shelfLabel = SHELVES.find((s) => s.id === shelf)?.label
  const heading = q ? `Results for “${cleanQuery(deferred)}”` : activeCat ? activeCat.name : shelfLabel || 'All products'

  return (
    <>
      <Seo
        title={activeCat ? `${activeCat.name} in Islamabad` : 'Products: print, merchandise and events'}
        path={activeCat ? `/products/${activeCat.slug}` : '/products'}
        description="Order business cards, brochures, books, packaging, signage, corporate gifts and event displays from Profile. Request a price on any product."
      />
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Products', to: activeCat ? '/products' : undefined }, ...(activeCat ? [{ label: activeCat.name }] : [])]}
        lines={['Order what your brand needs.']}
        sub="Pick a category, choose a product and request a price. Our team replies within one working day."
        className="page-hero--compact page-hero--deck"
        aside={<ProductDeck />}
      />

      <Section tone="white" className="shop">
        <div className="shop__bar">
          <nav className="shop__tabs" aria-label="Product ranges">
            <Link to="/products" className={`shop__tab ${shelf === 'all' ? 'is-on' : ''}`} aria-current={shelf === 'all' && !q ? 'page' : undefined}>
              All <span>{PRODUCTS.length}</span>
            </Link>
            {SHELVES.map((s) => (
              <Link key={s.id} to={`/products?d=${s.id}`} className={`shop__tab ${shelf === s.id ? 'is-on' : ''}`} aria-current={shelf === s.id && !activeCat ? 'page' : undefined}>
                {s.label} <span>{countIn(s.id)}</span>
              </Link>
            ))}
          </nav>
          <label className="search">
            <Icon name="search" size={17} />
            <span className="visually-hidden">Search all products</span>
            <input
              type="search"
              name="q"
              placeholder="Search products"
              value={query}
              maxLength={60}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="search"
              onChange={(e) => setQuery(stripUnsafe(e.target.value))}
            />
          </label>
        </div>

        {!q && (
          <nav className="shop__cats" aria-label="Categories">
            <Link
              to={shelf === 'all' ? '/products' : `/products?d=${shelf}`}
              className={`cat-chip ${!activeCat ? 'is-on' : ''}`}
            >
              All {shelfLabel ? shelfLabel.toLowerCase() : 'categories'}
            </Link>
            {cats.map((c) => (
              <Link key={c.slug} to={`/products/${c.slug}`} className={`cat-chip ${activeCat?.slug === c.slug ? 'is-on' : ''}`} aria-current={activeCat?.slug === c.slug ? 'page' : undefined}>
                {c.name} <span>{countCat(c.slug)}</span>
              </Link>
            ))}
          </nav>
        )}

        <header className="shop__head">
          <h2 className="h3">{heading}</h2>
          <p className="shop__count" aria-live="polite">
            {list.length} {list.length === 1 ? 'product' : 'products'}
          </p>
        </header>
        {guess && list.length > 0 && (
          <p className="shop__guess" role="status">
            <span>
              Showing the closest matches for <strong>{guess}</strong>
            </span>
            <button type="button" className="shop__guess-use" onClick={() => setQuery(guess)}>
              Search for “{guess}”
            </button>
          </p>
        )}

        {list.length === 0 ? (
          <div className="empty">
            <p>Nothing matches that search. Tell us what you need and we will quote it.</p>
            <Button to="/contact" variant="outline">Ask our team</Button>
          </div>
        ) : (
          <ul className="products" key={`${shelf}-${activeCat?.slug || ''}-${q ? 'q' : ''}`}>
            {list.map((p, i) => (
              <ProductTile key={p.id} product={p} index={i} />
            ))}
          </ul>
        )}

        <div className="shop__cta">
          <CtaPanel tone="dark" title="Need something that isn’t listed?" text="Special sizes, finishes or bulk orders: our team will quote within one working day.">
            <Button to="/contact" variant="primary" icon="arrow">Talk to our team</Button>
          </CtaPanel>
        </div>
      </Section>
    </>
  )
}
