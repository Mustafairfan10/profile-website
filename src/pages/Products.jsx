import { useDeferredValue, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import Icon from '../components/ui/Icon'
import { Button, Section, Seo } from '../components/ui/UI'
import { CtaPanel, PageHero } from '../components/sections/Blocks'
import ProductTile from '../components/sections/ProductTile'
import { PRODUCTS, PRODUCT_CATEGORIES, categoryBySlug } from '../data/catalogue'
import NotFound from './NotFound'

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

export default function Products() {
  const { category } = useParams()
  const [params] = useSearchParams()
  // The header search lands here as ?q=; a new search replaces the field.
  const urlQ = (params.get('q') || '').slice(0, 60)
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
  const q = deferred.trim().toLowerCase()

  const list = useMemo(() => {
    if (q) return PRODUCTS.filter((p) => `${p.name} ${p.spec} ${categoryBySlug(p.category).name}`.toLowerCase().includes(q))
    if (activeCat) return PRODUCTS.filter((p) => p.category === activeCat.slug)
    if (shelf !== 'all') return PRODUCTS.filter((p) => divisionOf(p) === shelf)
    return PRODUCTS
  }, [q, activeCat, shelf])

  if (category && !activeCat) return <NotFound />

  const cats = PRODUCT_CATEGORIES.filter((c) => shelf === 'all' || c.division === shelf)
  const shelfLabel = SHELVES.find((s) => s.id === shelf)?.label
  const heading = q ? `Results for “${deferred.trim()}”` : activeCat ? activeCat.name : shelfLabel || 'All products'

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
        className="page-hero--compact"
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
            <input type="search" placeholder="Search products" value={query} maxLength={60} onChange={(e) => setQuery(e.target.value)} />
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
