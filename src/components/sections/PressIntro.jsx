import { Component, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Logo } from '../brand/Brand'
import { LOGO_MARK, LOGO_SHADOW, LOGO_TAGLINE } from '../brand/logoPaths'
import { prefersReducedMotion } from '../../lib/hooks'
import { introSeen, markIntroSeen } from '../../lib/intro'

/**
 * Printing: the press-pass intro. The first time the print page is reached
 * in a visit (lib/intro.js), it opens on a blank sheet. An ink roller in the logo's charcoal rolls
 * across it and prints the logo's shadow; a second roller in the logo's red
 * prints the logo and the press colour bar. Then, as the home and
 * merchandise intros do, the printed logo lifts off the sheet and flies into
 * its place in the header while the sheet and the paper behind it clear.
 * Only the site's own colours are used.
 *
 * Plain CSS prints the sheet (divisions.css, "the press-pass intro"), every
 * part timed as a share of INTRO_MS. The flight is the browser's own (Web
 * Animations), measured from the printed logo to the real header logo so it
 * lands exactly on any screen: a copy of the logo takes the printed one's
 * place and travels, so the print itself never leaves its clipped layers.
 *
 * It can never hold the page: the overlay hides itself in CSS when its time
 * is up, a timer removes it even if no animation runs, Escape ends it early,
 * and any error inside renders nothing instead of the overlay.
 */

/** The printing, start to finish, in milliseconds (every CSS part is a share of it). */
export const INTRO_MS = 3000

/** When the printed logo lifts off (the print is done and held by then), and how long it flies. */
const FLY_AT = 2400
const FLY_MS = 850

/** The whole intro, printing and flight. */
const LIFE_MS = FLY_AT + FLY_MS + 50

const FLY = 'cubic-bezier(0.65, 0, 0.25, 1)'

const LOCK = 'press-intro-open'

const NAME = 'print'

// Once per visit; reduced motion, or a browser without Web Animations, turns it off.
const canPlay = () =>
  typeof window !== 'undefined' && !prefersReducedMotion() && typeof Element.prototype.animate === 'function' && !introSeen(NAME)

