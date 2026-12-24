import { useEffect, useRef, useState } from 'react'
import Icon from '../components/ui/Icon'
import { PageHero } from '../components/sections/Blocks'
import { Breadcrumb, Section, Seo } from '../components/ui/UI'
import { GALLERY } from '../data/catalogue'
import { DIVISIONS, divisionById } from '../data/divisions'
import { imageSrc, imageSrcSet } from '../lib/images'

/* Every photograph on the site, once: the projects first, then each
   division's services. Each carries its division for the filter. */
const PHOTOS = (() => {
  const seen = new Set()
  const out = []
  const add = (p) => {
    if (!p.image || seen.has(p.image)) return
    seen.add(p.image)
    out.push(p)
  }
  GALLERY.forEach((g) => add({ image: g.image, title: g.title, note: g.client, division: g.division }))
  DIVISIONS.forEach((d) => d.offers.forEach((o) => add({ image: o.image, title: o.name, note: o.examples, division: d.id })))
  return out
})()

const COUNTS = Object.fromEntries(DIVISIONS.map((d) => [d.id, PHOTOS.filter((p) => p.division === d.id).length]))

/* The viewer: one photograph large, with its caption; arrows step through
   the photographs shown, Escape closes (the dialog's own behaviour). */
function Viewer({ photos, index, onIndex, onClose }) {
  const ref = useRef(null)
  const open = index !== null
  const photo = open ? photos[index] : null

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % photos.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + photos.length) % photos.length)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, index, photos.length, onIndex])

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-label={photo ? photo.title : 'Photograph'}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {photo && (
        <figure className="viewer__figure" key={photo.image}>
          <img src={imageSrc(photo.image)} srcSet={imageSrcSet(photo.image)} sizes="(max-width: 900px) 100vw, 80vw" alt={photo.title} />
          <figcaption className="viewer__caption">
            <span className="viewer__title">{photo.title}</span>
            <span className="viewer__note">
              {photo.note}, {divisionById(photo.division)?.label}
            </span>
            <span className="viewer__count">
              {index + 1} of {photos.length}
            </span>
          </figcaption>
        </figure>
      )}
      <button type="button" className="viewer__btn viewer__btn--close" onClick={onClose} aria-label="Close">
        <Icon name="close" size={18} />
      </button>
      <button type="button" className="viewer__btn viewer__btn--prev" onClick={() => onIndex((index - 1 + photos.length) % photos.length)} aria-label="Previous photograph">
        <Icon name="chevron" size={18} />
      </button>
      <button type="button" className="viewer__btn viewer__btn--next" onClick={() => onIndex((index + 1) % photos.length)} aria-label="Next photograph">
        <Icon name="chevron" size={18} />
      </button>
    </dialog>
  )
}

export default function Gallery() {
  const [filter, setFilter] = useState('all')
  const [index, setIndex] = useState(null)
  const shown = filter === 'all' ? PHOTOS : PHOTOS.filter((p) => p.division === filter)

  return (
    <>
      <Seo
        title="Gallery"
        path="/gallery"
        description="Photographs of Profile's work across printing, corporate facility management, interiors, merchandise and events in Islamabad and Rawalpindi."
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]} />
      <PageHero lines={['The gallery.']} sub={`${PHOTOS.length} photographs from our five divisions. Choose one to see it large.`} className="page-hero--compact" />

      <Section tone="white" className="gal" aria-label="Photographs">
        <div className="tabs gal__tabs" role="group" aria-label="Filter by division">
          <button type="button" className={`tabs__btn ${filter === 'all' ? 'is-on' : ''}`} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>
            All <span className="tabs__n">{PHOTOS.length}</span>
          </button>
          {DIVISIONS.map((d) => (
            <button type="button" key={d.id} className={`tabs__btn ${filter === d.id ? 'is-on' : ''}`} aria-pressed={filter === d.id} onClick={() => setFilter(d.id)}>
              {d.label} <span className="tabs__n">{COUNTS[d.id]}</span>
            </button>
          ))}
        </div>

        {/* Keyed by the filter, so a new choice deals its photographs in. */}
        <ul className="gal__grid" key={filter}>
          {shown.map((p, i) => (
            <li key={p.image} className="gal__item" style={{ '--i': Math.min(i, 12) }}>
              <button type="button" className="gal__btn" onClick={() => setIndex(i)} aria-label={`${p.title}: view large`}>
                <img src={imageSrc(p.image)} srcSet={imageSrcSet(p.image)} sizes="(max-width: 760px) 50vw, 30vw" alt="" loading={i < 6 ? 'eager' : 'lazy'} decoding="async" />
                <span className="gal__cap" aria-hidden="true">
                  <span className="gal__title">{p.title}</span>
                  <span className="gal__div">{divisionById(p.division)?.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Section>

      <Viewer photos={shown} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />
    </>
  )
}
