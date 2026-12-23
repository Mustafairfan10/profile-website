import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router'
import Icon from '../ui/Icon'
import { DIVISIONS, divisionById, divisionPath } from '../../data/divisions'
import { imageSrc, imageSrcSet } from '../../lib/images'

/**
 * The home hero's right side: a tilted wall of cards in three columns,
 * drifting slowly, the middle one against the other two. Photographs of
 * real work from each division, each captioned with what it is (on a navy
 * tab, or for some a red banner), are set
 * among cards that name the five divisions (navy, white or red). Every card
 * leads to its division.
 *
 * The wall is a picture, so it is hidden from screen readers and kept out
 * of the tab order; the same five divisions are listed as links beside it
 * (Home.jsx). Each column is set twice so it loops without a seam; it holds
 * still under reduced motion and stops while off screen.
 */

const ROMAN = ['I', 'II', 'III', 'IV', 'V']

// A photo: [division id, index into its offers, 'red' for a red banner].
// A division card: its id.
const COLUMNS = [
  [['print', 0], 'spaces', ['merch', 0, 'red'], ['events', 0], 'facilities', ['print', 1, 'red']],
  ['print', ['spaces', 0], ['facilities', 0, 'red'], 'events', ['merch', 3], ['spaces', 1]],
  [['events', 2, 'red'], 'merch', ['print', 2], ['facilities', 1], ['merch', 5, 'red'], ['events', 1]],
]

// Division cards take turns at the three grounds.
const TONE = { print: 'navy', spaces: 'white', merch: 'red', events: 'navy', facilities: 'white' }

function Card({ item, tall }) {
  if (typeof item === 'string') {
    const d = divisionById(item)
    const n = DIVISIONS.indexOf(d)
    return (
      <Link to={divisionPath(d)} className={`wall__card wall__card--div wall__card--${TONE[item]}`} tabIndex={-1}>
        <span className="wall__n">{ROMAN[n]}</span>
        <span className="wall__label">{d.label}</span>
        <span className="wall__short">{d.short}</span>
        <Icon name="arrow" size={16} className="wall__go" />
      </Link>
    )
  }
  const [id, k, banner] = item
  const d = divisionById(id)
  const offer = d.offers[k]
  return (
    <Link to={divisionPath(d)} className={`wall__card wall__card--photo ${tall ? 'is-tall' : ''}`} tabIndex={-1}>
      <img src={imageSrc(offer.image)} srcSet={imageSrcSet(offer.image)} sizes="240px" alt="" decoding="async" draggable="false" />
      <span className={`wall__tag ${banner ? 'wall__tag--red' : ''}`}>{offer.name}</span>
    </Link>
  )
}

export default function HeroWall() {
  const ref = useRef(null)
  const [away, setAway] = useState(false)

  // Off screen, the columns stop: no work for a wall no one can see.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`wall ${away ? 'is-away' : ''}`} aria-hidden="true">
      <div className="wall__tilt">
        {COLUMNS.map((col, c) => (
          <div key={c} className={`wall__col wall__col--${c + 1}`}>
            <div className="wall__track">
              {[0, 1].map((copy) => (
                <div key={copy} className="wall__set">
                  {col.map((item, i) => (
                    <Card key={i} item={item} tall={(i + c) % 2 === 0} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
