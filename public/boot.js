/* First-visit loader (index.html #boot). An external file so the
   Content Security Policy can forbid inline scripts. */
// Keeps loading on its own: says when the connection is slow or gone, and
// reloads by itself as soon as it comes back. While it is up, html.booting
// holds the page's opening animations, so they play as the sheet tears open.
;(function () {
  var boot = document.getElementById('boot')
  var status = document.getElementById('boot-status')
  if (!boot) return
  var root = document.documentElement
  var start = Date.now()
  // A page ready within 250ms (a repeat visit) just fades the sheet away;
  // otherwise the sheet stays until the logo has drawn in, then tears open.
  var SHOW_AFTER = 250
  var MIN_SEEN = 1100
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  var poll = 0
  root.classList.add('booting')
  function back() {
    if (document.getElementById('boot')) location.reload()
  }
  function offline() {
    boot.classList.add('is-offline')
    status.textContent = 'Waiting for a connection. The page will load as soon as you are back online.'
    if (!poll) poll = setInterval(function () { if (navigator.onLine) back() }, 4000)
  }
  if (!navigator.onLine) offline()
  window.addEventListener('offline', offline)
  window.addEventListener('online', back)
  var slow = setTimeout(function () {
    if (!document.getElementById('boot') || boot.classList.contains('is-offline')) return
    boot.classList.add('is-slow')
    status.textContent = 'Slow connection. Still loading, almost there.'
  }, 8000)
  function lift() {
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
    var elapsed = Date.now() - start
    if (elapsed < SHOW_AFTER) {
      root.classList.remove('booting')
      boot.classList.add('is-quick')
      setTimeout(function () { boot.remove() }, 260)
      return
    }
    setTimeout(lift, Math.max(0, SHOW_AFTER + MIN_SEEN - elapsed))
  }
})()
