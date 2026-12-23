import { useEffect, useId, useState } from 'react'

/**
 * Architecture: the studio hero's pipework. Building services pipe drawn
 * flat, as an elevation, but shaded like steel in light from the upper left:
 * a dark rim, a lit face and a thin shine on every run, a shadow cast on the
 * drawing grid behind, and runs at two depths, so the near ones pass in front
 * of the far ones. Flanged joints, a gate valve with a red handwheel, gauges,
 * support posts with U-bolts, one clad (insulated) main and one red fire line.
 *
 *   - beside the title: a pair comes down from behind the header and turns
 *     out through the right-hand edge, past a far line climbing out of sight;
 *   - below the words: a rack runs across the floor of the hero on its posts,
 *     some lines dropping through the bottom edge, one rising out of it.
 *
 * Every run starts and ends outside the hero, so the pipes seem to pass
 * through it. The routes are measured from the hero's own title and text on
 * every resize, so they never cross the words. They draw themselves in once;
 * reduced motion shows them at once (divisions.css).
 */

export default function PipeWork({ hero }) {
  const [art, setArt] = useState(null)
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')

  useEffect(() => {
    const root = hero.current
    if (!root) return
    let raf = 0
    const measure = () => {
      raf = 0
      setArt(layout(root))
    }
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(measure)
    }
    const ro = new ResizeObserver(queue)
    ro.observe(root)
    // The title's width depends on the web font.
    document.fonts?.ready.then(queue)
    queue()
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [hero])

  if (!art) return <svg className="pipes" aria-hidden="true" />

  const g = { h: `url(#${uid}h)`, v: `url(#${uid}v)` }
  return (
    <svg className="pipes" aria-hidden="true" width={art.w} height={art.h} viewBox={`0 0 ${art.w} ${art.h}`}>
      <defs>
        {/* Steel across a level pipe (top to bottom) and an upright one (left to right). */}
        <Steel id={`${uid}h`} x2="0" y2="1" />
        <Steel id={`${uid}v`} x2="1" y2="0" />
      </defs>
      {art.layers.map((layer, i) =>
        layer.post ? (
          <Post key={i} {...layer} k={art.k} g={g} i={i} />
        ) : (
          <Pipe key={i} run={layer} k={art.k} g={g} i={i} />
        ),
      )}
    </svg>
  )
}

function Steel({ id, x2, y2 }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={x2} y2={y2}>
      <stop offset="0" stopColor="#4a5871" />
      <stop offset="0.16" stopColor="#aab4c1" />
      <stop offset="0.32" stopColor="#eef1f5" />
      <stop offset="0.52" stopColor="#b3bcc8" />
      <stop offset="0.8" stopColor="#6d798d" />
      <stop offset="1" stopColor="#2f3c52" />
    </linearGradient>
  )
}

/**
 * One run of pipe: its cast shadow, then the tube in layers (rim, body, lit
 * face and shine toward the light, the dark side away from it), then what is
 * fitted to it. The layers are the same path shifted up and left (or down and
 * right) a fraction of the bore: on a level or upright run, and near enough
 * round a bend, that keeps them inside the tube.
 */
function Pipe({ run, k, g, i }) {
  const { d, dia, tone = 'steel', back = false, fit = [] } = run
  const shift = (f) => `translate(${dia * f} ${dia * f})`
  const cast = back ? 3 * k : 7 * k
  return (
    <g className={`pipe pipe--${tone}${back ? ' pipe--back' : ''}`} style={{ '--i': i }}>
      <path className="pipe__shadow" d={d} strokeWidth={dia} transform={`translate(${cast * 0.7} ${cast})`} pathLength="1" />
      <path className="pipe__rim" d={d} strokeWidth={dia} pathLength="1" />
      <path className="pipe__body" d={d} strokeWidth={dia - 2} pathLength="1" />
      <path className="pipe__lit" d={d} strokeWidth={dia * 0.5} transform={shift(-0.1)} pathLength="1" />
      <path className="pipe__shine" d={d} strokeWidth={Math.max(1.2, dia * 0.13)} transform={shift(-0.22)} pathLength="1" />
      <path className="pipe__dark" d={d} strokeWidth={dia * 0.12} transform={shift(0.24)} pathLength="1" />
      {tone === 'clad' && <path className="pipe__seams" d={d} strokeWidth={dia - 2} style={{ strokeDasharray: `1.6 ${56 * k}` }} />}
      <g className="pipe__fit">
        {fit.map((f, j) => {
          const Part = PARTS[f.type]
          return <Part key={j} {...f} dia={f.dia ?? dia} k={k} g={g} />
        })}
      </g>
    </g>
  )
}

