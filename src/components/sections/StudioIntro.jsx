import { Component, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Logo } from '../brand/Brand'
import { LOGO_MARK, LOGO_SHADOW, LOGO_TAGLINE } from '../brand/logoPaths'
import { prefersReducedMotion } from '../../lib/hooks'
import { introSeen, markIntroSeen } from '../../lib/intro'

/**
 * Architecture and interiors: the studio intro. As on the home, print and
 * merchandise pages, the logo arrives through the division's own trade, then
 * lifts off and flies into its place in the header while the screen clears.
 * It plays on the studio hero's own drawing grid, so the page underneath
 * looks as if it was there all along. Three versions, to choose from:
 *
 *   draft     the drawing board: construction lines ruled across the sheet
 *             under a set square, grid bubbles, dimensions and a title block,
 *             then the logo drawn in outline and inked in red.
 *   scaffold  scaffolding: standards rise, ledgers, braces and boards go on
 *             round the logo's wireframe, the logo is built up from the
 *             ground behind them, and the scaffold is struck piece by piece.
 *   crane     a tower crane, drawn as an elevation: the trolley runs in with
 *             the logo hanging from the hook, lowers it onto its set-out
 *             mark, lets go, and the hook goes back up.
 *
 * Which one plays: the DEFAULT below. While deciding, add ?intro=draft,
 * ?intro=scaffold or ?intro=crane to the page's address: the named version
 * then plays on every load (not once per visit), so they can be compared.
 *
 * The scenes are plain CSS (divisions.css, "the studio intro"), timed in
 * milliseconds that match FLY_AT below. The flight is the browser's own (Web
 * Animations), measured from the scene's logo to the real header logo so it
 * lands exactly on any screen. Like the other intros it can never hold the
 * page: it hides itself in CSS when its time is up, a timer removes it even
 * if nothing animates, Escape ends it early, and any error renders nothing.
 * Reduced motion, or a browser without Web Animations, skips it.
 */

/** When each version's logo lifts off (its scene is done by then), in ms. */
const FLY_AT = { draft: 2500, scaffold: 2600, crane: 2700 }

/** The version that plays for visitors. DRAFT: the crane for now, while the
    three are reviewed; the README's "Architecture intro" section has the choice. */
const DEFAULT = 'crane'

const FLY_MS = 850
const FLY = 'cubic-bezier(0.65, 0, 0.25, 1)'

// The home and merchandise intros' lock (pages.css): it holds the scroll,
// hides the header logo and holds the hero's headline until the logo lands.
const LOCK = 'logo-intro-open'

const NAME = 'studio'

/** The version asked for in the address (a preview), or the default. */
function pick() {
  try {
    const asked = new URLSearchParams(window.location.search).get('intro')
    if (asked && FLY_AT[asked]) return { version: asked, preview: true }
  } catch {
    // No address to read: the default.
  }
  return { version: DEFAULT, preview: false }
}

// Once per visit, unless previewing. Reduced motion, or no Web Animations, turns it off.
const canPlay = (preview) =>
  typeof window !== 'undefined' &&
  !prefersReducedMotion() &&
  typeof Element.prototype.animate === 'function' &&
  (preview || !introSeen(NAME))

