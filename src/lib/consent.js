/**
 * Cookie and storage consent. The site sets no advertising cookies; the only
 * optional storage is analytics (GA4 once it is added) and the small click
 * log the sales team reads. Both run only after the visitor accepts.
 */
const KEY = 'profile.consent'
const VERSION = 1
const CONSENT_EVENT = 'profile:consent'
export const OPEN_EVENT = 'profile:cookie-settings'

/** @returns {'accepted'|'declined'|null} */
export function getConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null')
    return saved && saved.v === VERSION && (saved.choice === 'accepted' || saved.choice === 'declined') ? saved.choice : null
  } catch {
    return null
  }
}

export function setConsent(choice) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ v: VERSION, choice, at: new Date().toISOString() }))
    if (choice === 'declined') localStorage.removeItem('profile.clicks')
  } catch {
    /* storage unavailable: the choice holds for this visit only */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }))
}

export const analyticsAllowed = () => getConsent() === 'accepted'

/** Reopens the banner, from the footer's "Cookie settings" link. */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT))
