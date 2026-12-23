import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import Icon from '../ui/Icon'
import { Photo } from '../ui/UI'
import { PRODUCTS, PRODUCT_CATEGORIES } from '../../data/catalogue'

/**
 * The Products hero's right side: a turntable of taped prints, one real
 * product from each category, standing on a ring that turns every few
 * seconds. The front print is sharp; its neighbours dim and blur away.
 */

const TURN_MS = 2400

const DECK = PRODUCT_CATEGORIES.map((c) => ({
  cat: c,
  product: PRODUCTS.find((p) => p.category === c.slug),
})).filter((d) => d.product)

const N = DECK.length

export default function ProductDeck() {
  // turn counts every step ever taken, so the ring never spins back from the
  // last print to the first; the front print is turn mod N.
  const [turn, setTurn] = useState(0)
  const [cycled, setCycled] = useState(false) // every print has been loaded once
  const [held, setHeld] = useState(false) // pointer or focus is on the deck
  const [away, setAway] = useState(false) // off screen or tab hidden
  const [still] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const root = useRef(null)
  const stage = useRef(null)
  const ring = useRef(null)
  const drag = useRef(null) // { x, dx, id } while a drag is under way
  const dragged = useRef(false) // swallows the click that ends a drag

  const active = ((turn % N) + N) % N
  const go = (step) => setTurn((t) => t + step)
  // Near the end of the first round every print is in; stop rationing.
  if (!cycled && Math.abs(turn) >= N - 4) setCycled(true)

  // Turn only while it can be seen, and never under reduced motion.
  useEffect(() => {
    if (still || held || away) return
    const t = setTimeout(() => setTurn((n) => n + 1), TURN_MS)
    return () => clearTimeout(t)
  }, [turn, still, held, away])

  useEffect(() => {
    const el = root.current
    if (!el) return
    let seen = true
    const sync = () => setAway(!seen || document.hidden)
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting
      sync()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', sync)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  // Drag the ring round: it follows the pointer, then settles on the nearest
  // print. Degrees per pixel and pixels per print come from the card width.
  const cardW = () => ring.current?.offsetWidth || 180
  const onDown = (e) => {
    if (e.button !== 0) return
    drag.current = { x: e.clientX, dx: 0, id: e.pointerId }
    dragged.current = false
  }
  const onMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    d.dx = e.clientX - d.x
    if (!dragged.current && Math.abs(d.dx) > 6) {
      dragged.current = true
      stage.current.setPointerCapture(e.pointerId)
      ring.current.classList.add('is-dragging')
    }
    if (dragged.current) ring.current.style.setProperty('--drag', `${((d.dx / cardW()) * (360 / N) * 0.9).toFixed(2)}deg`)
  }
  const onUp = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    ring.current.classList.remove('is-dragging')
    ring.current.style.setProperty('--drag', '0deg')
    if (!dragged.current) return
    const steps = Math.round(-d.dx / (cardW() * 0.9))
    if (steps) go(steps)
  }
  const swallowClick = (e) => {
    if (dragged.current) {
      e.preventDefault()
      e.stopPropagation()
      dragged.current = false
    }
  }

  return (
    <div
      ref={root}
      className="deck"
      role="group"
      aria-roledescription="carousel"
      aria-label="One product from each category"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
    >
      <div
        className="deck__stage"
        ref={stage}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onClickCapture={swallowClick}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul className="deck__ring" ref={ring} style={{ '--turn': turn, '--n': N }}>
          {DECK.map((d, i) => {
            // How far round the ring this print is from the front, -N/2 to N/2.
            const off = ((((i - turn) % N) + N + Math.floor(N / 2)) % N) - Math.floor(N / 2)
            const far = Math.abs(off)
            const front = off === 0
            const load = cycled || far <= 3
            return (
              <li
                key={d.cat.slug}
                className={`deck__card ${front ? 'is-front' : ''}`}
                style={{ '--i': i }}
                data-far={far > 3 ? 'out' : far}
                aria-hidden={!front}
                inert={!front}
                onClick={front ? undefined : () => go(off)}
              >
                <Link to={`/products/${d.cat.slug}`} className="deck__link" aria-label={`${d.cat.name}: ${d.product.name}`}>
                  <span className="deck__photo">{load && <Photo name={d.product.image} ratio="276 / 300" sizes="280px" />}</span>
                  <span className="deck__cap">
                    <span className="deck__cat">{d.cat.name}</span>
                    <span className="deck__name">{d.product.name}</span>
                  </span>
                </Link>
                <span className="deck__tape" aria-hidden="true" />
              </li>
            )
          })}
        </ul>
      </div>

      <div className="deck__controls">
        <button type="button" className="deck__btn" onClick={() => go(-1)} aria-label="Previous product">
          <Icon name="chevron" size={18} className="deck__prev" />
        </button>
        <p className="deck__count" aria-live={still || held ? 'polite' : 'off'}>
          <span className="visually-hidden">{DECK[active].cat.name}, </span>
          {String(active + 1).padStart(2, '0')} <span aria-hidden="true">/</span>
          <span className="visually-hidden">of</span> {String(N).padStart(2, '0')}
        </p>
        <button type="button" className="deck__btn" onClick={() => go(1)} aria-label="Next product">
          <Icon name="chevron" size={18} className="deck__next" />
        </button>
      </div>
    </div>
  )
}
