import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { getConsent, OPEN_EVENT, setConsent } from '../../lib/consent'

/**
 * Asks once, at the foot of the page, without covering it. Nothing optional
 * runs until the visitor answers; the footer's "Cookie settings" reopens it.
 */
export default function CookieBanner() {
  const [open, setOpen] = useState(() => getConsent() === null)

  useEffect(() => {
    const reopen = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('cookies-open', open)
  }, [open])

  if (!open) return null

  const choose = (choice) => {
    setConsent(choice)
    setOpen(false)
  }

  return (
    <section className="cookie" role="region" aria-label="Cookie choices">
      <p className="cookie__text">
        We use a few essential settings to run this site. With your permission we also measure visits to improve it.
        No advertising cookies. <Link to="/cookies">Read the cookie policy</Link>.
      </p>
      <div className="cookie__actions">
        <button type="button" className="btn btn--outline" onClick={() => choose('declined')}><span className="btn__label">Decline</span></button>
        <button type="button" className="btn btn--primary" onClick={() => choose('accepted')}><span className="btn__label">Accept</span></button>
      </div>
    </section>
  )
}
