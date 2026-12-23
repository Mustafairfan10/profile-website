/**
 * Sketch icons: the house's small illustrations, drawn like the merchandise
 * sketches (SketchParts.jsx) at icon size. Each is a little object in oblique
 * "3D in 2D": a white face, a lit top or side, a fine steel outline and one
 * red accent. White faces read on paper and on navy alike, so one set serves
 * the whole site. Colours come from .ski (components.css).
 *
 * Grid: 32 × 32. Classes: f (face), t (lit top or side), r (red stroke),
 * rf (red fill), l (detail line).
 */
const ART = {
  // Printing: a closed book standing, its page edges on the side, a red ribbon.
  book: (
    <>
      <path className="t" d="M22 5l4-3v22l-4 3z" />
      <path className="l" d="M23.3 7.5l1.4-1M23.3 11.5l1.4-1M23.3 15.5l1.4-1M23.3 19.5l1.4-1" />
      <path className="t" d="M7 5l4-3h15l-4 3z" />
      <path className="f" d="M7 5h15v22H7z" />
      <path className="l" d="M10 5v22" />
      <path className="l" d="M13 11h6M13 14h4" />
      <path className="rf" d="M17 27v3.5l1.5-1.4 1.5 1.4V27z" />
    </>
  ),
  // Facilities: an office block, lit side, windows, a red band at the roof.
  building: (
    <>
      <path className="t" d="M21 8l5-3v23l-5 2z" />
      <path className="t" d="M8 8l5-3h13l-5 3z" />
      <path className="f" d="M8 8h13v22H8z" />
      <path className="r" d="M8 11h13" />
      <path className="l" d="M11 15h2M16 15h2M11 19h2M16 19h2M11 23h2M16 23h2" />
      <path className="l" d="M13 30v-4h3v4" />
    </>
  ),
  // Architecture: a set square with its cut-out, a red scale along one edge.
  setsquare: (
    <>
      <path className="t" d="M5 27l3-2V5L5 7z" />
      <path className="f" d="M5 7l22 20H5z" />
      <path className="t" d="M10 16l7 7h-7z" />
      <path className="r" d="M5 27h22" />
      <path className="l" d="M8 27v-2M11 27v-2M14 27v-2M17 27v-2M20 27v-2" />
    </>
  ),
  // Merchandise: a gift box, lit lid, red ribbon both ways and a bow.
  gift: (
    <>
      <path className="t" d="M22 13l5-3v15l-5 4z" />
      <path className="t" d="M5 13l5-3h17l-5 3z" />
      <path className="f" d="M5 13h17v16H5z" />
      <path className="r" d="M13.5 13v16M24.5 11.5v16" />
      <path className="r" d="M7.5 11.5h17" />
      <path className="r" d="M16 11c-3-5-8-4-6-1 1 1.5 4 1 6 1 2 0 5 .5 6-1 2-3-3-4-6 1z" />
    </>
  ),
  // Events: a desk calendar, red header, rings, the date marked.
  calendar: (
    <>
      <path className="t" d="M24 9l3-2v18l-3 3z" />
      <path className="f" d="M5 9h19v19H5z" />
      <path className="rf" d="M5 9h19v5H5z" />
      <path className="l" d="M10 6.5v4.5M19 6.5v4.5" />
      <path className="l" d="M9 18h2M14 18h2M19 18h1M9 22h2M19 22h1" />
      <path className="r" d="M13 22.6c1-1.2 3-1.2 3.4 0 .3 1-1.4 1.8-3.4 1-1-.5-.8-1.6 0-1.9" />
    </>
  ),
}

export default function Sketch({ name, size = 24, className = '' }) {
  const art = ART[name]
  if (!art) return null
  return (
    <svg className={`ski ${className}`} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {art}
    </svg>
  )
}
