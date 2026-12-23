import { Component, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Logo } from '../brand/Brand'
import { prefersReducedMotion } from '../../lib/hooks'
import { introSeen, markIntroSeen } from '../../lib/intro'

/**
 * The logo opening. The logo is shown large in the middle of the screen,
 * then shrinks and glides into its place in the header while the screen
 * behind it clears to reveal the page. Two versions:
 *
 *   land   (home, HomeIntro)   the hero's navy, the white logo, and the red
 *                              thread drawn beneath it before it flies.
 *   stamp  (merchandise,       paper, and the red logo pressed onto it like a
 *           MerchIntro)        rubber stamp, framed by the stamp's double rule.
 *                              It turns white on the way up only if the header
 *                              it lands in is the see-through one, over a photo.
 *
 * The motion is the browser's own (Web Animations); the flight is measured
 * from the real header logo, so it lands exactly, on any screen. Each plays
 * once per visit (lib/intro.js). It can never hold the page: Escape ends it, a timer removes it even if nothing
 * animates, and any error renders nothing (the Quiet guard below).
 */

/** Each version, start to finish, in milliseconds. */
const TIMES = { land: 2400, stamp: 2600 }

const LOCK = 'logo-intro-open'

// Once per visit for each version. Reduced motion, or a browser without Web
// Animations, skips it.
const canPlay = (version) =>
  typeof window !== 'undefined' && !prefersReducedMotion() && typeof Element.prototype.animate === 'function' && !introSeen(version)

const FLY = 'cubic-bezier(0.65, 0, 0.25, 1)'
const SETTLE = 'cubic-bezier(0.2, 0.7, 0.2, 1)'

