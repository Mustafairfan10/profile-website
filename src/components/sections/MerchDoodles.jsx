import { useEffect } from 'react'
import { LOGO_MARK } from '../brand/logoPaths'
import { useInView } from '../../lib/hooks'
import { Box, Cyl, Logo, Thick } from './SketchParts'

/**
 * Merchandise page: static pencil sketches of things we brand (mugs, cups,
 * tumblers, shirts, hoodies, caps, diaries, pens, bottles, welcome kits and
 * more), each carrying the Profile logo, in the margins left and right of the page, met
 * one by one while scrolling. Drawn "3D in 2D": each piece is an oblique solid
 * with a lit top, a plain front and a pencil-hatched side. Navy pencil on
 * light grounds, silver on navy (dark). Placed per section from Division.jsx
 * (VIBES.merch.doodles); styles in divisions.css ("Merchandise: margin
 * sketches"). Purely decorative: hidden from assistive tech, never clickable.
 */

/* The pieces, each standing on y = 0 from x = 0: w is its width, top how
   far up it reaches (both in drawing units, for the frame round it). */
const PIECES = {
  mug: {
    w: 66,
    top: 46,
    draw: (
      <>
        <path className="sk-line" d="M44 -28c15 0 15 20 0 20" />
        <path className="sk-line" d="M44 -23c8 0 8 10 0 10" />
        <Cyl cx={24} h={36} r1={21} />
        <ellipse className="sk-hollow" cx={24} cy={-36} rx={17} ry={4.6} />
        <path className="sk-steam" d="M16 -44c-4-5 4-7 0-12M25 -46c-4-5 4-7 0-12M34 -44c-4-5 4-7 0-12" />
        <Logo x={20} y={-15} w={28} />
      </>
    ),
  },
  cup: {
    w: 44,
    top: 66,
    draw: (
      <>
        <Cyl cx={18} h={52} r1={17} r2={12} lid={false} />
        <path className="sk-red" d="M2.6 -36h30.8M4.4 -18h27.2" />
        <Logo x={18} y={-27} w={22} />
        <Cyl cx={18} y={-52} h={6} r1={15} r2={19} />
      </>
    ),
  },
  tumbler: {
    w: 40,
    top: 76,
    draw: (
      <>
        <Cyl cx={16} h={60} r1={13} r2={12} lid={false} />
        <Cyl cx={16} y={-60} h={9} r1={14} />
        <Logo x={14} y={-30} w={19} />
      </>
    ),
  },
  gift: {
    w: 86,
    top: 72,
    draw: (
      <>
        <Box w={56} h={38} d={36}>
          <path className="sk-red" d="M25 -38v38M31 -38v38" />
          <Logo x={12.5} y={-19} w={18} />
        </Box>
        <Box x={-3} y={-38} w={62} h={10} d={40}>
          <path className="sk-red" d="M25 -48v10M31 -48v10M25 -48l15.5 -10.5M31 -48l15.5 -10.5" />
          <path className="sk-red" d="M38 -53c-8-12-20-8-13 0zM38 -53c4-13 17-11 10-1z" />
        </Box>
      </>
    ),
  },
  notebook: {
    w: 50,
    top: 64,
    draw: (
      <Box w={40} h={58} d={11}>
        <path className="sk-line" d="M6 -58v58" />
        <path className="sk-red" d="M33 -58v58" />
        <Logo x={19.5} y={-36} w={22} />
      </Box>
    ),
  },
  // A polo on a hanger: the shirt cut out with a little thickness behind it.
  shirt: {
    w: 72,
    top: 90,
    float: true,
    draw: (
      <>
        <path className="sk-line" d="M35 -76v-6c0-6 8-6 8-1.5" />
        <Thick d={5}>
          <path className="sk-side" d="M22 -74L8 -68 0 -52l12 6 2-4V0h42v-50l2 4 12-6-8-16-14-6c-2 6-8 9-13 9s-11-3-13-9z" />
        </Thick>
        <path
          className="sk-front"
          d="M22 -74L8 -68 0 -52l12 6 2-4V0h42v-50l2 4 12-6-8-16-14-6c-2 6-8 9-13 9s-11-3-13-9z"
        />
        <path className="sk-top" d="M22 -74l13 12 13-12c-2 6-8 9-13 9s-11-3-13-9z" />
        <path className="sk-line" d="M22 -74l4 10 9 2M48 -74l-4 10-9 2M35 -62v12M3 -57l11 5M67 -57l-11 5" />
        <circle className="sk-line" cx="35" cy="-57" r="0.9" />
        <circle className="sk-line" cx="35" cy="-53" r="0.9" />
        <path className="sk-shade" d="M51.5 -36V-2M54 -40V-2" />
        <Logo x={41} y={-42} w={15} />
      </>
    ),
  },
  // A cap in three-quarter view, peak to the right.
  cap: {
    w: 82,
    top: 40,
    draw: (
      <>
        <path className="sk-front" d="M2 0C2 -38 58 -38 58 0A28 6.5 0 0 1 2 0z" />
        <path className="sk-shade" d="M44 -22c4 5 6 11 7 18M49 -18c3 4 4 9 5 14" />
        <path className="sk-line" d="M30 -29c-7 9-9 19-8 29M30 -29c4 8 8 17 10 25" />
        <ellipse className="sk-top" cx="30" cy="-29" rx="3.2" ry="1.5" />
        <path className="sk-top" d="M36 -4c16-7 40-6 44 1 2 6-18 10-36 7z" />
        <path className="sk-shade" d="M46 4c10 1 22 0 30-3" />
        <Logo x={13} y={-12} w={14} />
      </>
    ),
  },
  // A water bottle: body, shoulder, cap.
  bottle: {
    w: 34,
    top: 80,
    draw: (
      <>
        <Cyl cx={14} h={50} r1={12} lid={false} />
        <Cyl cx={14} y={-50} h={9} r1={7} r2={12} lid={false} />
        <Cyl cx={14} y={-59} h={10} r1={7.5} />
        <Logo x={13} y={-26} w={19} />
      </>
    ),
  },
  // A pen gift set: a slim open box, two pens lying in it.
  penset: {
    w: 86,
    top: 34,
    draw: (
      <>
        <Box w={70} h={9} d={30}>
          <Logo x={35} y={-4.5} w={16} />
        </Box>
        <Thick d={9}>
          <Box x={6} y={-9} w={54} h={3.5} d={3} />
          <path className="sk-red" d="M60 -10.7l7 1.7-7 1.8" />
        </Thick>
        <Thick d={19}>
          <Box x={8} y={-9} w={54} h={3.5} d={3} />
          <path className="sk-line" d="M62 -10.7l7 1.7-7 1.8" />
        </Thick>
      </>
    ),
  },
  // A diary with a strap and a ribbon bookmark.
  diary: {
    w: 56,
    top: 70,
    draw: (
      <Box w={44} h={60} d={14}>
        <path className="sk-line" d="M6 -60v60" />
        <path className="sk-front" d="M34 -36h14v12H34z" />
        <circle className="sk-line" cx="41" cy="-30" r="1.6" />
        <path className="sk-red" d="M20 0v9l2.5 -2.5 2.5 2.5V0" />
        <Logo x={21} y={-44} w={22} />
      </Box>
    ),
  },
  // A welcome kit: an open box with a notebook, bottle and pen standing in it.
  kit: {
    w: 108,
    top: 82,
    draw: (
      <>
        <path className="sk-hollow" d="M0 -30l24.8 -16.8h80l-24.8 16.8z" />
        <Thick d={22}>
          <Box x={8} y={-16} w={26} h={44} d={6}>
            <path className="sk-red" d="M28 -60v44" />
          </Box>
          <Cyl cx={52} y={-16} h={38} r1={8} lid={false} />
          <Cyl cx={52} y={-54} h={8} r1={5} />
          <path className="sk-pen" d="M66 -16l6 -36" />
          <path className="sk-pen sk-pen--red" d="M71 -46l1 -6" />
        </Thick>
        <path className="sk-side" d="M80 -30l24.8 -16.8v30l-24.8 16.8z" />
        <path className="sk-front" d="M0 -30h80v30H0z" />
        <path className="sk-red" d="M0 -30l14 10 12 -10" />
        <Logo x={44} y={-14} w={28} />
      </>
    ),
  },
  // A hoodie, hood up behind the neck, with a little thickness.
  hoodie: {
    w: 72,
    top: 92,
    float: true,
    draw: (
      <>
        <Thick d={5}>
          <path className="sk-side" d="M20 -74L6 -66 0 -20l10 2 4-32V0h42v-50l4 32 10-2-6-46-14-8z" />
        </Thick>
        <path className="sk-top" d="M20 -74c0-17 30-17 30 0-4 8-26 8-30 0z" />
        <path className="sk-front" d="M20 -74L6 -66 0 -20l10 2 4-32V0h42v-50l4 32 10-2-6-46-14-8c-4 8-26 8-30 0z" />
        <path className="sk-line" d="M30 -68v12M40 -68v12M22 -24h26l4 14H18zM14 -6h42M0 -24l10 2M70 -24l-10 2" />
        <Logo x={35} y={-44} w={20} />
      </>
    ),
  },
  // A lanyard and a delegate badge.
  badge: {
    w: 40,
    top: 76,
    float: true,
    draw: (
      <>
        <path className="sk-red" d="M10 -42l-6-30M22 -42l6-30" />
        <Box w={32} h={42} d={4}>
          <path className="sk-line" d="M13 -42v-4h6v4M0 -34h32M7 -27h8v8H7zM19 -25h8M19 -21h6M7 -12h18" />
          <Logo x={16} y={-38} w={12} />
        </Box>
      </>
    ),
  },
  // A tote bag, its back handle showing.
  tote: {
    w: 66,
    top: 76,
    draw: (
      <>
        <path className="sk-line" d="M21 -56c0-20 22-20 22 0" />
        <Box w={50} h={50} d={14}>
          <path className="sk-line" d="M12 -50c0-22 26-22 26 0" />
          <Logo x={25} y={-24} w={30} />
        </Box>
      </>
    ),
  },
}

