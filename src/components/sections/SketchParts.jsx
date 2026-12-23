/**
 * The parts the merchandise sketches are drawn from (MerchDoodles.jsx in the
 * margins, MerchClusters.jsx in the hero): oblique boxes and cylinders, "3D
 * in 2D", with a lit top, a plain front and a pencil-hatched side, and the
 * Profile wordmark to put on them. Colours come from .sk-ink (divisions.css).
 */

// Oblique projection: one unit of depth goes this far right and up.
const DX = 0.62
const DY = -0.42

// An oblique box standing on y (front face from x to x + w, h tall, d deep).
export function Box({ x = 0, y = 0, w, h, d, children }) {
  const dx = d * DX
  const dy = d * DY
  const t = y - h
  return (
    <>
      <path className="sk-top" d={`M${x} ${t}l${dx} ${dy}h${w}l${-dx} ${-dy}z`} />
      <path className="sk-side" d={`M${x + w} ${t}l${dx} ${dy}v${h}l${-dx} ${-dy}z`} />
      <path className="sk-front" d={`M${x} ${t}h${w}v${h}h${-w}z`} />
      {children}
    </>
  )
}

// A (possibly tapered) upright cylinder: r1 at the top, r2 at the base on y.
// The right side is shaded with pencil strokes that follow the curve.
export function Cyl({ cx, y = 0, h, r1, r2 = r1, lid = true }) {
  const e1 = r1 * 0.32
  const e2 = r2 * 0.32
  const t = y - h
  const shade = [0.42, 0.58, 0.72, 0.84, 0.94].map((f) => {
    const k = Math.sqrt(1 - f * f)
    return `M${cx + r1 * f} ${t + e1 * k}L${cx + r2 * f} ${y + e2 * k}`
  })
  return (
    <>
      <path
        className="sk-front"
        d={`M${cx - r1} ${t}L${cx - r2} ${y}A${r2} ${e2} 0 0 0 ${cx + r2} ${y}L${cx + r1} ${t}A${r1} ${e1} 0 0 1 ${cx - r1} ${t}z`}
      />
      <path className="sk-shade" d={shade.join('')} />
      {lid && <ellipse className="sk-top" cx={cx} cy={t} rx={r1} ry={e1} />}
    </>
  )
}

// The Profile wordmark (the logo without its tagline), w wide, centred on x, y.
export const Logo = ({ x, y, w = 22 }) => (
  <use href="#sk-profile" className="sk-logo" x={x - w / 2} y={y - w / 4} width={w} height={w / 2} />
)

// Moves what it holds d units back in depth (behind the thing in front).
export function Thick({ d, children }) {
  return <g transform={`translate(${d * DX} ${d * DY})`}>{children}</g>
}

// The Profile wordmark printed on the top face of a box: (x, y) is the box's
// front-left top corner, d its depth; u and v place the logo's centre across
// the face and back from its front edge.
export function TopLogo({ x, y, d, u, v, w = 26 }) {
  const bx = x + d * DX
  const by = y + d * DY
  const lv = d - v // from the back edge
  return (
    <g transform={`matrix(1 0 ${-DX} ${-DY} ${bx} ${by})`}>
      <use href="#sk-profile" className="sk-logo" x={u - w / 2} y={lv - w / 4} width={w} height={w / 2} />
    </g>
  )
}
