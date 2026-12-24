import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

// Inner pages are split into their own chunks so the home page loads fast.
const PAGES = {
  About: () => import('./pages/About'),
  Division: () => import('./pages/Division'),
  OurWork: () => import('./pages/OurWork'),
  Gallery: () => import('./pages/Gallery'),
  Team: () => import('./pages/Team'),
  CaseStudy: () => import('./pages/CaseStudy'),
  Products: () => import('./pages/Products'),
  Contact: () => import('./pages/Contact'),
  Blog: () => import('./pages/Blog'),
  BlogPost: () => import('./pages/BlogPost'),
  Legal: () => import('./pages/Legal'),
  NotFound: () => import('./pages/NotFound'),
}
// Pages already fetched (prefetchPages below) are handed to React at once:
// lazy() given an already-settled thenable renders the page in the same
// pass, where a plain import() would show the loading screen for a frame.
const loaded = {}
const fetchPage = (name) => PAGES[name]().then((mod) => (loaded[name] = mod))
const page = (name) => lazy(() => (loaded[name] ? { then: (done) => done(loaded[name]) } : fetchPage(name)))

const About = page('About')
const Division = page('Division')
const OurWork = page('OurWork')
const Gallery = page('Gallery')
const Team = page('Team')
const CaseStudy = page('CaseStudy')
const Products = page('Products')
const Contact = page('Contact')
const Blog = page('Blog')
const BlogPost = page('BlogPost')
const Legal = page('Legal')
const NotFound = page('NotFound')

// Once the first page is up and the browser is idle, fetch the rest in the
// background, so moving between pages is instant and the 'Loading the page'
// screen rarely shows. Skipped when the visitor saves data or is on 2G.
function prefetchPages() {
  const link = navigator.connection
  if (link?.saveData || /2g/.test(link?.effectiveType || '')) return
  const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500))
  idle(() => {
    for (const name of Object.keys(PAGES)) fetchPage(name).catch(() => {})
  })
}
if (document.readyState === 'complete') prefetchPages()
else window.addEventListener('load', prefetchPages, { once: true })

const Fallback = () => <div className="page-fallback" aria-busy="true" />

export default function App() {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="divisions/:slug" element={<Division />} />
          <Route path="our-work" element={<OurWork />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="team" element={<Team />} />
          <Route path="case-studies/:slug" element={<CaseStudy />} />
          <Route path="products" element={<Products />} />
          <Route path="products/:category" element={<Products />} />
          <Route path="blog" element={<Blog />} />
          <Route path="blog/:slug" element={<BlogPost />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Legal doc="privacy" />} />
          <Route path="terms" element={<Legal doc="terms" />} />
          <Route path="cookies" element={<Legal doc="cookies" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
