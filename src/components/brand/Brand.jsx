import { useId } from 'react'
import { LOGO_MARK, LOGO_SHADOW, LOGO_TAGLINE } from './logoPaths'
import { useInView } from '../../lib/hooks'

/**
 * The Profile wordmark, drawn from the client SVG.
 * variant "color" = the original red with charcoal shadow (for white/paper),
 * variant "light" = white version for navy (footer).
 */
export function Logo({ variant = 'color', className = '', title = 'Profile, since 1988' }) {
  const light = variant === 'light'
  return (
    <svg className={`logo ${className}`} viewBox="380 1270 4450 2400" fillRule="evenodd" clipRule="evenodd" role="img" aria-label={title}>
      <title>{title}</title>
      <path d={LOGO_SHADOW} fill={light ? 'rgba(4,10,20,0.5)' : '#373435'} />
      <path d={LOGO_MARK} fill={light ? '#FFFFFF' : '#ED3237'} />
      <path d={LOGO_TAGLINE} fill={light ? '#E5484F' : '#ED3237'} />
    </svg>
  )
}

/** PROFILE | CODE, the division lockup (brief §6.7). */
export function Lockup({ code, size = 'md', className = '' }) {
  return (
    <span className={`lockup lockup--${size} ${className}`} aria-label={`Profile ${code.toLowerCase()}`}>
      <span className="lockup__name">PROFILE</span>
      <span className="lockup__pipe" aria-hidden="true" />
      <span className="lockup__code">{code}</span>
    </span>
  )
}

/**
 * The 1988 seal, set as a rubber ink stamp: worn edges and speckled ink, as if
 * pressed onto the page by hand. tone: red | navy | light.
 */
export function Seal({ className = '', size = 140, tone = 'red' }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={`seal seal--${tone} ${className}`} width={size} height={size} viewBox="0 0 200 200" role="img" aria-label="Established 1988, Islamabad">
      <defs>
        <filter id={`ink-${id}`} x="-4%" y="-4%" width="108%" height="108%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="2" seed="7" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale="3" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="4" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.6" result="speckle" />
          <feComposite in="rough" in2="speckle" operator="in" />
        </filter>
        <path id={`ring-${id}`} d="M100,100 m-69,0 a69,69 0 1,1 138,0 a69,69 0 1,1 -138,0" />
      </defs>
      <g filter={`url(#ink-${id})`}>
        <circle cx="100" cy="100" r="93" fill="none" stroke="currentColor" strokeWidth="4" />
        <circle cx="100" cy="100" r="85" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="100" cy="100" r="53" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <text fill="currentColor" fontFamily="'Source Sans 3', 'Segoe UI', sans-serif" fontSize="12.5" fontWeight="700" letterSpacing="4.1">
          <textPath href={`#ring-${id}`}>ESTABLISHED ◆ ISLAMABAD ◆ RAWALPINDI ◆</textPath>
        </text>
        <text x="100" y="82" textAnchor="middle" fill="currentColor" fontFamily="'Source Sans 3', 'Segoe UI', sans-serif" fontSize="10" fontWeight="700" letterSpacing="3">EST.</text>
        <text x="100" y="116" textAnchor="middle" fill="currentColor" fontFamily="'Libre Baskerville', Georgia, serif" fontSize="31" fontWeight="700">1988</text>
        <path d="M78 128h44" stroke="currentColor" strokeWidth="1.4" />
        <path d="M100 133l4 4-4 4-4-4z" fill="currentColor" />
      </g>
    </svg>
  )
}

/** A word underlined by hand, with a pen stroke that draws in when seen. */
export function InkMark({ children, className = '' }) {
  const [ref, visible] = useInView()
  return (
    <span ref={ref} className={`ink-mark ${visible ? 'is-drawn' : ''} ${className}`}>
      {children}
      <svg viewBox="0 0 200 22" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d="M3 15 C 38 7, 92 4, 134 9 S 188 15, 197 8" pathLength="1" />
        <path d="M24 19 C 70 13, 128 12, 176 15" pathLength="1" className="ink-mark__second" />
      </svg>
    </span>
  )
}

/** A fountain-pen flourish used as a section divider. */
export function Flourish({ className = '' }) {
  const [ref, visible] = useInView()
  return (
    <span ref={ref} className={`flourish ${visible ? 'is-drawn' : ''} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 24" focusable="false">
        <path
          pathLength="1"
          d="M2 12 H88 C 98 12, 102 4, 110 5 C 118 6, 118 18, 110 18 C 102 18, 104 8, 120 8 C 136 8, 138 18, 130 18 C 122 18, 122 6, 130 5 C 138 4, 142 12, 152 12 H238"
        />
      </svg>
    </span>
  )
}