function Intro() {
  // 'playing' | 'leaving' (Escape pressed, fading out) | 'off'
  const [state, setState] = useState(() => (canPlay() ? 'playing' : 'off'))
  const root = useRef(null)
  const bg = useRef(null)
  const stage = useRef(null)
  const fly = useRef(null)
  const active = state !== 'off'

  const finish = useCallback(() => setState('off'), [])

  const skip = useCallback(() => setState((s) => (s === 'playing' ? 'leaving' : s)), [])

  // Before the first paint: hold the scroll and take the page out of reach
  // while the sheet is printed. Undone on finish, Escape, error or unmount.
  useLayoutEffect(() => {
    if (!active) return
    markIntroSeen(NAME)
    const html = document.documentElement
    const page = document.getElementById('root')
    html.classList.add(LOCK)
    if (page) page.inert = true
    return () => {
      html.classList.remove(LOCK)
      if (page) page.inert = false
    }
  }, [active])

  // The flight. Once the print is done: a copy of the logo takes the printed
  // one's exact place, then glides into the header logo's place as the sheet
  // and the paper clear.
  useEffect(() => {
    if (state !== 'playing') return
    const runs = []
    let done = false
    const lift = setTimeout(() => {
      const from = root.current?.querySelector('.pi__pass--2 .pi__logo')
      const target = document.querySelector('.site-header__logo')
      const el = fly.current
      if (!from || !target || !el) return finish()
      const a = from.getBoundingClientRect()
      const b = target.getBoundingClientRect()
      Object.assign(el.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px` })
      const dx = b.left + b.width / 2 - (a.left + a.width / 2)
      const dy = b.top + b.height / 2 - (a.top + a.height / 2)
      const end = `translate(${dx}px, ${dy}px) scale(${b.width / a.width})`
      const timing = { duration: FLY_MS, fill: 'forwards' }
      runs.push(
        el.animate([{ opacity: 1, transform: 'none', easing: FLY }, { opacity: 1, transform: end }], timing),
        stage.current.animate([{ opacity: 1 }, { offset: 0.35, opacity: 0 }, { opacity: 0 }], timing),
        bg.current.animate([{ opacity: 1 }, { offset: 0.2, opacity: 1 }, { opacity: 0 }], timing),
      )
      runs[0].finished.then(() => !done && finish()).catch(() => {})
    }, FLY_AT)
    return () => {
      done = true
      clearTimeout(lift)
      runs.forEach((r) => r.cancel())
    }
  }, [state, finish])

  // Escape skips; a timer ends it even if no animation ever runs.
  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === 'Escape' && skip()
    const safety = setTimeout(finish, LIFE_MS + 800)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(safety)
      window.removeEventListener('keydown', onKey)
    }
  }, [active, skip, finish])

  // Ended early: a short fade, then gone.
  useEffect(() => {
    if (state !== 'leaving') return
    const t = setTimeout(finish, 220)
    return () => clearTimeout(t)
  }, [state, finish])

  if (!active) return null

  const onEnd = (e) => {
    if (e.target === root.current && e.animationName === 'pi-life') finish()
  }

  return createPortal(
    <div
      ref={root}
      className={`pi${state === 'leaving' ? ' is-leaving' : ''}`}
      style={{ '--pi-total': `${INTRO_MS}ms`, '--pi-life': `${LIFE_MS}ms` }}
      onAnimationEnd={onEnd}
    >
      <div ref={bg} className="pi__bg" aria-hidden="true" />
      <div ref={stage} className="pi__stage" aria-hidden="true">
        <div className="pi__sheet">
          <span className="pi__crop" />
          <span className="pi__crop" />
          <span className="pi__crop" />
          <span className="pi__crop" />

          {/* First pass: the logo's charcoal shadow. */}
          <Pass n={1}>
            <svg className="pi__logo" viewBox="380 1270 4450 2400" fillRule="evenodd" clipRule="evenodd" focusable="false">
              <path className="pi__ink--key" d={LOGO_SHADOW} />
            </svg>
          </Pass>

          {/* Second pass: the logo's red, and the press colour bar. */}
          <Pass n={2}>
            <svg className="pi__logo" viewBox="380 1270 4450 2400" fillRule="evenodd" clipRule="evenodd" focusable="false">
              <path className="pi__ink--red" d={LOGO_MARK} />
              <path className="pi__ink--red" d={LOGO_TAGLINE} />
            </svg>
            <div className="pi__bar">
              <i /><i /><i /><i /><i /><i />
              <Target className="pi__target" />
            </div>
          </Pass>

          <div className="pi__track pi__track--1"><span className="pi__roller pi__roller--key" /></div>
          <div className="pi__track pi__track--2"><span className="pi__roller pi__roller--red" /></div>
        </div>
      </div>

      {/* The logo that flies to the header, laid over the printed one. */}
      <div ref={fly} className="pi__fly" aria-hidden="true">
        <Logo />
      </div>
    </div>,
    document.body,
  )
}

/* What one roller prints. It is uncovered from left to right exactly as the
   roller moves (the same keyframes), so the ink appears behind the roller. */
function Pass({ n, children }) {
  return (
    <div className={`pi__pass pi__pass--${n}`}>
      <div className="pi__uncover">
        <div className="pi__print">{children}</div>
      </div>
    </div>
  )
}

/* A registration target, as printed in a press sheet's margin. */
function Target({ className }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" className={className} focusable="false">
      <circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 1v22M1 12h22" stroke="currentColor" strokeWidth="1.2" />
    </svg>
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

export default function PressIntro() {
  return (
    <Quiet>
      <Intro />
    </Quiet>
  )
}