function Intro({ version }) {
  // 'playing' | 'leaving' (Escape pressed, fading out) | 'off'
  const [state, setState] = useState(() => (canPlay(version) ? 'playing' : 'off'))
  const logo = useRef(null)
  const parts = useRef({})
  const active = state !== 'off'
  const T = TIMES[version]

  const finish = useCallback(() => setState('off'), [])

  const skip = useCallback(() => setState((s) => (s === 'playing' ? 'leaving' : s)), [])

  // Before the first paint: hold the scroll, hide the header logo (the flying
  // one stands in for it) and take the page out of reach. Undone however it ends.
  useLayoutEffect(() => {
    if (!active) return
    markIntroSeen(version)
    const html = document.documentElement
    const page = document.getElementById('root')
    html.classList.add(LOCK)
    if (page) page.inert = true
    return () => {
      html.classList.remove(LOCK)
      if (page) page.inert = false
    }
  }, [active, version])

  // The motion. Measured once, from the logo's place in the middle of the
  // screen to the header logo's place.
  useLayoutEffect(() => {
    if (state !== 'playing') return
    const el = logo.current
    const target = document.querySelector('.site-header__logo')
    if (!el || !target) {
      finish()
      return
    }
    const a = el.getBoundingClientRect()
    const b = target.getBoundingClientRect()
    const dx = b.left + b.width / 2 - (a.left + a.width / 2)
    const dy = b.top + b.height / 2 - (a.top + a.height / 2)
    const s = b.width / a.width
    const end = `translate(${dx}px, ${dy}px) scale(${s})`
    // Over a photo the header shows the white logo; on the white bar, the red.
    const onDark = !!target.closest('.site-header.is-over')
    const timing = { duration: T, fill: 'forwards' }
    const { bg, thread, frame, ink, light } = parts.current
    const runs = []

    if (version === 'land') {
      runs.push(
        el.animate(
          [
            { opacity: 0, transform: 'translateY(16px) scale(0.96)', easing: SETTLE },
            { offset: 0.2, opacity: 1, transform: 'none' },
            { offset: 0.48, opacity: 1, transform: 'none', easing: FLY },
            { offset: 0.86, opacity: 1, transform: end },
            { opacity: 1, transform: end },
          ],
          timing,
        ),
        thread.animate(
          [
            { transform: 'scaleX(0)', opacity: 1 },
            { offset: 0.16, transform: 'scaleX(0)', opacity: 1, easing: SETTLE },
            { offset: 0.38, transform: 'scaleX(1)', opacity: 1 },
            { offset: 0.5, transform: 'scaleX(1)', opacity: 0 },
            { transform: 'scaleX(1)', opacity: 0 },
          ],
          timing,
        ),
      )
    } else {
      runs.push(
        // Lifted high and tilted, pressed down hard, a small rebound, then up.
        el.animate(
          [
            { opacity: 0, transform: 'scale(1.55) rotate(-7deg)', easing: 'cubic-bezier(0.5, 0, 0.9, 0.4)' },
            { offset: 0.13, opacity: 1, transform: 'scale(0.95) rotate(-3deg)', easing: SETTLE },
            { offset: 0.2, opacity: 1, transform: 'scale(1) rotate(-3deg)' },
            { offset: 0.48, opacity: 1, transform: 'scale(1) rotate(-3deg)', easing: FLY },
            { offset: 0.86, opacity: 1, transform: end },
            { opacity: 1, transform: end },
          ],
          timing,
        ),
        // The stamp's frame prints with the logo and stays on the paper.
        frame.animate(
          [
            { opacity: 0 },
            { offset: 0.13, opacity: 0 },
            { offset: 0.14, opacity: 0.9 },
            { offset: 0.46, opacity: 0.9 },
            { offset: 0.56, opacity: 0 },
            { opacity: 0 },
          ],
          timing,
        ),
      )
      // Red ink on paper; white only if it lands over a photo.
      if (onDark) {
        runs.push(
          ink.animate(
            [{ opacity: 1 }, { offset: 0.56, opacity: 1 }, { offset: 0.78, opacity: 0 }, { opacity: 0 }],
            timing,
          ),
          light.animate(
            [{ opacity: 0 }, { offset: 0.56, opacity: 0 }, { offset: 0.78, opacity: 1 }, { opacity: 1 }],
            timing,
          ),
        )
      }
    }

    // The screen behind clears as the logo travels.
    runs.push(bg.animate([{ opacity: 1 }, { offset: 0.56, opacity: 1 }, { offset: 0.86, opacity: 0 }, { opacity: 0 }], timing))

    let done = false
    runs[0].finished.then(() => !done && finish()).catch(() => {})
    return () => {
      done = true
      runs.forEach((r) => r.cancel())
    }
  }, [state, version, T, finish])

  // Escape skips; a timer ends it even if no animation ever runs.
  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === 'Escape' && skip()
    const safety = setTimeout(finish, T + 800)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(safety)
      window.removeEventListener('keydown', onKey)
    }
  }, [active, skip, finish, T])

  // Ended early: a short fade, then gone.
  useEffect(() => {
    if (state !== 'leaving') return
    const t = setTimeout(finish, 220)
    return () => clearTimeout(t)
  }, [state, finish])

  if (!active) return null

  const keep = (name) => (node) => {
    parts.current[name] = node
  }

  return createPortal(
    <div className={`hi hi--${version}${state === 'leaving' ? ' is-leaving' : ''}`}>
      <div ref={keep('bg')} className="hi__bg" aria-hidden="true" />
      <div ref={logo} className="hi__logo" aria-hidden="true">
        {version === 'land' ? (
          <>
            <Logo variant="light" />
            <span ref={keep('thread')} className="hi__thread" />
          </>
        ) : (
          <>
            <span ref={keep('frame')} className="hi__frame" />
            <span ref={keep('ink')} className="hi__ink">
              <Logo />
            </span>
            <span ref={keep('light')} className="hi__light">
              <Logo variant="light" />
            </span>
          </>
        )}
      </div>
    </div>,
    document.body,
  )
}

/* If anything in the intro throws, show the page without it. */
class Quiet extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch() {
    document.documentElement.classList.remove(LOCK)
    const page = document.getElementById('root')
    if (page) page.inert = false
  }

  render() {
    return this.state.failed ? null : this.props.children
  }
}

function LogoIntro({ version }) {
  return (
    <Quiet>
      <Intro version={version} />
    </Quiet>
  )
}

/** Home: the white logo lands in the see-through header. */
export const HomeIntro = () => <LogoIntro version="land" />

/** Merchandise and giveaways: the logo stamped onto paper, then into the header. */
export const MerchIntro = () => <LogoIntro version="stamp" />