function Intro() {
  const [{ version, preview }] = useState(pick)
  // 'playing' | 'leaving' (Escape pressed, fading out) | 'off'
  const [state, setState] = useState(() => (canPlay(preview) ? 'playing' : 'off'))
  const root = useRef(null)
  const bg = useRef(null)
  const stage = useRef(null)
  const fly = useRef(null)
  const active = state !== 'off'
  const flyAt = FLY_AT[version]
  const life = flyAt + FLY_MS + 50

  const finish = useCallback(() => setState('off'), [])

  const skip = useCallback(() => setState((s) => (s === 'playing' ? 'leaving' : s)), [])

  // Before the first paint: hold the scroll and take the page out of reach.
  // Undone on finish, Escape, error or unmount.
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

  // The flight. Once the scene is done: a copy of the logo takes the scene
  // logo's exact place, then glides into the header logo's place as the
  // scene and the grid clear.
  useEffect(() => {
    if (state !== 'playing') return
    const runs = []
    let done = false
    const lift = setTimeout(() => {
      const from = root.current?.querySelector('.si__logo')
      const target = document.querySelector('.site-header__logo')
      const el = fly.current
      if (!from || !target || !el) return finish()
      const a = from.getBoundingClientRect()
      const b = target.getBoundingClientRect()
      Object.assign(el.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px` })
      from.style.opacity = '0'
      const dx = b.left + b.width / 2 - (a.left + a.width / 2)
      const dy = b.top + b.height / 2 - (a.top + a.height / 2)
      const end = `translate(${dx}px, ${dy}px) scale(${b.width / a.width})`
      const timing = { duration: FLY_MS, fill: 'forwards' }
      runs.push(
        el.animate([{ opacity: 1, transform: 'none', easing: FLY }, { opacity: 1, transform: end }], timing),
        stage.current.animate([{ opacity: 1 }, { offset: 0.35, opacity: 0 }, { opacity: 0 }], timing),
        bg.current.animate([{ opacity: 1 }, { offset: 0.2, opacity: 1 }, { opacity: 0 }], timing),
      )
      // The header is navy at the top of the page and shows the white logo
      // there: the red one turns white on the way up, so it lands as itself.
      const light = target.querySelector('.site-header__mark--light')
      const white = el.querySelector('.si__fly-light')
      if (light && white && parseFloat(getComputedStyle(light).opacity) > 0.5) {
        runs.push(white.animate([{ opacity: 0 }, { offset: 0.4, opacity: 0 }, { offset: 0.85, opacity: 1 }, { opacity: 1 }], timing))
      }
      runs[0].finished.then(() => !done && finish()).catch(() => {})
    }, flyAt)
    return () => {
      done = true
      clearTimeout(lift)
      runs.forEach((r) => r.cancel())
    }
  }, [state, flyAt, finish])

  // Escape skips; a timer ends it even if no animation ever runs.
  useEffect(() => {
    if (!active) return
    const onKey = (e) => e.key === 'Escape' && skip()
    const safety = setTimeout(finish, life + 800)
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(safety)
      window.removeEventListener('keydown', onKey)
    }
  }, [active, skip, finish, life])

  // Ended early: a short fade, then gone.
  useEffect(() => {
    if (state !== 'leaving') return
    const t = setTimeout(finish, 220)
    return () => clearTimeout(t)
  }, [state, finish])

  if (!active) return null

  const onEnd = (e) => {
    if (e.target === root.current && e.animationName === 'si-life') finish()
  }

  const Scene = SCENES[version]

  return createPortal(
    <div
      ref={root}
      className={`si si--${version}${state === 'leaving' ? ' is-leaving' : ''}`}
      style={{ '--si-life': `${life}ms` }}
      onAnimationEnd={onEnd}
    >
      <div ref={bg} className="si__bg" aria-hidden="true" />
      <div ref={stage} className="si__stage" aria-hidden="true">
        <Scene />
      </div>
      {/* The logo that flies to the header, laid over the scene's. */}
      <div ref={fly} className="si__fly" aria-hidden="true">
        <Logo />
        <Logo variant="light" className="si__fly-light" />
      </div>
    </div>,
    document.body,
  )
}

/* ---------- The scenes ----------
   Each is one drawing, 760 wide, with the logo in the same place in all
   three: 340 wide, its top left corner at 210, 148. */

const LX = 210
const LY = 148
const LW = 340
const LH = (LW * 2400) / 4450
const LR = LX + LW
const LB = LY + LH

/** Shorthand for a per-element delay. */
const at = (ms, more) => ({ '--at': `${ms}ms`, ...more })

/* The logo, in the scene. outline: 'draw' (an outline that draws itself) or
   'wire' (a dashed wireframe); the solid logo is always there under it. */
function LogoArt({ outline, className = '' }) {
  const length = outline === 'draw' ? { pathLength: 1 } : {}
  return (
    <svg
      className={`si__logo ${className}`}
      x={LX}
      y={LY}
      width={LW}
      height={LH}
      viewBox="380 1270 4450 2400"
      fillRule="evenodd"
      clipRule="evenodd"
      overflow="visible"
    >
      <g className="si__solid">
        <path className="si__shadow" d={LOGO_SHADOW} />
        <path className="si__red" d={LOGO_MARK} />
        <path className="si__red" d={LOGO_TAGLINE} />
      </g>
      {outline && (
        <g className="si__outline">
          <path d={LOGO_MARK} {...length} />
          <path d={LOGO_TAGLINE} {...length} />
        </g>
      )}
    </svg>
  )
}

/* An architectural dimension tick: a short 45° slash through a point. */
const tick = (x, y) => `M${x - 6} ${y + 6}L${x + 6} ${y - 6}`

/* 1. The drawing board. */
function DraftScene() {
  return (
    <svg className="si__scene" viewBox="0 0 760 480" overflow="visible" focusable="false">
      {/* Construction lines on the logo's edges, run past the sheet. The first is ruled under the set square. */}
      <g className="dr__lines">
        <path className="dr__cl dr__cl--lead" d={`M-260 ${LY}H1020`} pathLength="1" style={at(0)} />
        <path className="dr__cl" d={`M${LX} -160V640`} pathLength="1" style={at(250)} />
        <path className="dr__cl" d={`M1020 ${LB}H-260`} pathLength="1" style={at(400)} />
        <path className="dr__cl" d={`M${LR} 640V-160`} pathLength="1" style={at(550)} />
      </g>

      <g className="dr__square">
        <path d={`M0 ${LY}H-70V${LY - 70}Z M-56 ${LY - 12}H-22L-56 ${LY - 46}Z`} />
      </g>

      {/* Grid bubbles where the lines start, as on a plan. */}
      <g className="dr__bubbles si__small" style={at(900)}>
        {[
          [LX, 26, 'A'],
          [LR, 26, 'B'],
          [40, LY, '1'],
          [40, LB, '2'],
        ].map(([x, y, label]) => (
          <g key={label}>
            <circle cx={x} cy={y} r="12" />
            <text x={x} y={y + 4}>{label}</text>
          </g>
        ))}
      </g>

      {/* Dimensions: across the top (it reads 1988) and down the side. */}
      <g className="dr__dims" style={at(1000)}>
        <path d={`M${LX} ${LY - 10}V100M${LR} ${LY - 10}V100M${LX - 8} 112H${LR + 8}${tick(LX, 112)}${tick(LR, 112)}`} />
        <path d={`M${LR + 10} ${LY}H604M${LR + 10} ${LB}H604M592 ${LY - 8}V${LB + 8}${tick(592, LY)}${tick(592, LB)}`} />
        <text x={(LX + LR) / 2} y="106">1988</text>
      </g>

      {/* The title block, bottom right. */}
      <g className="dr__block si__small" style={at(1150)}>
        <rect x="572" y="404" width="176" height="56" />
        <path d="M572 428H748M660 428V460" />
        <text className="dr__name" x="582" y="421">PROFILE</text>
        <text x="582" y="448">DRG A-01</text>
        <text x="670" y="448">SCALE 1:50</text>
      </g>

      <LogoArt outline="draw" className="dr__logo" />
    </svg>
  )
}

/* 2. Scaffolding. */
const STANDARDS = [150, 265, 380, 495, 610]
const LEDGERS = [340, 240, 140] // bottom up: the order they go on
const GROUND = 404

/* One scaffold tube, shaded like the hero's pipework: drawn on at `on`, struck at `off`. */
function Tube({ d, on, off, rot = 0 }) {
  return (
    <g className="sc__piece" style={{ '--at': `${on}ms`, '--off': `${off}ms`, '--rot': `${rot}deg` }}>
      <path className="sc__rim" d={d} pathLength="1" />
      <path className="sc__body" d={d} pathLength="1" />
      <path className="sc__lit" d={d} pathLength="1" />
    </g>
  )
}

/* A fitting (a board, coupler or base plate): put on at `on`, struck at `off`. */
function Fit({ on, off, rot = 0, children }) {
  return (
    <g className="sc__piece sc__fit" style={{ '--at': `${on}ms`, '--off': `${off}ms`, '--rot': `${rot}deg` }}>
      {children}
    </g>
  )
}

function ScaffoldScene() {
  // Struck from the top down: the top ledger first, the standards last.
  const ledgerOff = { 140: 1800, 240: 1880, 340: 1960 }
  return (
    <svg className="si__scene" viewBox="0 0 760 480" overflow="visible" focusable="false">
      <path className="sc__ground" d={`M-260 ${GROUND}H1020`} pathLength="1" />

      <LogoArt outline="wire" className="sc__logo" />

      {STANDARDS.map((x, k) => (
        <Tube key={`s${x}`} d={`M${x} ${GROUND}V112`} on={200 + k * 70} off={2000 + k * 45} rot={k % 2 ? 7 : -6} />
      ))}
      {STANDARDS.map((x, k) => (
        <Fit key={`p${x}`} on={200 + k * 70} off={2000 + k * 45}>
          <rect className="sc__plate" x={x - 10} y={GROUND - 3} width="20" height="4" />
        </Fit>
      ))}

      {LEDGERS.map((y, j) => (
        <Tube key={`l${y}`} d={`M130 ${y}H630`} on={600 + j * 100} off={ledgerOff[y]} rot={j % 2 ? -4 : 5} />
      ))}

      <Tube d={`M150 ${GROUND - 4}L265 140`} on={850} off={1840} rot={-9} />
      <Tube d={`M610 ${GROUND - 4}L495 140`} on={950} off={1860} rot={8} />

      {/* Boards on the lower two lifts. */}
      {[240, 340].map((y, j) => (
        <Fit key={`b${y}`} on={1100 + j * 80} off={ledgerOff[y] - 40} rot={j ? 3 : -4}>
          <rect className="sc__board" x="150" y={y - 10} width="460" height="6" />
        </Fit>
      ))}

      {/* Couplers where the ledgers meet the standards. */}
      {LEDGERS.flatMap((y) =>
        STANDARDS.map((x, k) => (
          <Fit key={`c${x}-${y}`} on={1150 + k * 25} off={ledgerOff[y]}>
            <rect className="sc__coupler" x={x - 4.5} y={y - 4.5} width="9" height="9" />
          </Fit>
        )),
      )}
    </svg>
  )
}

/* 3. The tower crane. */
const TROLLEY = 4 // the trolley's hook point, under the jib
const HOOK = 92 // the top of the hook block when the logo is set down

/* A lattice zigzag between two parallel chords. */
function zigzag(from, to, step, a, b, horizontal) {
  const dir = to > from ? 1 : -1
  let d = horizontal ? `M${from} ${b}` : `M${a} ${from}`
  for (let v = from + step * dir, k = 1; dir > 0 ? v <= to : v >= to; v += step * dir, k++) {
    d += horizontal ? `L${v} ${k % 2 ? a : b}` : `L${k % 2 ? b : a} ${v}`
  }
  return d
}

function CraneScene() {
  return (
    <svg className="si__scene" viewBox="0 -100 760 580" overflow="visible" focusable="false">
      <path className="cr__ground cr__draw" d="M-260 440H1020" pathLength="1" style={at(0)} />

      {/* The set-out mark where the logo will land. */}
      <g className="cr__setout" style={at(350)}>
        <rect x={LX - 8} y={LY - 8} width={LW + 16} height={LH + 16} />
        <text className="si__small" x={LX - 8} y={LY - 16}>SET OUT A-01</text>
      </g>

      {/* The crane: mast, jib and counter-jib as lattices, the tower head and its ties. */}
      <g className="cr__crane">
        <rect className="cr__base" x="52" y="436" width="60" height="8" style={at(0)} />
        <path className="cr__line cr__draw" d="M70 440V-20" pathLength="1" style={at(0)} />
        <path className="cr__line cr__draw" d="M94 440V-20" pathLength="1" style={at(60)} />
        <path className="cr__line cr__lattice cr__draw" d={zigzag(440, -16, 24, 70, 94, false)} pathLength="1" style={at(120)} />

        <path className="cr__line cr__draw" d="M94 -20H720" pathLength="1" style={at(300)} />
        <path className="cr__line cr__draw" d="M94 -4H720V-20" pathLength="1" style={at(340)} />
        <path className="cr__line cr__lattice cr__draw" d={zigzag(94, 718, 16, -20, -4, true)} pathLength="1" style={at(400)} />

        <path className="cr__line cr__draw" d="M70 -20H-58M70 -4H-58V-20" pathLength="1" style={at(320)} />
        <path className="cr__line cr__lattice cr__draw" d={zigzag(70, -54, 16, -20, -4, true)} pathLength="1" style={at(420)} />

        <path className="cr__line cr__draw" d="M70 -20L82 -80L94 -20M82 -80L560 -20M82 -80L-56 -20" pathLength="1" style={at(480)} />

        <g className="cr__parts" style={at(560)}>
          <rect className="cr__weight" x="-56" y="-4" width="34" height="34" />
          <rect className="cr__cab" x="94" y="-4" width="26" height="24" />
          <rect className="cr__window" x="99" y="0" width="16" height="8" />
        </g>
      </g>

      {/* The trolley runs in along the jib; under it the load swings, is lowered and let go. */}
      <g className="cr__travel">
        <rect className="cr__trolley" x="368" y="-4" width="24" height="9" />
        <g className="cr__sway">
          <g className="cr__load">
            <path className="cr__cable" d={`M380 ${TROLLEY}V${HOOK}`} />
            <g className="cr__hook">
              <rect className="cr__block" x="371" y={HOOK} width="18" height="12" />
              <path className="cr__line" d={`M380 ${HOOK + 12}V${HOOK + 20}a7 7 0 1 1 -7 7`} />
            </g>
            <g className="cr__low">
              <path className="cr__slings" d={`M380 ${HOOK + 24}L${LX + 16} ${LY + 2}M380 ${HOOK + 24}L${LR - 16} ${LY + 2}`} />
              <LogoArt className="cr__logo" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  )
}

const SCENES = { draft: DraftScene, scaffold: ScaffoldScene, crane: CraneScene }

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

export default function StudioIntro() {
  return (
    <Quiet>
      <Intro />
    </Quiet>
  )
}