/* One sketch. side: 'left' or 'right'; x: how far in from that side (a share
   of the section's width), or out in the page margin without it; top or
   bottom: where it sits in the section; tilt: degrees; size: width in px;
   show: the smallest screen it appears on ('md' 1000px, 'lg' 1240px, 'xl'
   1440px; by default 'md' with x and 'xl' in the margin, where it needs the
   room). i: its turn when the section sketches them in. */
function Doodle({ piece, side = 'left', top, bottom, x, tilt = 0, size, show, i = 0 }) {
  const p = PIECES[piece]
  const from = show || (x ? 'md' : 'xl')
  return (
    <svg
      className={`doodle sk-ink doodle--${side} doodle--${from} ${x ? 'doodle--at' : ''}`}
      data-piece={piece}
      viewBox={`-10 ${-p.top - 6} ${p.w + 40} ${p.top + 14}`}
      style={{ top, bottom, '--x': x, '--tilt': `${tilt}deg`, '--size': size && `${size}px`, '--i': i }}
      focusable="false"
    >
      {!p.float && <path className="sk-ground" d={`M-6 2.5h${p.w + 20}M4 5.5h${p.w}`} />}
      {p.draw}
    </svg>
  )
}

/* The sketches of one section. When the section comes into view they are
   sketched in one by one (every line drawn, then the fills), then float
   gently; a hover wiggles one. */
