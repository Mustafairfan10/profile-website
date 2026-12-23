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
import { clean } from './sanitize'
import { DIVISIONS } from '../data/divisions'
import { PRODUCTS } from '../data/catalogue'
import { HEARD_FROM } from '../data/site'

const LONG = new Set(['message'])
// Field names are plain words; anything else (such as __proto__) is dropped.
const KEY = /^[a-z][a-z0-9_]{0,39}$/i
const UNSAFE_KEYS = new Set(['__proto__', 'constructor', 'prototype'])

function sanitize(obj, depth = 0) {
  const out = {}
  for (const [k, v] of Object.entries(obj).slice(0, 40)) {
    if (!KEY.test(k) || UNSAFE_KEYS.has(k)) continue
    if (k === 'phone') out[k] = v
    else if (typeof v === 'string') out[k] = LONG.has(k) ? clean(v, 2000, { multiline: true }) : clean(v, 160)
    else if (Array.isArray(v)) out[k] = v.slice(0, 10).map((x) => clean(String(x ?? ''), 60))
    else if (v && typeof v === 'object') out[k] = depth < 2 ? sanitize(v, depth + 1) : {}
    else if (typeof v === 'number' || typeof v === 'boolean' || v == null) out[k] = v
  }
  return out
}

/* ---------- Validation ----------
   A rejected value throws a LeadError whose message is safe to show the
   visitor as it is. */
class LeadError extends Error {}

/** The visitor-facing text for a failed submission. */
export const leadErrorText = (err) =>
  err instanceof LeadError ? err.message : 'Something went wrong. Please try again, or reach us on WhatsApp.'

// Letters in any script, with the marks, spaces, dots, apostrophes and hyphens names use.
const NAME = /^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]{1,79}$/u
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,24}$/i
const LINK = /(https?:\/\/|www\.)/gi // for counting, with .match
const HAS_LINK = /(https?:\/\/|www\.)/i // for a yes or no, with no state between calls

/** A phone number as digits (with + for international), or null if it is not one. */
function normalisePhone(v) {
  const raw = clean(String(v || ''), 24, { formula: false })
  if (!/^\+?[\d\s()-]+$/.test(raw)) return null
  const digits = raw.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) return null
  return (raw.startsWith('+') ? '+' : '') + digits
}

/* Choices from a list (divisions, "how did you hear", the product) must be
   on that list: a tampered page cannot send anything else. */
const DIVISION_IDS = new Set(DIVISIONS.map((d) => d.id))
const PRODUCT_NAMES = new Set([...PRODUCTS.map((p) => p.name), ...DIVISIONS.flatMap((d) => d.offers.map((o) => o.name)), 'Something else'])
const HEARD = new Set(HEARD_FROM)

function keepListed(lead) {
  lead.divisions = [...new Set(lead.divisions)].filter((id) => DIVISION_IDS.has(id))
  if (lead.product && !PRODUCT_NAMES.has(lead.product)) lead.product = null
  if (lead.heardFrom && !HEARD.has(lead.heardFrom)) lead.heardFrom = ''
}

// A quantity starts with a number and may name its unit: "500", "1,000 pcs".
const QUANTITY = /^\d[\d,.\s]{0,11}(\s?[\p{L}]{1,12})?$/u
const DATE = /^\d{4}-\d{2}-\d{2}$/
const DAY = 864e5

function validDeadline(v) {
  if (!DATE.test(v)) return false
  const t = Date.parse(`${v}T00:00:00`)
  const today = new Date().setHours(0, 0, 0, 0)
  return Number.isFinite(t) && t >= today && t <= today + 3 * 365 * DAY
}

function validate(lead, input) {
  if (!NAME.test(lead.name)) throw new LeadError('Please enter your name using letters only.')
  if (!lead.phone) throw new LeadError('Please enter a phone number we can call, e.g. 0300 1234567.')
  if (input.email && !EMAIL.test(lead.email)) throw new LeadError('That email address does not look right.')
  if ((String(lead.message).match(LINK) || []).length > 2) throw new LeadError('Please include no more than two links in your message.')
  const d = lead.details || {}
  if (d.quantity && !QUANTITY.test(d.quantity)) throw new LeadError('Please enter the quantity as a number, e.g. 500.')
  if (d.deadline && !validDeadline(d.deadline)) throw new LeadError('Please choose a deadline from today onwards.')
  for (const v of Object.values(d)) {
    if (typeof v === 'string' && HAS_LINK.test(v)) throw new LeadError('Please leave links out of the details; add them to your message instead.')
  }
}

/**
 * One field, checked as it is filled in (forms/Fields.jsx), by the same rules
 * submitLead applies to the whole lead. '' when the value is fine or empty;
 * whether an empty field may stay empty is the field's own required check.
 */
export function fieldProblem(name, value) {
  const v = clean(String(value ?? ''), 2000, { multiline: true, formula: false })
  if (!v) return ''
  switch (name) {
    case 'name':
      return NAME.test(v) ? '' : 'Please use letters only: at least two.'
    case 'phone':
      return normalisePhone(v) ? '' : 'Please enter a number we can call, e.g. 0300 1234567.'
    case 'email':
      return EMAIL.test(v) ? '' : 'That email address does not look right, e.g. name@company.com.'
    case 'quantity':
      return QUANTITY.test(v) ? '' : 'Please enter the quantity as a number, e.g. 500.'
    case 'deadline':
      return validDeadline(v) ? '' : 'Please choose a date from today onwards.'
    case 'message':
    case 'details':
      return (v.match(LINK) || []).length > 2 ? 'Please include no more than two links.' : ''
    default:
      return (v.match(LINK) || []).length ? 'Please leave links out of this field.' : ''
  }
}

