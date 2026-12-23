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

// The app has drawn its first frame: fade out the loading screen (index.html).
requestAnimationFrame(() => requestAnimationFrame(() => window.__bootDone?.()))
