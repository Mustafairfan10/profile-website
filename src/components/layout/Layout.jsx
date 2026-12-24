import { Component, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import Header from './Header'
import Footer from './Footer'
import CookieBanner from './CookieBanner'
import Icon from '../ui/Icon'
import { Logo } from '../brand/Brand'
import { PriceRequestProvider } from '../forms/PriceRequest'
import { telLink, waLink } from '../../lib/contact'
import { logContactClick } from '../../lib/leads'
import { prefersReducedMotion } from '../../lib/hooks'

/**
 * The red thread (brief §6.1): a 2px line down the left edge of the page,
 * from under the header to the footer, drawn in as the reader scrolls.
 */
function RedThread({ host }) {
  const ref = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const el = ref.current
    if (!el || !host.current) return
    if (prefersReducedMotion()) {
      el.style.setProperty('--p', 1)
      el.classList.add('is-static')
      return
    }
    let raf = 0
    const update = () => {
      raf = 0
      const rect = host.current.getBoundingClientRect()
      const reach = window.innerHeight * 0.72 - rect.top
      const p = Math.max(0.04, Math.min(1, reach / rect.height))
      el.style.setProperty('--p', p.toFixed(4))
      el.style.setProperty('--y', `${(p * rect.height).toFixed(1)}px`)
    }
    const on = () => !raf && (raf = requestAnimationFrame(update))
    update()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    const ro = new ResizeObserver(on)
    ro.observe(host.current)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      ro.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [host, pathname])

  return (
    <div className="red-thread" ref={ref} aria-hidden="true">
      <span className="red-thread__line" />
      <span className="red-thread__nib" />
    </div>
  )
}

/** Restores scroll on navigation and honours #hash targets. */
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useLayoutEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60)
      return () => clearTimeout(t)
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

/** A press-sheet style progress bar that runs along the header's red rule on navigation. */
function RouteProgress() {
  const { pathname } = useLocation()
  const [key, setKey] = useState(0)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    setKey((k) => k + 1)
  }, [pathname])
  return key ? <span key={key} className="route-progress" aria-hidden="true" /> : null
}

/**
 * A still copy of the page being left (its main content and footer, as they
 * sit on screen now), for the tear to rip. Ids, frames, film and scripts are
 * left out, and nothing in it moves.
 */
function snapshotPage() {
  const main = document.getElementById('main')
  if (!main) return null
  const page = document.createElement('div')
  page.className = 'page-turn__page'
  page.style.top = `${main.getBoundingClientRect().top}px`
  page.append(main.cloneNode(true))
  const foot = main.nextElementSibling
  if (foot?.classList.contains('site-footer')) page.append(foot.cloneNode(true))
  page.querySelectorAll('iframe, video, script, noscript').forEach((n) => n.remove())
  page.querySelectorAll('[id]').forEach((n) => n.removeAttribute('id'))
  return page
}

/** The two halves of the torn page, each holding its own copy of it. */
function TornPage({ shot, onDone }) {
  const left = useRef(null)
  const right = useRef(null)
  useLayoutEffect(() => {
    if (!shot) return
    const l = left.current
    const r = right.current
    l.replaceChildren(shot)
    r.replaceChildren(shot.cloneNode(true))
    return () => {
      l.replaceChildren()
      r.replaceChildren()
    }
  }, [shot])
  return (
    <div className="page-turn" aria-hidden="true" inert>
      <div className="page-turn__half page-turn__half--l">
        <span className="page-turn__fibre" />
        <div className="page-turn__face" ref={left} />
      </div>
      <div className="page-turn__half page-turn__half--r" onAnimationEnd={(e) => e.target === e.currentTarget && onDone()}>
        <span className="page-turn__fibre" />
        <div className="page-turn__face" ref={right} />
      </div>
    </div>
  )
}

/**
 * Changing page tears the old one in two: the rip runs down from the top
 * along a ragged line, paper fibre showing, then both halves curl and fall
 * away to show the new page. Transform and opacity only, never in the way of
 * a click, and skipped for readers who ask for less motion.
 */
function PageTurn() {
  const { pathname } = useLocation()
  const [seen, setSeen] = useState(pathname)
  const [turn, setTurn] = useState(null)
  if (pathname !== seen) {
    setSeen(pathname)
    // Taken while the old page is still on screen: the new one has not been
    // committed yet.
    if (!prefersReducedMotion()) setTurn({ id: (turn?.id || 0) + 1, shot: snapshotPage() })
  }
  if (!turn) return null
  return <TornPage key={turn.id} shot={turn.shot} onDone={() => setTurn(null)} />
}

