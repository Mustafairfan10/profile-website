/**
 * Shared input hygiene for everything a visitor can type or put in an
 * address: the forms (lib/leads.js), the product search and the UTM codes.
 */

/*
 * Input hygiene. Nothing here replaces the checks the backend must repeat
 * (a browser can always be bypassed), but every lead that leaves this site is
 * already clean:
 * - Unicode is normalised (NFKC), so look-alike and full-width characters
 *   cannot slip past the checks below.
 * - Control characters, zero-width characters and text-direction overrides
 *   (used to disguise text) are removed.
 * - Angle brackets are removed, so no markup can reach the CRM or an email.
 * - Runs of whitespace collapse, and every value is capped in length.
 * - A value that a spreadsheet would run as a formula (=, +, -, @ first) is
 *   defused with a leading apostrophe, for when the CRM is exported to CSV.
 */
// oxlint-disable-next-line no-control-regex -- stripping control characters is the point
const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F]/g
const INVISIBLE = /[\u200B-\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g
const FORMULA = /^[=+\-@\t\r]/

export function clean(v, max = 160, { multiline = false, formula = true } = {}) {
  if (typeof v !== 'string') return v
  let out = v.normalize('NFKC').replace(/\r\n?/g, '\n').replace(CONTROL, '').replace(INVISIBLE, '').replace(/[<>]/g, '')
  out = multiline ? out.replace(/[^\S\n]+/g, ' ').replace(/\n{3,}/g, '\n\n') : out.replace(/\s+/g, ' ')
  out = out.trim().slice(0, max)
  return formula && FORMULA.test(out) ? `'${out}` : out
}

/**
 * While someone types: only what is unsafe goes (control, invisible and
 * markup characters), and the length is capped. Spaces stay as typed, so
 * the cursor never jumps; the full clean runs on the value that is used.
 */
export const stripUnsafe = (v, max = 60) =>
  String(v ?? '').replace(CONTROL, '').replace(INVISIBLE, '').replace(/[<>]/g, '').slice(0, max)

/** A search (typed, or ?q= from the address) as it is matched: clean, one line. */
export const cleanQuery = (v, max = 60) => clean(stripUnsafe(v, max * 2), max, { formula: false })
