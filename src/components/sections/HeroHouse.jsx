import { Link } from 'react-router'
import { LOGO_MARK } from '../brand/logoPaths'
import { DIVISIONS, divisionPath } from '../../data/divisions'

/**
 * The home hero's drawing: "under one roof", literally. A house in cutaway,
 * drawn in the house's pen (navy ink, white faces, red accents, silver
 * hatching), with one room for each business, all of them at work:
 *   attic          V   Events: a stage under swinging spotlights
 *   upper floor    I   Printing: a press turning out sheets
 *                  III Architecture: a drafting table, a plan drawing itself
 *   ground floor   IV  Merchandise: shelves of branded goods, a steaming mug
 *                  II  Facilities: a mop at work, a ladder, the light coming on
 * with the front door in the middle. Every room is a link to its business;
 * hovering or focusing one outlines it in red. Motion is in pages.css (.hh).
 */

const byId = Object.fromEntries(DIVISIONS.map((d, i) => [d.id, { d, n: ['I', 'II', 'III', 'IV', 'V'][i] }]))

// A room: its outline (the hit area), its plaque, and what happens inside.
function Room({ id, shape, plaque, children }) {
  const { d, n } = byId[id]
  return (
    <Link to={divisionPath(d)} className="hh__room" aria-label={`${d.label}: step inside`}>
      {shape}
      {children}
      <g className="hh__plaque" transform={`translate(${plaque[0]} ${plaque[1]})`}>
        <rect width={plaque[2]} height="22" />
        <text x="9" y="15" className="hh__n">{n}</text>
        <text x={n.length * 7 + 16} y="15" className="hh__label">{d.label}</text>
      </g>
    </Link>
  )
}

