/**
 * Lead capture (brief §10).
 *
 * Every enquiry is shaped as a Lead record with division(s), source page,
 * source type and UTM parameters so it can feed the Phase 2 CRM without
 * rework. The transport is a stub until the backend/admin panel exists:
 * leads are kept in localStorage in development and POSTed to
 * VITE_LEADS_ENDPOINT when it is configured.
 */
import { trackEvent } from './track'
import { analyticsAllowed } from './consent'

/* Every value is trimmed, stripped of control characters and capped, so a
   lead can never carry markup-sized payloads into the CRM. */
// oxlint-disable-next-line no-control-regex -- stripping control characters is the point
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g
const clean = (v, max = 160) => (typeof v === 'string' ? v.replace(CONTROL, '').trim().slice(0, max) : v)
const LONG = new Set(['message'])

function sanitize(obj) {
  const out = {}
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string') out[k] = clean(v, LONG.has(k) ? 2000 : 160)
    else if (Array.isArray(v)) out[k] = v.slice(0, 10).map((x) => clean(x))
    else if (v && typeof v === 'object') out[k] = sanitize(v)
    else out[k] = v
  }
  return out
}

/* Uploads: the same limits the form states. */
const FILE_MAX = 20 * 1024 * 1024
const FILE_TYPES = ['pdf', 'ai', 'eps', 'psd', 'jpg', 'jpeg', 'png', 'zip']
export function fileProblem(file) {
  if (!file) return ''
  const ext = file.name.split('.').pop()?.toLowerCase()
  if (!FILE_TYPES.includes(ext)) return 'Please choose a PDF, AI, EPS, PSD, JPG, PNG or ZIP file.'
  if (file.size > FILE_MAX) return 'That file is over 20MB. Please send a smaller file, or share a link in your message.'
  return ''
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
const UTM_STORE = 'profile.utm'

/** Capture UTM parameters on first landing and keep them for the session. */
export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search)
    const found = {}
    UTM_KEYS.forEach((k) => params.get(k) && (found[k] = clean(params.get(k), 100)))
    if (Object.keys(found).length) sessionStorage.setItem(UTM_STORE, JSON.stringify(found))
  } catch {
    /* storage unavailable */
  }
}

function getUtm() {
  try {
    return JSON.parse(sessionStorage.getItem(UTM_STORE) || '{}')
  } catch {
    return {}
  }
}

/**
 * @param {object} input
 * @param {'form'|'price_request'|'whatsapp_click'|'call_click'} input.sourceType
 */
function buildLead(input) {
  const { file, ...raw } = input
  const rest = sanitize(raw)
  return {
    name: '',
    phone: '',
    email: '',
    company: '',
    divisions: [],
    product: null,
    message: '',
    ...rest,
    fileName: file ? clean(file.name, 120) : null,
    sourcePage: window.location.pathname,
    utm: getUtm(),
    timestamp: new Date().toISOString(),
  }
}

export async function submitLead(input) {
  const lead = buildLead(input)
  const endpoint = import.meta.env.VITE_LEADS_ENDPOINT

  if (fileProblem(input.file)) throw new Error('File rejected')

  if (endpoint) {
    const body = new FormData()
    body.append('lead', JSON.stringify(lead))
    if (input.file) body.append('file', input.file)
    const res = await fetch(endpoint, { method: 'POST', body, credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin' })
    if (!res.ok) throw new Error('Lead submission failed')
  } else {
    // Until the backend is connected. Personal details are kept in the
    // browser only on the dev server, never on the live site.
    await new Promise((r) => setTimeout(r, 700))
    if (import.meta.env.DEV) {
      try {
        const all = JSON.parse(localStorage.getItem('profile.leads') || '[]')
        localStorage.setItem('profile.leads', JSON.stringify([...all, lead].slice(-20)))
      } catch {
        /* ignore */
      }
      console.info('[lead]', lead)
    }
  }

  trackEvent('generate_lead', { source_type: lead.sourceType, divisions: lead.divisions.join(',') })
  return lead
}

/** WhatsApp / call clicks are tracked as events and logged as lightweight leads. */
export function logContactClick(type, division) {
  trackEvent(type === 'whatsapp' ? 'whatsapp_click' : 'call_click', { division: division || 'general' })
  if (!analyticsAllowed()) return
  try {
    const all = JSON.parse(localStorage.getItem('profile.clicks') || '[]')
    all.push({ sourceType: `${type}_click`, division: division || null, sourcePage: window.location.pathname, utm: getUtm(), timestamp: new Date().toISOString() })
    localStorage.setItem('profile.clicks', JSON.stringify(all.slice(-200)))
  } catch {
    /* ignore */
  }
}