/* ---------- Bots ----------
   The honeypot (a field people never see) and a time trap: a person takes
   more than a couple of seconds to fill in a form. Either one drops the
   submission quietly, so a bot learns nothing. */
const MIN_FILL_MS = 2500

export function isBot(data) {
  if (data.get('website')) return true
  // A missing or forged stamp counts as a bot too.
  const started = Number(data.get('started') || NaN)
  const elapsed = Date.now() - started
  return !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS
}

/* ---------- Rate limit ----------
   At most one request every 20 seconds and eight an hour from this browser.
   The backend must enforce its own limit too; this spares it the obvious
   repeats and a double click. */
const RATE_STORE = 'profile.sent'
const GAP_MS = 20 * 1000
const HOUR_MAX = 8

function checkRate() {
  let sent = []
  try {
    sent = JSON.parse(sessionStorage.getItem(RATE_STORE) || '[]').filter((t) => typeof t === 'number' && Date.now() - t < 3600e3)
  } catch {
    /* storage unavailable: no limit to check */
  }
  if (sent.length && Date.now() - sent[sent.length - 1] < GAP_MS) throw new LeadError('We have just received a request from you. Please wait a moment before sending another.')
  if (sent.length >= HOUR_MAX) throw new LeadError('You have sent several requests already. Please call or WhatsApp us instead.')
  return sent
}

function noteSent(sent) {
  try {
    sessionStorage.setItem(RATE_STORE, JSON.stringify([...sent, Date.now()]))
  } catch {
    /* ignore */
  }
}

/* Uploads: the same limits the form states. */
const FILE_MAX = 20 * 1024 * 1024
const FILE_TYPES = ['pdf', 'ai', 'eps', 'psd', 'jpg', 'jpeg', 'png', 'zip']
export function fileProblem(file) {
  if (!file) return ''
  const parts = file.name.split('.')
  const ext = parts.length > 1 ? parts.pop().toLowerCase() : ''
  if (file.size === 0) return 'That file is empty. Please choose another.'
  if (file.name.length > 180) return 'That file name is too long. Please rename the file and choose it again.'
  if (!FILE_TYPES.includes(ext)) return 'Please choose a PDF, AI, EPS, PSD, JPG, PNG or ZIP file.'
  if (file.size > FILE_MAX) return 'That file is over 20MB. Please send a smaller file, or share a link in your message.'
  return ''
}

/* The first bytes of each kind of file, so a renamed program cannot pass as
   a PDF or a picture. AI files are PDFs inside; EPS starts with %! (or a DOS
   EPS header); PSD with 8BPS; ZIP with PK. */
const SIGNATURES = {
  pdf: [[0x25, 0x50, 0x44, 0x46]],
  ai: [[0x25, 0x50, 0x44, 0x46], [0x25, 0x21]],
  eps: [[0x25, 0x21], [0xc5, 0xd0, 0xd3, 0xc6]],
  psd: [[0x38, 0x42, 0x50, 0x53]],
  jpg: [[0xff, 0xd8, 0xff]],
  jpeg: [[0xff, 0xd8, 0xff]],
  png: [[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]],
  zip: [[0x50, 0x4b, 0x03, 0x04]],
}

/** Resolves to an error message if the file's contents do not match its type, or '' if they do. */
export async function fileContentProblem(file) {
  if (!file) return ''
  const sync = fileProblem(file)
  if (sync) return sync
  const ext = file.name.split('.').pop().toLowerCase()
  try {
    const head = new Uint8Array(await file.slice(0, 8).arrayBuffer())
    const ok = SIGNATURES[ext].some((sig) => sig.every((b, i) => head[i] === b))
    return ok ? '' : 'That file does not look like the type its name says. Please check it and choose it again.'
  } catch {
    return 'That file could not be read. Please choose it again.'
  }
}

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
const UTM_STORE = 'profile.utm'

/** Capture UTM parameters on first landing and keep them for the session. */
export function captureUtm() {
  try {
    const params = new URLSearchParams(window.location.search)
    const found = {}
    // Campaign codes: letters, digits and simple separators only.
    UTM_KEYS.forEach((k) => {
      const v = clean((params.get(k) || '').replace(/[^\p{L}\p{N}_.\-+ ]/gu, ''), 100)
      if (v) found[k] = v
    })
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
  rest.phone = normalisePhone(raw.phone)
  if (typeof rest.email === 'string') rest.email = rest.email.toLowerCase()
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

const SEND_TIMEOUT_MS = 30 * 1000

/* The backend address, used only over HTTPS (or plain http on this machine
   while developing), so a lead is never sent in the clear. */
function leadsEndpoint() {
  const raw = import.meta.env.VITE_LEADS_ENDPOINT
  if (!raw) return ''
  try {
    const url = new URL(raw, window.location.origin)
    const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
    if (url.protocol === 'https:' || (import.meta.env.DEV && local)) return url.href
  } catch {
    /* not a URL */
  }
  throw new Error('The leads endpoint must be an https:// address')
}

export async function submitLead(input) {
  const lead = buildLead(input)
  const endpoint = leadsEndpoint()

  keepListed(lead)
  validate(lead, input)
  const sent = checkRate()
  const fileWhy = await fileContentProblem(input.file)
  if (fileWhy) throw new LeadError(fileWhy)

  if (endpoint) {
    const body = new FormData()
    body.append('lead', JSON.stringify(lead))
    if (input.file) body.append('file', input.file)
    const res = await fetch(endpoint, {
      method: 'POST',
      body,
      credentials: 'omit',
      referrerPolicy: 'strict-origin-when-cross-origin',
      // A server that never answers must not leave the form spinning.
      signal: typeof AbortSignal.timeout === 'function' ? AbortSignal.timeout(SEND_TIMEOUT_MS) : undefined,
    })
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

  noteSent(sent)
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