/** A pair of bolted flanges across the pipe at (x, y); `up`: the pipe runs upright. */
function Flange({ x, y, dia, up = false, k, g }) {
  const across = dia + 9 * k
  const t = 3.4 * k
  const bolt = 2.2 * k
  // Drawn for a level pipe; an upright one swaps the axes.
  const at = (px, py, pw, ph) => (up ? { x: x + py, y: y + px, width: ph, height: pw } : { x: x + px, y: y + py, width: pw, height: ph })
  return (
    <g>
      <rect className="pipe__bolt" {...at(-t - 1.5, -across / 2 - bolt + 0.6, 2 * t + 3, bolt)} />
      <rect className="pipe__bolt" {...at(-t - 1.5, across / 2 - 0.6, 2 * t + 3, bolt)} />
      <rect className="pipe__metal" fill={up ? g.v : g.h} {...at(-t - 0.5, -across / 2, t, across)} />
      <rect className="pipe__metal" fill={up ? g.v : g.h} {...at(0.5, -across / 2, t, across)} />
    </g>
  )
}

/** A U-bolt holding a level pipe to a post. */
function Ubolt({ x, y, dia, k }) {
  const w = 4.4 * k
  return <rect className="pipe__ubolt" x={x - w / 2} y={y - dia / 2 - 1.5} width={w} height={dia + 3} rx={w / 2} />
}

/** A strap holding upright pipes to the wall, from x0 to x1. */
function Strap({ x0, x1, y, k, g }) {
  const hgt = 5 * k
  return (
    <g>
      <rect className="pipe__metal" fill={g.h} x={x0} y={y - hgt / 2} width={x1 - x0} height={hgt} rx="1" />
      <circle className="pipe__bolt" cx={x0 + 3 * k} cy={y} r={1.6 * k} />
      <circle className="pipe__bolt" cx={x1 - 3 * k} cy={y} r={1.6 * k} />
    </g>
  )
}

/**
 * A gate valve on a level pipe: flanged body, bonnet, stem and a red
 * handwheel seen a little from above. `up`: on an upright pipe, the wheel
 * out to the right.
 */
function Valve({ x, y, dia, up = false, k, g }) {
  const bw = dia * 1.5
  const bh = dia * 1.55
  const top = y - bh / 2
  const bonnet = top - dia * 0.75
  const stemTop = bonnet - dia * 0.85
  const rx = dia * 1.2
  const ry = dia * 0.3
  return (
    <g transform={up ? `rotate(90 ${x} ${y})` : undefined}>
      <Flange x={x - bw / 2 - 2 * k} y={y} dia={dia} k={k} g={g} />
      <Flange x={x + bw / 2 + 2 * k} y={y} dia={dia} k={k} g={g} />
      <rect className="pipe__metal" fill={g.v} x={x - bw / 2} y={top} width={bw} height={bh} rx={dia * 0.38} />
      <path
        className="pipe__metal"
        fill={g.v}
        d={`M${x - bw * 0.4} ${top + 1} L${x - bw * 0.24} ${bonnet} H${x + bw * 0.24} L${x + bw * 0.4} ${top + 1} Z`}
      />
      <rect className="pipe__stem" x={x - dia * 0.07} y={stemTop} width={dia * 0.14} height={bonnet - stemTop} />
      <ellipse className="pipe__wheel-side" cx={x} cy={stemTop + dia * 0.13} rx={rx} ry={ry} />
      <ellipse className="pipe__wheel" cx={x} cy={stemTop} rx={rx} ry={ry} />
      <ellipse className="pipe__wheel-lit" cx={x} cy={stemTop} rx={rx * 0.64} ry={ry * 0.6} />
      <ellipse className="pipe__bolt" cx={x} cy={stemTop} rx={dia * 0.2} ry={dia * 0.07} />
    </g>
  )
}

