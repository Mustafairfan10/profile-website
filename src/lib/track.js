import { analyticsAllowed } from './consent'

/** GA4-ready event tracking. Works once gtag is added, and only with consent. */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined' || !analyticsAllowed()) return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: name, ...params })
  if (typeof window.gtag === 'function') window.gtag('event', name, params)
}
