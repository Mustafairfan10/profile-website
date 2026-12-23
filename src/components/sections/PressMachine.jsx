import { LOGO_MARK, LOGO_SHADOW } from '../brand/logoPaths'

/**
 * Printing hero: an offset press seen from the side, a little from above.
 * Blank sheets ride a belt into the press; inside its window the ink rollers,
 * plate, blanket and impression cylinders turn (each the right way, at the
 * belt's surface speed); printed work rides out on the far side: business
 * cards, a magazine, a tri-fold brochure and a gift box. House colours only;
 * motion is transform only (divisions.css, .pm).
 *
 * Depth is drawn oblique, like the site's sketch icons: a point `y` deep sits
 * 0.8y to the right and 0.5y up. The belt is BELT deep.
 */

const BELT = 60
const BELT_Y = 300 // the belt's front edge
const SKEW = (y) => [0.8 * y, -0.5 * y]
const PITCH = 140 // one item to the next along the belt
const ITEM_SCALE = 1.3 // what rides the belt is drawn small, then scaled up
const LOOP = PITCH * 4 // one full set of items; the strip repeats every LOOP

// Housing: the front face, and how far the press reaches back. The press sits
// left of centre so the printed work has the longer run. Its inner parts
// (window, cylinders, plate) are drawn at x 176-356 and moved by PX.
const PX = -70
const H = { x1: 176 + PX, x2: 356 + PX, top: 70, bottom: 336, depth: BELT }

// Cylinders, seen end on: centre, radius, finish, direction and turn time
// (time = circumference / belt speed, so every surface runs with the belt).
const LOOP_S = 10 // seconds for the belt to move one LOOP; matches --pm-loop
const SPEED = LOOP / LOOP_S
const CYLINDERS = [
  { cx: 292, cy: 258, r: 34, tone: 'silver', dir: -1 }, // impression
  { cx: 248, cy: 208, r: 30, tone: 'steel', dir: 1 }, // blanket
  { cx: 240, cy: 150, r: 28, tone: 'silver', dir: -1 }, // plate
  { cx: 268, cy: 124, r: 10, tone: 'red', dir: 1 }, // ink rollers
  { cx: 283, cy: 108, r: 8, tone: 'red', dir: -1 },
].map((c) => ({ ...c, t: (2 * Math.PI * c.r) / SPEED }))

/* One flat thing lying on the belt: a front edge, a right edge and the top,
   which is drawn in its own flat coordinates (x along, y into the depth). */
function Item({ x, w, d, h, children, front, edge = 'pm__edge' }) {
  const [ox, oy] = SKEW((BELT - d * ITEM_SCALE) / 2)
  const [dx, dy] = SKEW(d)
  return (
    <g transform={`translate(${x + ox} ${oy}) scale(${ITEM_SCALE})`}>
      <path className={edge} d={`M0 0h${w}v${-h}H0z`} />
      <path className={`${edge} pm__edge--side`} d={`M${w} 0l${dx} ${dy}v${-h}l${-dx} ${-dy}z`} />
      {front}
      <g transform={`translate(0 ${-h}) matrix(1 0 0.8 -0.5 0 0)`}>{children}</g>
    </g>
  )
}

const Sheet = ({ x }) => (
  <Item x={x} w={60} d={38} h={1}>
    <rect className="pm__paper" width="60" height="38" />
  </Item>
)

const Card = ({ x }) => (
  <Item x={x} w={64} d={38} h={2}>
    <rect className="pm__paper" width="64" height="38" />
    <rect className="pm__red" x="7" y="24" width="10" height="8" />
    <path className="pm__ink-line" d="M22 29h34M22 23h22M7 12h30M7 7h20" />
  </Item>
)

const Magazine = ({ x }) => (
  <Item x={x} w={54} d={40} h={6}>
    <rect className="pm__navy" width="54" height="40" />
    <rect className="pm__red" y="31" width="54" height="9" />
    <path className="pm__light-line" d="M6 35.5h26" />
    <rect className="pm__silver" x="8" y="7" width="38" height="19" />
    <path className="pm__light-line" d="M8 3.5h20" />
  </Item>
)