/** A pressure gauge on a short stem, above a level pipe (or below it: `down`). */
function Gauge({ x, y, dia, down = false, k }) {
  const dir = down ? 1 : -1
  const r = Math.max(6, dia * 0.72)
  const y0 = y + (dir * dia) / 2
  const nut = y0 + dir * 7 * k
  const cy = nut + dir * (r + 2 * k)
  const angle = -0.75
  return (
    <g>
      <rect className="pipe__stem" x={x - 1.4 * k} y={Math.min(y0, nut)} width={2.8 * k} height={Math.abs(nut - y0)} />
      <rect className="pipe__bolt" x={x - 3.6 * k} y={nut - 2 * k} width={7.2 * k} height={4 * k} rx="0.6" />
      <circle className="pipe__dial" cx={x} cy={cy} r={r} strokeWidth={2 * k} />
      <circle className="pipe__ticks" cx={x} cy={cy} r={r * 0.74} />
      <path className="pipe__needle" d={`M${x} ${cy} L${x + Math.cos(angle) * r * 0.62} ${cy + Math.sin(angle) * r * 0.62}`} />
      <circle className="pipe__bolt" cx={x} cy={cy} r={1.4 * k} />
    </g>
  )
}

const PARTS = { flange: Flange, ubolt: Ubolt, strap: Strap, valve: Valve, gauge: Gauge }

/** A steel support post (an H-section seen face on) from `top` down through the floor. */
function Post({ x, top, h, k, g, i }) {
  const cw = 15 * k
  return (
    <g className="pipe-post" style={{ '--i': i }}>
      <rect className="pipe__shadow-flat" x={x - cw / 2 + 6 * k} y={top + 4 * k} width={cw} height={h - top} />
      <rect className="pipe__metal" fill={g.v} x={x - cw / 2} y={top} width={cw} height={h - top + 20} />
      <path className="pipe__web" d={`M${x - cw * 0.24} ${top + 4 * k} V${h + 20} M${x + cw * 0.24} ${top + 4 * k} V${h + 20}`} />
      <rect className="pipe__metal" fill={g.h} x={x - cw / 2 - 4 * k} y={top - 4 * k} width={cw + 8 * k} height={5 * k} />
    </g>
  )
}

/* ---------- Routing ---------- */

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