export default function HeroHouse() {
  return (
    <svg className="hh" viewBox="0 0 760 600" role="group" aria-label="Profile's house: one room for each of our five businesses">
      <defs>
        <pattern id="hh-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" className="hh__gridline" />
        </pattern>
        <pattern id="hh-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0v6" className="hh__hatchline" />
        </pattern>
        <radialGradient id="hh-fade" cx="50%" cy="46%" r="58%">
          <stop offset="0.55" className="hh__fadestop" />
          <stop offset="1" className="hh__fadestop hh__fadestop--out" />
        </radialGradient>
        <mask id="hh-sky">
          <rect width="760" height="600" fill="url(#hh-fade)" />
        </mask>
      </defs>

      {/* the sky: a blueprint grid, clouds, a paper plane, a few birds */}
      <rect className="hh__sky" width="760" height="600" fill="url(#hh-grid)" mask="url(#hh-sky)" />
      <g className="hh__cloud" aria-hidden="true">
        <path d="M40 120c-2-14 18-20 26-10 4-16 30-16 34 0 14-4 24 10 14 18H46c-8 0-10-6-6-8z" />
      </g>
      <g className="hh__cloud hh__cloud--b" aria-hidden="true">
        <path d="M640 64c-2-12 16-18 24-8 4-14 26-14 30 0 12-4 20 8 12 16h-60c-8 0-10-6-6-8z" />
      </g>
      <path className="hh__birds" aria-hidden="true" d="M120 60q6-6 12 0q6-6 12 0M160 44q5-5 10 0q5-5 10 0M690 150q5-5 10 0q5-5 10 0" />
      <g className="hh__plane" aria-hidden="true">
        <path className="hh__trail" d="M8 210c40-30 80 10 120-20" />
        <path className="hh__paper" d="M128 190l26-8-14 22-3-9z M137 195l17-13" />
      </g>

      {/* the chimney, smoking */}
      <rect className="hh__navy" x="560" y="72" width="34" height="74" />
      <rect className="hh__redfill" x="556" y="66" width="42" height="8" />
      <g className="hh__smoke" aria-hidden="true">
        <circle cx="577" cy="56" r="7" />
        <circle cx="584" cy="40" r="9" />
        <circle cx="574" cy="22" r="11" />
      </g>

      {/* the ground, a red line, with tufts of grass */}
      <path className="hh__ground" d="M0 560h760" />
      <path className="hh__grass" aria-hidden="true" d="M14 560l4-10 3 10M30 560l3-8 4 8M716 560l4-10 3 10M734 560l3-8 4 8" />

      {/* the building: walls, floors and dividing walls */}
      <rect className="hh__wall" x="60" y="232" width="640" height="328" />
      <rect className="hh__wall hh__wall--back" x="64" y="236" width="632" height="160" />

      {/* ---------- I Printing: the press room ---------- */}
      <Room
        id="print"
        plaque={[74, 246, 176]}
        shape={<rect className="hh__hit" x="64" y="236" width="316" height="160" />}
      >
        {/* finished prints pinned on the wall */}
        <rect className="hh__face" x="300" y="252" width="30" height="38" />
        <rect className="hh__face" x="338" y="256" width="30" height="38" />
        <path className="hh__redline" d="M306 262h18M344 266h18" />
        <path className="hh__thin" d="M306 270h14M306 276h16M344 274h14M344 280h16" />
        {/* the feed table and its stack of blank sheets */}
        <path className="hh__ink" d="M82 346l34-6v44" />
        <path className="hh__face" d="M84 338h30v8H84z" />
        {/* the press */}
        <rect className="hh__face" x="114" y="300" width="166" height="86" />
        <rect className="hh__side" x="114" y="300" width="14" height="86" />
        <rect className="hh__redfill" x="142" y="292" width="108" height="9" />
        <rect className="hh__navy" x="108" y="384" width="178" height="10" />
        <g className="hh__roller">
          <circle cx="160" cy="322" r="14" />
          <path d="M160 310v24M148 322h24" />
        </g>
        <g className="hh__roller hh__roller--back">
          <circle cx="196" cy="322" r="14" />
          <path d="M196 310v24M184 322h24" />
        </g>
        <g className="hh__roller">
          <circle cx="232" cy="322" r="14" />
          <path d="M232 310v24M220 322h24" />
        </g>
        <g className="hh__roller hh__roller--back">
          <circle cx="196" cy="352" r="14" />
          <path d="M196 340v24M184 352h24" />
        </g>
        <rect className="hh__navy" x="258" y="310" width="14" height="22" />
        <circle className="hh__led" cx="265" cy="317" r="3" />
        {/* the delivery: a printed sheet slides out onto the pile */}
        <path className="hh__face" d="M286 380h60v6h-60z" />
        <path className="hh__face" d="M288 374h58v6h-58z" />
        <g className="hh__sheet">
          <rect className="hh__face" x="272" y="366" width="56" height="6" />
          <path className="hh__redline" d="M282 369h20" />
        </g>
      </Room>

      {/* ---------- III Architecture: the drawing room ---------- */}
      <Room
        id="spaces"
        plaque={[392, 246, 196]}
        shape={<rect className="hh__hit" x="380" y="236" width="316" height="160" />}
      >
        {/* the window */}
        <rect className="hh__face" x="610" y="258" width="66" height="58" />
        <path className="hh__thin" d="M643 258v58M610 287h66" />
        <path className="hh__silver" d="M616 300l12-12M650 270l16-8" />
        {/* the drafting table, its board tilted, a plan drawing itself */}
        <path className="hh__face" d="M436 304l128-22 14 40-128 22z" />
        <path className="hh__plan" d="M462 318l28-5v-14l14-10 14 6v14l28-5M490 313l28-5" />
        <path className="hh__ink" d="M452 344l-8 48M568 322l8 70M448 372l124-14" />
        {/* the lamp, red shade over the board */}
        <path className="hh__ink" d="M578 300l10-36-38-8" />
        <path className="hh__redfill" d="M540 252l20 4-6 16-22-6z" />
        <path className="hh__glow" d="M538 270l-14 34 40-6 -10-28z" />
        {/* a set square on the wall, a stool, a plant */}
        <path className="hh__face" d="M410 270v40h34z" />
        <path className="hh__ink" d="M500 392v-24h24v24M496 368h32" />
        <path className="hh__face" d="M650 372h22l-4 20h-14z" />
        <g className="hh__leaf">
          <path className="hh__ink" d="M661 372c-2-16-14-20-18-30M661 372c2-14 12-18 14-28M661 372v-34" />
        </g>
      </Room>

      {/* ---------- IV Merchandise: the store room ---------- */}
      <Room
        id="merch"
        plaque={[74, 406, 196]}
        shape={<rect className="hh__hit" x="64" y="396" width="236" height="164" />}
      >
        <path className="hh__shelf" d="M72 474h220M72 524h220" />
        {/* top shelf: a mug that steams, a gift box, a cap, a notebook */}
        <path className="hh__face" d="M84 448h24v26H84z" />
        <path className="hh__redline" d="M84 458h24" />
        <path className="hh__ink" d="M108 454c8 0 8 12 0 12" />
        <path className="hh__steam" d="M92 442c-4-6 4-8 0-14M100 442c-4-6 4-8 0-14" />
        <path className="hh__face" d="M128 444h38v30h-38z" />
        <path className="hh__side" d="M128 444h38v8h-38z" />
        <path className="hh__redline" d="M147 444v30M128 458h38" />
        <path className="hh__redline" d="M147 444c-6-10-16-6-10 0M147 444c6-10 16-6 10 0" />
        <path className="hh__face" d="M184 474c0-16 10-22 22-22s22 6 22 22zM206 474h22" />
        <path className="hh__redline" d="M186 466h40" />
        <path className="hh__face" d="M246 440h28v34h-28z" />
        <path className="hh__side" d="M246 440h6v34h-6z" />
        {/* bottom shelf: a tote, a bottle, a folded shirt */}
        <path className="hh__face" d="M84 498h36l-4 26H88z" />
        <path className="hh__ink" d="M92 498c0-12 20-12 20 0" />
        <path className="hh__face" d="M140 490h14v34h-14z M143 484h8v6h-8z" />
        <path className="hh__redline" d="M140 504h14" />
        <path className="hh__face" d="M176 506h52v18h-52z" />
        <path className="hh__redline" d="M176 512h52" />
        <path className="hh__face" d="M244 500h40v24h-40z" />
        <path className="hh__thin" d="M250 508h28M250 514h20" />
        {/* a parcel on the floor, sealed in red */}
        <path className="hh__face" d="M90 538h44v20H90z" />
        <path className="hh__redline" d="M112 538v20" />
      </Room>

      {/* ---------- II Facilities: the caretaker's corner ---------- */}
      <Room
        id="facilities"
        plaque={[472, 406, 184]}
        shape={<rect className="hh__hit" x="460" y="396" width="236" height="164" />}
      >
        {/* the light, coming on */}
        <path className="hh__ink" d="M640 400v26" />
        <circle className="hh__bulb" cx="640" cy="432" r="7" />
        <circle className="hh__halo" cx="640" cy="432" r="16" />
        {/* the ladder up to it */}
        <path className="hh__ink" d="M606 558l20-110M636 558l20-110M610 536h28M614 514h28M618 492h28M622 470h28" />
        {/* the mop at work in its red bucket */}
        <g className="hh__mop">
          <path className="hh__ink" d="M520 540l18-90" />
          <path className="hh__face" d="M512 538h18l-4 10h-12z" />
        </g>
        <path className="hh__redfill" d="M500 530h40l-5 28h-30z" />
        <path className="hh__ink" d="M504 530c0-10 32-10 32 0" />
        {/* a wet floor sign, a toolbox, a plant */}
        <path className="hh__face" d="M556 558l12-34 12 34M562 540h12" />
        <path className="hh__redline" d="M562 548h12" />
        <path className="hh__face" d="M660 534h28v24h-28z" />
        <path className="hh__ink" d="M668 534v-6h12v6" />
        <path className="hh__redline" d="M660 544h28" />
      </Room>

      {/* ---------- the front door, between the two ground-floor rooms ---------- */}
      <g className="hh__entrance" aria-hidden="true">
        <rect className="hh__face" x="300" y="396" width="160" height="164" />
        <svg x="334" y="404" width="92" height="50" viewBox="380 1270 4450 2400" fillRule="evenodd" clipRule="evenodd">
          <path className="hh__logo" d={LOGO_MARK} />
        </svg>
        <path className="hh__face" d="M344 470a36 18 0 0 1 72 0z" />
        <path className="hh__thin" d="M380 452v18M362 456l6 14M398 456l-6 14" />
        <rect className="hh__navy" x="344" y="470" width="72" height="84" />
        <path className="hh__silver" d="M380 472v82" />
        <path className="hh__redline hh__handle" d="M374 512v10M386 512v10" />
        <rect className="hh__face" x="334" y="554" width="92" height="6" />
        <circle className="hh__lamp" cx="326" cy="486" r="5" />
        <circle className="hh__lamp" cx="434" cy="486" r="5" />
        <path className="hh__ink" d="M326 492v10M434 492v10" />
      </g>

      {/* the floor between the storeys, and the walls between the rooms */}
      <path className="hh__floor" d="M60 396h640" />
      <path className="hh__ink hh__divide" d="M380 236v160M300 396v164M460 396v164" />

      {/* ---------- the roof, and V Events in the attic under it ---------- */}
      <path className="hh__navy" d="M22 242L380 28l358 214h-44L380 72 66 242z" />
      <path className="hh__roofhatch" d="M66 242L380 72l314 170" />
      <Room
        id="events"
        plaque={[142, 206, 176]}
        shape={<path className="hh__hit hh__attic" d="M78 232L380 78l302 154z" />}
      >
        {/* the rafters the lights hang from */}
        <path className="hh__thin" d="M300 120v18M460 120v18M300 120h160" />
        {/* the backdrop, with the logo, and the stage */}
        <rect className="hh__face" x="330" y="138" width="100" height="56" />
        <svg x="350" y="148" width="60" height="32" viewBox="380 1270 4450 2400" fillRule="evenodd" clipRule="evenodd">
          <path className="hh__logo" d={LOGO_MARK} />
        </svg>
        <rect className="hh__face" x="306" y="200" width="148" height="18" />
        <path className="hh__redline" d="M306 200h148" />
        <path className="hh__ink" d="M380 200v-22M374 178h12" />
        {/* the spotlights, swinging */}
        <g className="hh__spot">
          <path className="hh__beam" d="M300 140l-26 60h52z" />
          <path className="hh__navy" d="M294 136h12v8h-12z" />
        </g>
        <g className="hh__spot hh__spot--b">
          <path className="hh__beam" d="M460 140l-26 60h52z" />
          <path className="hh__navy" d="M454 136h12v8h-12z" />
        </g>
        {/* the audience */}
        <path className="hh__crowd" d="M478 226a7 7 0 0 1 14 0zM498 226a7 7 0 0 1 14 0zM518 226a7 7 0 0 1 14 0zM538 226a7 7 0 0 1 14 0zM558 226a7 7 0 0 1 14 0zM488 232a7 7 0 0 1 14 0zM508 232a7 7 0 0 1 14 0zM528 232a7 7 0 0 1 14 0zM548 232a7 7 0 0 1 14 0z" />
      </Room>
      <path className="hh__ridge" d="M22 242L380 28l358 214" />
    </svg>
  )
}
