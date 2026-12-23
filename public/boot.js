/* First-visit loader (index.html #boot). An external file so the
   Content Security Policy can forbid inline scripts. */
// Keeps loading on its own: says when the connection is slow or gone,
// and reloads by itself as soon as it comes back.
;(function () {
  var boot = document.getElementById('boot')
  var status = document.getElementById('boot-status')
  if (!boot) return
  var poll = 0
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
    status.textContent = 'Slow connection. Still loading, almost there.'
  }, 8000)
  window.__bootDone = function () {
    clearTimeout(slow)
    clearInterval(poll)
    window.removeEventListener('online', back)
    boot.classList.add('is-done')
    setTimeout(function () { boot.remove() }, 450)
  }
})()
