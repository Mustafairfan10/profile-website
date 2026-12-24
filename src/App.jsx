import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/Home'

// Inner pages are split into their own chunks so the home page loads fast.
const About = lazy(() => import('./pages/About'))
const Division = lazy(() => import('./pages/Division'))
const OurWork = lazy(() => import('./pages/OurWork'))
const Gallery = lazy(() => import('./pages/Gallery'))
const Team = lazy(() => import('./pages/Team'))
const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const Products = lazy(() => import('./pages/Products'))
const Contact = lazy(() => import('./pages/Contact'))
const Blog = lazy(() => import('./pages/Blog'))
const BlogPost = lazy(() => import('./pages/BlogPost'))
const Legal = lazy(() => import('./pages/Legal'))
const NotFound = lazy(() => import('./pages/NotFound'))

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
