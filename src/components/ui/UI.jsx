import { useState } from 'react'
import { Link } from 'react-router'
import Icon from './Icon'
import { useCountUp, useInView } from '../../lib/hooks'
import { logContactClick } from '../../lib/leads'
import { imageSrc, imageSrcSet } from '../../lib/images'
import { SITE } from '../../data/site'

/* ---------- Buttons ---------- */

/**
 * variant: primary (red) · outline (navy on paper) · light (on navy) · text
 * Renders a router Link for internal `to`, an <a> for `href`, else a <button>.
 */
export function Button({ to, href, variant = 'primary', icon, iconLeft, children, className = '', track, division, ...rest }) {
  const cls = `btn btn--${variant} ${className}`
  const inner = (
    <>
      {iconLeft && <Icon name={iconLeft} size={17} />}
      <span className="btn__label">
        {typeof children === 'string' ? (
          <span className="btn__roll" data-label={children}>
            <span>{children}</span>
          </span>
        ) : (
          children
        )}
      </span>
      {icon && <Icon name={icon} size={16} className="btn__icon" />}
    </>
  )
  const onClick = (e) => {
    if (track) logContactClick(track, division)
    rest.onClick?.(e)
  }
  if (to) return <Link to={to} className={cls} {...rest} onClick={onClick}>{inner}</Link>
  if (href) {
    const external = href.startsWith('http')
    return (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest} onClick={onClick}>
        {inner}
      </a>
    )
  }
  return <button type="button" className={cls} {...rest} onClick={onClick}>{inner}</button>
}

/** Small "Explore →" style link. */
export function ArrowLink({ to, children, className = '', onClick }) {
  const content = (
    <>
      <span>{children}</span>
      <Icon name="arrow" size={15} />
    </>
  )
  if (to) return <Link to={to} className={`arrow-link ${className}`}>{content}</Link>
  return <button type="button" onClick={onClick} className={`arrow-link ${className}`}>{content}</button>
}

/* ---------- Motion ---------- */

