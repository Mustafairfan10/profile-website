/**
 * The page intros (home, printing, merchandise) each play once per visit:
 * the first time their page is reached in a browser tab. Reloading or coming
 * back to the page later in the same tab shows the page straight away; a new
 * tab or window is a new visit. Kept in sessionStorage, with a plain memory
 * fallback for browsers that block it.
 */
const seen = new Set()
const KEY = (name) => `profile:intro:${name}`

export function introSeen(name) {
  if (seen.has(name)) return true
  try {
    return window.sessionStorage.getItem(KEY(name)) === '1'
  } catch {
    return false
  }
}

export function markIntroSeen(name) {
  seen.add(name)
  try {
    window.sessionStorage.setItem(KEY(name), '1')
  } catch {
    // Storage blocked: the memory above still holds it for this page load.
  }
}