/** Where the pipes go, from the hero's measured title and text. */
function layout(root) {
  const box = root.getBoundingClientRect()
  const rel = (r) => ({ left: r.left - box.left, right: r.right - box.left, top: r.top - box.top, bottom: r.bottom - box.top })
  const titleEl = root.querySelector('.studio__title')
  const rowEl = root.querySelector('.studio__row')
  if (!titleEl || !rowEl) return null
  const title = rel(titleEl.getBoundingClientRect())
  const row = rel(rowEl.getBoundingClientRect())

  // How far the title's words reach, not its box.
  let textRight = title.left
  const range = document.createRange()
  for (const line of titleEl.querySelectorAll('.line-reveal__line')) {
    range.selectNodeContents(line)
    textRight = Math.max(textRight, rel(range.getBoundingClientRect()).right)
  }

  const w = Math.round(box.width)
  const h = Math.round(box.height)
  const k = clamp(w / 1440, 0.6, 1.12)
  const X = (f) => Math.round(w * f)
  const layers = []

  /* Beside the title: a pair down from the header, out through the right
     edge; behind them a thin line in from the edge, climbing away. */
  const zoneL = textRight + 56 * k
  const zw = w - zoneL
  if (zw >= 260 * k) {
    const tH = title.bottom - title.top
    const s = 30 * k
    const rb = 22 * k
    const yT = title.top + tH * 0.26
    const x1 = zoneL + zw * 0.16
    const yB = title.top + tH * 0.8
    const x3 = zoneL + zw * 0.64
    const r3 = 24 * k
    layers.push({
      back: true,
      dia: 12 * k,
      d: rounded([[w + 40, yB], [x3, yB], [x3, -40]], [r3]),
      fit: [
        { type: 'flange', x: x3 + r3 + 16 * k, y: yB },
        { type: 'flange', x: x3, y: yB - r3 - 16 * k, up: true },
      ],
    })
    // The pair's elbows share a centre, so both straights leave them together.
    const xf = x1 + rb + s + 18 * k
    const yf = yT - rb - s - 18 * k
    layers.push({
      dia: 22 * k,
      d: rounded([[x1, -40], [x1, yT], [w + 40, yT]], [rb + s]),
      fit: [
        { type: 'flange', x: xf, y: yT },
        { type: 'flange', x: x1, y: yf, up: true },
        { type: 'gauge', x: zoneL + zw * 0.84, y: yT, down: true },
      ],
    })
    layers.push({
      dia: 15 * k,
      d: rounded([[x1 + s, -40], [x1 + s, yT - s], [w + 40, yT - s]], [rb]),
      fit: [
        { type: 'flange', x: xf, y: yT - s },
        { type: 'flange', x: x1 + s, y: yf, up: true },
        { type: 'valve', x: zoneL + zw * 0.44, y: yT - s },
        ...(yf - 44 * k > 10 ? [{ type: 'strap', x0: x1 - 17 * k, x1: x1 + s + 13 * k, y: yf - 44 * k }] : []),
      ],
    })
  }

  /* Below the words: the rack, four levels on three posts. */
  const bandTop = row.bottom + 36 * k
  const span = (46 + 40 + 36) * k
  const free = h - bandTop - span - 110 * k
  const L0 = bandTop + 22 * k + Math.max(0, free) * 0.32
  const L1 = L0 + 46 * k
  const L2 = L1 + 40 * k
  const L3 = L2 + 36 * k
  const posts = [X(0.18), X(0.52), X(0.86)]

  // The far line, along the wall behind the posts.
  layers.push({
    back: true,
    dia: 17 * k,
    d: rounded([[-40, L3], [w + 40, L3]], []),
    fit: [0.08, 0.46, 0.72, 0.94].map((f) => ({ type: 'flange', x: X(f), y: L3 })),
  })
  for (const x of posts) layers.push({ post: true, x, top: L0 - 15 * k - 14 * k, h })

  // The clad main, straight through.
  const main = 30 * k
  layers.push({
    tone: 'clad',
    dia: main,
    d: rounded([[-40, L0], [w + 40, L0]], []),
    fit: posts.map((x) => ({ type: 'ubolt', x, y: L0 })),
  })

  // The red fire line, dropping away at the left.
  const r4 = 26 * k
  layers.push({
    tone: 'red',
    dia: 12 * k,
    d: rounded([[-40, L2], [X(0.3), L2], [X(0.3), h + 40]], [r4]),
    fit: [{ type: 'ubolt', x: posts[0], y: L2 }, { type: 'flange', x: X(0.08), y: L2 }],
  })

  // In from the left and down through the floor.
  const r2 = 34 * k
  layers.push({
    dia: 18 * k,
    d: rounded([[-40, L1], [X(0.4), L1], [X(0.4), h + 40]], [r2]),
    fit: [
      { type: 'ubolt', x: posts[0], y: L1 },
      { type: 'flange', x: X(0.4) - r2 - 12 * k, y: L1 },
      { type: 'flange', x: X(0.4), y: L1 + r2 + 12 * k, up: true },
    ],
  })

  // In from the right and down.
  const r6 = 22 * k
  layers.push({
    dia: 11 * k,
    d: rounded([[w + 40, L2], [X(0.78), L2], [X(0.78), h + 40]], [r6]),
    fit: [{ type: 'ubolt', x: posts[2], y: L2 }],
  })

  // Up out of the floor, with its valve, and away to the right.
  const r3 = 30 * k
  const dia3 = 15 * k
  layers.push({
    dia: dia3,
    d: rounded([[X(0.64), h + 40], [X(0.64), L1], [w + 40, L1]], [r3]),
    fit: [
      { type: 'ubolt', x: posts[2], y: L1 },
      { type: 'flange', x: X(0.64) + r3 + 12 * k, y: L1 },
      { type: 'gauge', x: X(0.72), y: L1, down: true },
      { type: 'valve', x: X(0.64), y: Math.min(h - 26 * k, L3 + 46 * k), up: true },
    ],
  })

  return { w, h, k, layers }
}

/** An orthogonal polyline as a path with a true arc at every bend (radii: one per bend). */
function rounded(pts, radii) {
  let d = `M${pts[0][0]} ${pts[0][1]}`
  for (let i = 1; i < pts.length - 1; i++) {
    const [px, py] = pts[i - 1]
    const [x, y] = pts[i]
    const [nx, ny] = pts[i + 1]
    const inLen = Math.hypot(x - px, y - py)
    const outLen = Math.hypot(nx - x, ny - y)
    const r = Math.min(radii[i - 1], inLen / 2, outLen / 2)
    const ax = x - ((x - px) / inLen) * r
    const ay = y - ((y - py) / inLen) * r
    const bx = x + ((nx - x) / outLen) * r
    const by = y + ((ny - y) / outLen) * r
    const sweep = (x - px) * (ny - y) - (y - py) * (nx - x) > 0 ? 1 : 0
    d += ` L${ax} ${ay} A${r} ${r} 0 0 ${sweep} ${bx} ${by}`
  }
  const [lx, ly] = pts[pts.length - 1]
  return `${d} L${lx} ${ly}`
}
