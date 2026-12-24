/* First-visit loader (index.html #boot). An external file so the
   Content Security Policy can forbid inline scripts. It runs in the head,
   before the app's own files are requested, and finds the loader's markup
   once the page has been read. */
// Keeps loading on its own: says when the connection is slow or gone, and
// reloads by itself as soon as it comes back. While it is up, html.booting
// holds the page's opening animations, so they play as the sheet tears open.
;(function () {
  var root = document.documentElement
  var start = Date.now()
  // A page ready within 250ms (a repeat visit) just fades the sheet away;
  // otherwise the sheet stays until the logo has drawn in, then tears open.
  var SHOW_AFTER = 250
  var MIN_SEEN = 1100
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var poll = 0
  var slow = 0
  root.classList.add('booting')

  function sheet() {
    return document.getElementById('boot')
  }

  // A page from before a new release asks for script and style files the
  // release replaced. If one fails while online, load the page afresh, once:
  // the server never lets the page itself be cached, so the reload is current.
  var STALE = 'profile-boot-stale'
  function stale(e) {
    var el = e.target
    var url = el && (el.src || el.href)
    if (!url || !/\/assets\//.test(url) || !navigator.onLine) return
    try {
      if (sessionStorage.getItem(STALE)) return
      sessionStorage.setItem(STALE, '1')
    } catch {
      return
    }
    location.reload()
  }
  window.addEventListener('error', stale, true)

  function back() {
    if (sheet()) location.reload()
  }
  function offline() {
    var boot = sheet()
    if (!boot) return
    boot.classList.add('is-offline')
    document.getElementById('boot-status').textContent = 'Waiting for a connection. The page will load as soon as you are back online.'
    if (!poll) poll = setInterval(function () { if (navigator.onLine) back() }, 4000)
  }
  window.addEventListener('offline', offline)
  window.addEventListener('online', back)

  function ready() {
    if (!sheet() || !window.__bootDone) return
    if (!navigator.onLine) offline()
    slow = setTimeout(function () {
      var boot = sheet()
      if (!boot || boot.classList.contains('is-offline')) return
      boot.classList.add('is-slow')
      document.getElementById('boot-status').textContent = 'Slow connection. Still loading, almost there.'
    }, 8000)
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready)
  else ready()

  function lift(boot) {
    root.classList.remove('booting')
    boot.classList.add('is-done')
    setTimeout(function () { boot.remove() }, still ? 420 : 1100)
  }
  window.__bootDone = function () {
    window.__bootDone = null
    clearTimeout(slow)
    clearInterval(poll)
    window.removeEventListener('online', back)
    window.removeEventListener('offline', offline)
    window.removeEventListener('error', stale, true)
    try { sessionStorage.removeItem(STALE) } catch { /* storage off: nothing to clear */ }
    var boot = sheet()
    if (!boot) {
      root.classList.remove('booting')
      return
    }
    var elapsed = Date.now() - start
    if (elapsed < SHOW_AFTER) {
      root.classList.remove('booting')
      boot.classList.add('is-quick')
      setTimeout(function () { boot.remove() }, 260)
      return
    }
    setTimeout(function () { lift(boot) }, Math.max(0, SHOW_AFTER + MIN_SEEN - elapsed))
  }
})()
