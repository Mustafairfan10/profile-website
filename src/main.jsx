import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import { captureUtm } from './lib/leads'
import './styles/tokens.css'
import './styles/base.css'
import './styles/components.css'
import './styles/layout.css'
import './styles/pages.css'
import './styles/divisions.css'
import './styles/blog.css'
import './styles/inner.css'

captureUtm()

// Reveal animations start hidden only when this class is present (base.css).
document.documentElement.classList.add('js')

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

// The loading screen (index.html, boot.js) lifts once the page itself has
// drawn and its fonts are in, so the hero never shows in a fallback face or
// behind the in-app 'Loading the page' screen. Each wait is capped, so a slow
// font or page chunk can never hold the screen.
const capped = (promise, ms) => Promise.race([promise, new Promise((done) => setTimeout(done, ms))])

const pageDrawn = () =>
  new Promise((done) => {
    const root = document.getElementById('root')
    const drawn = () => root.querySelector('#main') && !root.querySelector('.page-loader:not(.page-loader--offline)')
    if (drawn()) return done()
    const watch = new MutationObserver(() => {
      if (drawn()) {
        watch.disconnect()
        done()
      }
    })
    watch.observe(root, { childList: true, subtree: true })
  })

const fontsIn = () =>
  document.fonts
    ? Promise.all([
        document.fonts.load('500 48px "Libre Baskerville"'),
        document.fonts.load('italic 500 48px "Libre Baskerville"'),
        document.fonts.load('400 16px "Source Sans 3"'),
      ]).then(() => document.fonts.ready)
    : Promise.resolve()

const nextFrame = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))

nextFrame()
  .then(() => capped(pageDrawn(), 8000))
  .then(() => capped(fontsIn().catch(() => {}), 3000))
  .then(nextFrame)
  .then(() => window.__bootDone?.())
