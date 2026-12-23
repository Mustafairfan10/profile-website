import { imageSrc, imageSrcSet } from '../../lib/images'

/**
 * The hero reel: one full-bleed photograph per business, cross-fading with a
 * slow push-in. It is decoration for sighted visitors; the bar under the
 * hero names the same businesses and drives it, so the reel is hidden from
 * screen readers. Only the first frame loads up front; the rest load once
 * it has arrived, so the first screen stays fast.
 */
const REEL = {
  print: 'press-orange',
  facilities: 'cleaners',
  spaces: 'reception-green',
  merch: 'giftbox-black',
  events: 'stage-lights',
}

export default function HeroReel({ divisions, active, armed, onFirstLoad }) {
  return (
    <div className="reel" aria-hidden="true">
      {divisions.map((d, i) => {
        const name = REEL[d.id] || d.image
        const load = i === 0 || armed
        return (
          <img
            key={d.id}
            className={`reel__img${i === active ? ' is-on' : ''}`}
            src={load ? imageSrc(name) : undefined}
            srcSet={load ? imageSrcSet(name) : undefined}
            sizes="100vw"
            alt=""
            width="1400"
            height="933"
            decoding="async"
            {...(i === 0 ? { fetchPriority: 'high', onLoad: onFirstLoad } : {})}
          />
        )
      })}
    </div>
  )
}
