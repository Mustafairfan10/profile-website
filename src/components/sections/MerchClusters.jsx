import { Link } from 'react-router'
import { Reveal } from '../ui/UI'
import { categoryBySlug } from '../../data/catalogue'
import { Box, Cyl, Logo, Thick, TopLogo } from './SketchParts'

/**
 * Merchandise hero, right-hand side: three small groups of pencil sketches,
 * one per range, each carrying the Profile logo and a hang tag with its name,
 * and each opening that range on the Products page. Same drawing as the margin
 * sketches (SketchParts.jsx); laid out in divisions.css ("the gift shelf").
 */

const GIFTS = (
  <svg className="cluster__art sk-ink" viewBox="-10 -96 192 112" aria-hidden="true" focusable="false">
    <path className="sk-ground" d="M-6 2.5h184M6 5.5h160" />
    {/* The big box and its lid, ribbon over both, a bow on top. */}
    <Box w={74} h={50} d={40}>
      <path className="sk-red" d="M34 -50v50M40 -50v50" />
      <Logo x={17} y={-25} w={24} />
    </Box>
    <Box x={-3} y={-50} w={80} h={12} d={44}>
      <path className="sk-red" d="M34 -62v12M40 -62v12M34 -62l27.3 -18.5M40 -62l27.3 -18.5" />
      <path className="sk-red" d="M50.6 -71.2c-10-14-25-10-16 0zM50.6 -71.2c5-16 21-13 12-1z" />
    </Box>
    {/* A smaller box beside it. */}
    <Box x={104} w={44} h={30} d={28}>
      <path className="sk-red" d="M124 -30v30M128 -30v30" />
    </Box>
    <Box x={102} y={-30} w={48} h={8} d={30}>
      <path className="sk-red" d="M124 -38v8M128 -38v8M124 -38l18.6 -12.6M128 -38l18.6 -12.6" />
    </Box>
    {/* An executive gift card leaning in front of them. */}
    <path className="sk-side" d="M106 4l3 -2 8 -34 -3 2z" />
    <path className="sk-front" d="M70 4h36l8 -34H78z" />
    <path className="sk-line" d="M78 -24h28" />
    <Logo x={92} y={-12} w={24} />
  </svg>
)

const NOTEBOOKS = (
  <svg className="cluster__art sk-ink" viewBox="-10 -86 178 100" aria-hidden="true" focusable="false">
    <path className="sk-ground" d="M-6 2.5h170M6 5.5h146" />
    {/* A stack of three, the pages hatched along the side. */}
    <Box w={84} h={9} d={56}>
      <path className="sk-line" d="M7 -9v9" />
    </Box>
    <Box x={4} y={-9} w={80} h={9} d={52}>
      <path className="sk-line" d="M11 -18v9" />
      <path className="sk-red" d="M60 -9v11l2.5-2.5 2.5 2.5V-9" />
    </Box>
    <Box x={1} y={-18} w={84} h={10} d={54}>
      <path className="sk-line" d="M8 -28v10" />
      <path className="sk-red" d="M74 -28l33.5 -22.7M74 -28v10" />
      <TopLogo x={1} y={-28} d={54} u={34} v={27} w={32} />
    </Box>
    {/* A diary standing beside them. */}
    <Box x={112} w={42} h={70} d={12}>
      <path className="sk-line" d="M118 -70v70" />
      <path className="sk-red" d="M146 -70v70" />
      <Logo x={131} y={-44} w={24} />
    </Box>
  </svg>
)

const DESK = (
  <svg className="cluster__art sk-ink" viewBox="-10 -100 150 122" aria-hidden="true" focusable="false">
    <path className="sk-ground" d="M-6 14.5h142M4 17.5h120" />
    {/* Pens standing in a cup. */}
    <path className="sk-pen" d="M20 -44L11 -84M36 -44l10 -38" />
    <path className="sk-pen" d="M28 -44V-90" />
    <path className="sk-pen sk-pen--red" d="M28 -82V-90M11.8 -80.5L11 -84M45 -78l1-4" />
    <Cyl cx={28} h={46} r1={21} r2={19} />
    <ellipse className="sk-hollow" cx={28} cy={-46} rx={17} ry={4.4} />
    <Logo x={25} y={-22} w={26} />
    {/* Business cards in a holder. */}
    <Thick d={10}>
      <Box x={72} y={-4} w={40} h={26} d={3}>
        <Logo x={92} y={-19} w={20} />
      </Box>
    </Thick>
    <Box x={66} w={50} h={12} d={20} />
    {/* A pen lying in front. */}
    <Box x={26} y={12} w={78} h={4.5} d={5}>
      <path className="sk-line" d="M44 7.5v4.5M30 5h12" />
    </Box>
    <path className="sk-line" d="M104 7.5l9 2.2-9 2.3" />
  </svg>
)

const CLUSTERS = [
  { slug: 'gift-boxes', art: GIFTS },
  { slug: 'notebooks-diaries', art: NOTEBOOKS },
  { slug: 'pens-desk', art: DESK },
]

export default function MerchClusters() {
  return (
    <ul className="clusters">
      {CLUSTERS.map(({ slug, art }, i) => (
        <Reveal as="li" key={slug} delay={160 + i * 120} className={`clusters__item clusters__item--${i + 1}`}>
          <Link to={`/products/${slug}`} className="cluster">
            {art}
            <span className="shelf__tag">{categoryBySlug(slug)?.name}</span>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}