export default function MerchDoodles({ items, dark = false }) {
  const [ref, inView] = useInView()
  // Every line measured as 1, so one dash can draw it in (divisions.css).
  useEffect(() => {
    ref.current?.querySelectorAll('.doodle :is(path, ellipse, circle)').forEach((el) => el.setAttribute('pathLength', '1'))
  }, [ref])
  if (!items?.length) return null
  return (
    <div ref={ref} className={`doodles ${inView ? 'is-in' : ''} ${dark ? 'doodles--dark' : ''}`} aria-hidden="true">
      {items.map((it, i) => (
        <Doodle key={`${it.piece}-${it.side}-${it.top ?? it.bottom}`} i={i} {...it} />
      ))}
    </div>
  )
}

/* The Profile wordmark and the pencil hatching for the shaded sides, light
   and dark. Rendered once per page, before any sketch. */
export function DoodleDefs() {
  return (
    <svg width="0" height="0" className="doodle-defs" aria-hidden="true" focusable="false">
      <defs>
        <symbol id="sk-profile" viewBox="380 1380 4470 2220">
          <path d={LOGO_MARK} fillRule="evenodd" />
        </symbol>
        <pattern id="sk-hatch-light" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <rect className="sk-hatch-ground--light" width="4" height="4" />
          <path className="sk-hatch-line--light" d="M0 0v4" />
        </pattern>
        <pattern id="sk-hatch-dark" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <rect className="sk-hatch-ground--dark" width="4" height="4" />
          <path className="sk-hatch-line--dark" d="M0 0v4" />
        </pattern>
      </defs>
    </svg>
  )
}