/** Fades its children up when scrolled into view. */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, visible] = useInView()
  return (
    <Tag ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`} style={{ '--d': `${delay}ms`, ...rest.style }} {...rest}>
      {children}
    </Tag>
  )
}

/**
 * A heading with its text set in motion as it comes into view. Lines are
 * passed as an array so breaks are set, not wrapped. A line of plain text
 * rises word by word out of its line; a line that is markup (a pen
 * underline, an italic) rises as one piece. The text is read whole
 * (aria-label); the moving words are hidden from it.
 */
export function LineReveal({ as: Tag = 'h2', lines, className = '', delay = 0, label }) {
  const [ref, visible] = useInView()
  // Where each line's words start in the heading's count, for their stagger.
  const firstWord = lines.map((_, i) => lines.slice(0, i).reduce((n, l) => n + (typeof l === 'string' ? l.split(' ').length : 0), 0))
  return (
    <Tag ref={ref} className={`line-reveal ${visible ? 'is-visible' : ''} ${className}`} aria-label={label || lines.map(textOf).join(' ')}>
      {lines.map((l, i) => {
        const d = delay + i * 110
        const plain = typeof l === 'string'
        return (
          <span className="line-reveal__mask" key={i} aria-hidden="true">
            {plain ? (
              <span className="line-reveal__line line-reveal__line--words">
                {l.split(' ').map((w, j) => (
                  <span key={j}>
                    {j > 0 && ' '}
                    <span className="line-reveal__word" style={{ '--d': `${d + (firstWord[i] + j) * 45}ms` }}>
                      {w}
                    </span>
                  </span>
                ))}
              </span>
            ) : (
              <span className="line-reveal__line" style={{ '--d': `${d}ms` }}>{l}</span>
            )}
          </span>
        )
      })}
    </Tag>
  )
}

const textOf = (node) => {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(textOf).join('')
  if (node?.props?.children) return textOf(node.props.children)
  return ''
}

/* ---------- Layout ---------- */

/**
 * A chapter of the page. Sets a Roman numeral beside the red thread
 * (brief §6.2) that turns red when the section is reached.
 */
export function Section({ numeral, tone = 'white', id, className = '', children, contained = true, ...rest }) {
  const [ref, visible] = useInView()
  return (
    <section ref={ref} id={id} className={`section section--${tone} ${visible ? 'is-inked' : ''} ${className}`} {...rest}>
      {numeral && (
        <span className="chapter-marker" aria-hidden="true">
          {numeral}
        </span>
      )}
      {contained ? <div className="container">{children}</div> : children}
    </section>
  )
}

export function SectionHead({ title, lines, sub, align = 'center', as = 'h2', className = '', light = false }) {
  return (
    <header className={`section-head section-head--${align} ${light ? 'section-head--light' : ''} ${className}`}>
      <LineReveal as={as} lines={lines || [title]} className="section-head__title h2" />
      {sub && (
        <Reveal as="p" delay={260} className="section-head__sub">
          {sub}
        </Reveal>
      )}
    </header>
  )
}

/* ---------- Media ---------- */

/**
 * A photograph. frame: "mat" (white border, like a print) or "album"
 * (mat plus photo corners). Set `priority` for the first image on a page.
 */
export function Photo({ name, alt = '', ratio, frame, caption, className = '', sizes = '(max-width: 760px) 100vw, 50vw', priority = false }) {
  return (
    <figure className={`photo ${frame ? `photo--${frame}` : ''} ${className}`}>
      <span className="photo__img" style={ratio ? { aspectRatio: ratio } : undefined}>
        <img
          src={imageSrc(name)}
          srcSet={imageSrcSet(name)}
          sizes={sizes}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...(priority ? { fetchPriority: 'high' } : {})}
        />
      </span>
      {frame === 'album' && (
        <span className="photo__corners" aria-hidden="true">
          <i /><i /><i /><i />
        </span>
      )}
      {caption && <figcaption className="photo__caption">{caption}</figcaption>}
    </figure>
  )
}

/**
 * Film block (brief §12 "Video"): a poster with a play button; the player is
 * only loaded once clicked, so it never slows the page.
 */
export function FilmBlock({ url, caption, poster, ratio = '16 / 9', className = '' }) {
  const [playing, setPlaying] = useState(false)
  const [notice, setNotice] = useState(false)
  // Only trusted video hosts may be embedded.
  const safe = typeof url === 'string' && /^https:\/\/(www\.)?(youtube-nocookie\.com|youtube\.com|player\.vimeo\.com)\//.test(url)
  const play = () => (safe ? setPlaying(true) : setNotice(true))

  return (
    <div className={`film ${className}`} style={{ aspectRatio: ratio }}>
      {playing ? (
        <iframe
          src={`${url}${url.includes('?') ? '&' : '?'}autoplay=1`}
          title={caption}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-presentation allow-popups"
        />
      ) : (
        <>
          {poster && (
            <img className="film__poster" src={imageSrc(poster)} srcSet={imageSrcSet(poster)} sizes="100vw" alt="" loading="lazy" decoding="async" />
          )}
          <button type="button" className="film__play" onClick={play} aria-label={`Play film: ${caption}`}>
            <Icon name="play" size={24} />
          </button>
          <p className="film__caption" aria-live="polite">{notice ? 'The film is in production. Coming soon.' : caption}</p>
        </>
      )}
    </div>
  )
}

/* ---------- Data display ---------- */

export function Stat({ value, suffix = '', label, plain, delay = 0 }) {
  const [ref, visible] = useInView()
  const num = typeof value === 'number'
  const from = plain && num ? value - 38 : 0
  const shown = useCountUp(num ? value : 0, visible, plain ? 2200 : 1600, from)
  return (
    <div ref={ref} className={`stat reveal ${visible ? 'is-visible' : ''}`} style={{ '--d': `${delay}ms` }}>
      <span className="stat__value">
        {num ? shown : value}
        {suffix && <span className="stat__suffix">{suffix}</span>}
      </span>
      <span className="stat__label">{label}</span>
    </div>
  )
}

export function Quote({ text, name, org, light = false }) {
  return (
    <Reveal as="figure" className={`quote ${light ? 'quote--light' : ''}`}>
      <span className="quote__mark" aria-hidden="true">&ldquo;</span>
      <blockquote>
        <p>{text}</p>
      </blockquote>
      <figcaption>
        <span className="quote__rule" aria-hidden="true" />
        <strong>{name}</strong>
        {org && <span>, {org}</span>}
      </figcaption>
    </Reveal>
  )
}

// `light` (the trail on dark heroes) is still passed by callers; unused while hidden.
export function Breadcrumb({ items }) {
  /* Hidden for now: the visible "Home / Divisions / ..." trail is commented
     out on every page. To bring it back, restore this <nav> and its <ol> and
     remove the fragment, and add `light = false` back to the props. The
     search-engine data below is kept: visitors never
     see it, and it still gives search results the page's path.

  return (
    <nav className={`breadcrumb ${light ? 'breadcrumb--light' : ''}`} aria-label="Breadcrumb">
      <ol>
        {items.map((it, i) => (
          <li key={i}>
            {it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
      <JsonLd
  */
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((it, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: it.label,
            ...(it.to ? { item: SITE.url + it.to } : {}),
          })),
        }}
      />
    </>
  )
}

/* ---------- SEO (React 19 hoists these into <head>) ---------- */

export function Seo({ title, description, path = '' }) {
  const full = title ? `${title} | Profile, since 1988` : 'Profile | Everything your brand needs, under one roof, since 1988'
  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={SITE.url + path} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={SITE.url + path} />
      <meta name="twitter:title" content={full} />
      <meta name="twitter:description" content={description} />
    </>
  )
}

/* ---------- Structured data ---------- */

/** Renders JSON-LD safely: "<" is escaped so content can never close the script tag. */
export function JsonLd({ data }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