/**
 * Shown while a page's code is on its way (rarely: App.jsx fetches the pages
 * ahead). The first-visit loader in small: the logo between red rules on a
 * soft white band, then the brand's thread.
 */
function PageLoader() {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <span className="page-loader__band" aria-hidden="true">
        <span className="page-loader__rule" />
        <Logo className="page-loader__logo" />
        <span className="page-loader__rule" />
      </span>
      <span className="page-loader__thread" aria-hidden="true"><span /></span>
      <span className="page-loader__text">Loading the page&hellip;</span>
    </div>
  )
}

/**
 * If a page's code cannot be fetched (the connection dropped), say so plainly
 * and load it again by itself as soon as the connection is back.
 */
const CHUNK_ERROR = /dynamically imported module|Importing a module script failed|Failed to fetch|Loading chunk/i
const RELOADED = 'profile-page-reloaded'

class PageBoundary extends Component {
  state = { failed: false, network: false }

  static getDerivedStateFromError(error) {
    return { failed: true, network: CHUNK_ERROR.test(String(error?.message || error)) }
  }

  componentDidCatch() {
    if (!this.state.network) return
    this.retry = () => window.location.reload()
    window.addEventListener('online', this.retry)
    // Online but the fetch still failed (a flaky link): try once more by
    // itself. Never more than once per visit, so it can never loop.
    if (navigator.onLine && !sessionStorage.getItem(RELOADED)) {
      sessionStorage.setItem(RELOADED, '1')
      this.timer = setTimeout(this.retry, 3000)
    }
  }

  componentWillUnmount() {
    if (this.retry) window.removeEventListener('online', this.retry)
    clearTimeout(this.timer)
  }

  render() {
    if (!this.state.failed) return this.props.children
    if (!this.state.network) {
      return (
        <div className="page-loader page-loader--offline" role="alert">
          <p className="page-loader__title">This page could not be shown.</p>
          <p className="page-loader__text">
            Please go back to the <Link to="/" reloadDocument>home page</Link> or call us on the number below.
          </p>
        </div>
      )
    }
    return (
      <div className="page-loader page-loader--offline" role="alert">
        <span className="page-loader__thread" aria-hidden="true"><span /></span>
        <p className="page-loader__title">The connection dropped.</p>
        <p className="page-loader__text">This page will load by itself as soon as you are back online.</p>
      </div>
    )
  }
}

function MobileBar() {
  return (
    <nav className="mobile-bar" aria-label="Quick contact">
      <a href={telLink()} onClick={() => logContactClick('call')}>
        <Icon name="phone" size={18} /> Call
      </a>
      <a href={waLink()} target="_blank" rel="noopener noreferrer" onClick={() => logContactClick('whatsapp')}>
        <Icon name="whatsapp" size={18} /> WhatsApp
      </a>
      <Link to="/contact" className="mobile-bar__quote">Get a quote</Link>
    </nav>
  )
}

/* A round button with an arrow pointing up: appears once the reader is a
   screen and a half down, and takes them back to the top. Passive scroll
   listener; state only changes when the threshold is crossed. */
function BackToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    let frame = 0
    const check = () => {
      frame = 0
      setShown(window.scrollY > window.innerHeight * 1.2)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      className={`to-top${shown ? ' is-shown' : ''}`}
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      aria-hidden={!shown}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
      </svg>
    </button>
  )
}

export default function Layout() {
  const main = useRef(null)
  const { pathname } = useLocation()

  return (
    <PriceRequestProvider>
      <ScrollManager />
      <Header />
      <RouteProgress />
      <PageTurn />
      <main id="main" ref={main} className="site-main" key={pathname} tabIndex={-1}>
        <RedThread host={main} />
        <PageBoundary>
          <Suspense fallback={<PageLoader />}>
            <Outlet />
          </Suspense>
        </PageBoundary>
      </main>
      <Footer />
      {/* The home page is two screens: no need for a way back up. */}
      {pathname !== '/' && <BackToTop />}
      <MobileBar />
      <CookieBanner />
    </PriceRequestProvider>
  )
}