const Brochure = ({ x }) => (
  <Item x={x} w={60} d={38} h={3}>
    <rect className="pm__paper" width="60" height="38" />
    <path className="pm__fold" d="M20 0v38M40 0v38" />
    <rect className="pm__red" x="24" y="22" width="12" height="10" />
    <path className="pm__ink-line" d="M4 30h12M4 25h9M44 30h12M44 25h9M24 14h12" />
  </Item>
)

const GiftBox = ({ x }) => (
  <Item x={x} w={44} d={34} h={18} edge="pm__box" front={<rect className="pm__red" x="19" y="-18" width="6" height="18" />}>
    <rect className="pm__paper" width="44" height="34" />
    <rect className="pm__red" x="19" width="6" height="34" />
    <rect className="pm__red" y="14" width="44" height="6" />
  </Item>
)

const OUT = [Card, Magazine, Brochure, GiftBox]

/* A belt's worth of items, twice over, so the strip loops without a seam. */
function Strip({ start, make, className }) {
  return (
    <g className={`pm__strip ${className}`}>
      {Array.from({ length: 8 }, (_, k) => {
        const Make = make(k)
        return <Make key={k} x={start - LOOP + k * PITCH} />
      })}
    </g>
  )
}

export default function PressMachine({ className = '' }) {
  const [bx, by] = SKEW(BELT)
  const [hx, hy] = SKEW(H.depth)
  return (
    <svg className={`pm ${className}`} viewBox="0 0 600 400" role="img" aria-label="A printing press seen from the side, printing cards, magazines and brochures onto a moving belt" focusable="false">
      <defs>
        <linearGradient id="pm-silver" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--steel)" />
          <stop offset="0.35" stopColor="var(--white)" />
          <stop offset="0.7" stopColor="var(--silver)" />
          <stop offset="1" stopColor="var(--steel)" />
        </linearGradient>
        <linearGradient id="pm-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--charcoal)" />
          <stop offset="0.4" stopColor="var(--steel)" />
          <stop offset="1" stopColor="var(--charcoal)" />
        </linearGradient>
        <linearGradient id="pm-red" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--red-hover)" />
          <stop offset="0.45" stopColor="var(--red)" />
          <stop offset="1" stopColor="var(--red-hover)" />
        </linearGradient>
        <linearGradient id="pm-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--navy-mid)" />
          <stop offset="1" stopColor="var(--navy-deep)" />
        </linearGradient>
        {/* Blank sheets are seen only before the press; printed work only after it. */}
        <clipPath id="pm-in">
          <rect x="-20" y="0" width={H.x2 - 6 + 20} height="400" />
        </clipPath>
        <clipPath id="pm-out">
          <path d={`M${H.x2} 400V${BELT_Y}l${hx} ${hy}V0H640V400z`} />
        </clipPath>
        <clipPath id="pm-window">
          <rect x="194" y="98" width="146" height="196" rx="6" />
        </clipPath>
      </defs>

      {/* the floor and the machine's shadow */}
      <ellipse className="pm__shade" cx="300" cy="384" rx="290" ry="9" />

      {/* the belt's legs and the press's plinth */}
      <path className="pm__leg" d="M60 308v68M140 308v68M440 308v68M530 308v68" />

      {/* the belt: its top runs back into the depth; slats move with it */}
      <path className="pm__belt" d={`M0 ${BELT_Y}H600l${bx} ${by}H${bx}z`} />
      <g className="pm__belt-slats">
        <path className="pm__slat" d={Array.from({ length: 26 }, (_, k) => `M${k * 28 - 56} ${BELT_Y}l${bx} ${by}`).join('')} />
      </g>
      <rect className="pm__belt-edge" x="0" y={BELT_Y} width="600" height="8" />
      <circle className="pm__end" cx="8" cy={BELT_Y + 4} r="7" />

      {/* blank sheets riding in (behind the press's front) */}
      <g clipPath="url(#pm-in)">
        <g transform={`translate(0 ${BELT_Y})`}>
          <Strip start={-120} make={() => Sheet} className="pm__strip--in" />
        </g>
      </g>

      {/* the housing: top, right side (open where the belt comes out), front */}
      <path className="pm__top" d={`M${H.x1} ${H.top}H${H.x2}l${hx} ${hy}H${H.x1 + hx}z`} />
      <path className="pm__side" d={`M${H.x2} ${H.top}l${hx} ${hy}V${BELT_Y + hy - 4}l${-hx} ${-hy}z`} />
      <path className="pm__side" d={`M${H.x2} ${BELT_Y + 8}l${hx} ${hy}V${H.bottom + hy}l${-hx} ${-hy}z`} />
      <rect className="pm__front" x={H.x1} y={H.top} width={H.x2 - H.x1} height={H.bottom - H.top} />
      <rect className="pm__plinth" x={H.x1 - 8} y={H.bottom} width={H.x2 - H.x1 + 16} height="10" />

      {/* the hood: a red stripe and the running lights */}
      <rect className="pm__hood" x={H.x1} y={H.top} width={H.x2 - H.x1} height="22" />
      <rect className="pm__stripe" x={H.x1 + 14} y={H.top + 9} width="110" height="4" />
      <circle className="pm__led" cx={H.x2 - 30} cy={H.top + 11} r="3.2" />
      <circle className="pm__led pm__led--off" cx={H.x2 - 18} cy={H.top + 11} r="3.2" />

      <g transform={`translate(${PX} 0)`}>
      {/* the window onto the cylinders */}
      <rect className="pm__window" x="194" y="98" width="146" height="196" rx="6" />
      <g clipPath="url(#pm-window)">
        {/* the ink fountain, feeding the first roller */}
        <path className="pm__fountain" d="M296 100h40v10l-8 8h-32z" />
        <path className="pm__ink" d="M300 104h32" />
        {CYLINDERS.map((c, i) => {
          const spokes = [0, 60, 120].map((a) => {
            const rad = (a * Math.PI) / 180
            const ex = Math.cos(rad) * (c.r - 3)
            const ey = Math.sin(rad) * (c.r - 3)
            return `M${c.cx - ex} ${c.cy - ey}L${c.cx + ex} ${c.cy + ey}`
          })
          return (
            <g key={i}>
              <circle className="pm__cyl" cx={c.cx} cy={c.cy} r={c.r} fill={`url(#pm-${c.tone})`} />
              <g
                className={`pm__rot ${c.dir < 0 ? 'pm__rot--back' : ''}`}
                style={{ transformOrigin: `${c.cx}px ${c.cy}px`, '--t': `${c.t}s` }}
              >
                <path className={c.r > 12 ? 'pm__groove' : 'pm__groove pm__groove--fine'} d={spokes.join('')} />
              </g>
              {c.r > 12 && <circle className="pm__hub" cx={c.cx} cy={c.cy} r="6" />}
            </g>
          )
        })}
        {/* the nip: where the sheet meets the impression cylinder */}
        <rect className="pm__nip" x="194" y="292" width="146" height="4" />
      </g>
      <rect className="pm__window-rim" x="194" y="98" width="146" height="196" rx="6" />

      {/* the maker's plate */}
      <rect className="pm__plate" x="226" y="304" width="80" height="22" />
      <svg x="236" y="306" width="60" height="18" viewBox="380 1270 4450 2400" fillRule="evenodd" clipRule="evenodd">
        <path className="pm__print-shadow" d={LOGO_SHADOW} />
        <path className="pm__print-red" d={LOGO_MARK} />
      </svg>
      </g>

      {/* printed work riding out */}
      <g clipPath="url(#pm-out)">
        <g transform={`translate(0 ${BELT_Y})`}>
          <Strip start={200} make={(k) => OUT[k % OUT.length]} className="pm__strip--out" />
        </g>
      </g>
    </svg>
  )
}
