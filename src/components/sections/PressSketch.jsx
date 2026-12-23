/**
 * The About opening's margin drawing: the hand press the business began on,
 * sketched in fine navy ink, with the first printed sheet in red. Each line
 * draws itself on as the page opens (inner.css, .press-sketch).
 */
export default function PressSketch({ className = '' }) {
  return (
    <svg className={`press-sketch ${className}`} viewBox="0 0 440 290" role="img" aria-label="A pen sketch of an old hand printing press" focusable="false">
      {/* the floor */}
      <path className="ps-line ps-faint" pathLength="1" style={{ '--o': 0 }} d="M14 262c60-2 128 1 196-1s150 2 216-1" />

      {/* the press: arched cheeks, crown and finial */}
      <path className="ps-line" pathLength="1" style={{ '--o': 1 }} d="M168 252V112c0-46 104-46 104 0v140" />
      <path className="ps-line ps-thin" pathLength="1" style={{ '--o': 2 }} d="M182 252V118c0-30 76-30 76 0v134" />
      <path className="ps-line" pathLength="1" style={{ '--o': 3 }} d="M220 78v-14m-7 0h14m-7-6a4 4 0 1 0 .1 0" />

      {/* screw, platen and the bar */}
      <path className="ps-line" pathLength="1" style={{ '--o': 4 }} d="M220 92v52M212 104h16M212 118h16" />
      <path className="ps-line" pathLength="1" style={{ '--o': 5 }} d="M190 144h60v12h-60z" />
      <path className="ps-line" pathLength="1" style={{ '--o': 6 }} d="M220 126c34-2 74-10 108-26" />
      <path className="ps-line" pathLength="1" style={{ '--o': 7 }} d="M336 96a8 8 0 1 0 .1 0" />

      {/* bed, rails and legs */}
      <path className="ps-line" pathLength="1" style={{ '--o': 8 }} d="M108 176h236v12H108z" />
      <path className="ps-line ps-thin" pathLength="1" style={{ '--o': 9 }} d="M120 188v64M332 188v64M120 226h212" />

      {/* the tympan, swung open, with the first sheet on it */}
      <path className="ps-line" pathLength="1" style={{ '--o': 10 }} d="M108 176 64 116h62l38 60" />
      <path className="ps-line ps-red" pathLength="1" style={{ '--o': 11 }} d="M80 126h38l28 40h-40z" />
      <path className="ps-line ps-red ps-thin" pathLength="1" style={{ '--o': 12 }} d="M92 136h22M98 146h22M104 156h14" />

      {/* an ink roller on the floor, and a stack of finished sheets */}
      <path className="ps-line ps-thin" pathLength="1" style={{ '--o': 13 }} d="M34 252h44a6 6 0 0 0 0-12H34a6 6 0 0 0 0 12zM78 246h14M92 241v10" />
      <path className="ps-line ps-thin" pathLength="1" style={{ '--o': 14 }} d="M362 256h58M358 248h60M364 240h56" />
      <path className="ps-line ps-red ps-thin" pathLength="1" style={{ '--o': 15 }} d="M360 232h58" />

      {/* a few strokes of movement at the bar */}
      <path className="ps-line ps-faint" pathLength="1" style={{ '--o': 16 }} d="M352 78c8 6 12 14 12 24M362 66c12 10 18 24 16 38" />

      {/* the note in the margin */}
      <path className="ps-line ps-faint" pathLength="1" style={{ '--o': 17 }} d="M294 30c-22 4-40 14-54 30" />
      <path className="ps-line ps-faint" pathLength="1" style={{ '--o': 18 }} d="M246 52l-7 9 11-1" />
      <text className="ps-note" x="300" y="34">the first press, 1988</text>
    </svg>
  )
}
