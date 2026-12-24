import { useEffect, useRef, useState } from 'react'

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* One shared IntersectionObserver for every reveal on the page, with a
   scroll check behind it: if the observer lags (a fast fling, a busy main
   thread), anything that has reached or passed the viewport still shows. */
let observer
const callbacks = new Map()
let frame = 0
let listening = false

function fire(el) {
  const cb = callbacks.get(el)
  observer?.unobserve(el)
  callbacks.delete(el)
  cb?.()
}

function sweep() {
  frame = 0
  const limit = window.innerHeight
  for (const el of [...callbacks.keys()]) {
    if (el.getBoundingClientRect().top < limit) fire(el)
  }
}

const onScroll = () => {
  if (!frame) frame = requestAnimationFrame(sweep)
}

function getObserver() {
  if (observer) return observer
  observer = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && fire(e.target)),
    { rootMargin: '0px 0px -4% 0px', threshold: 0.04 },
  )
  if (!listening) {
    listening = true
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
  }
  return observer
}

/** Returns [ref, visible]; visible flips to true once the element enters view. */
export function useInView() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(() => typeof window !== 'undefined' && !('IntersectionObserver' in window))
  useEffect(() => {
    const el = ref.current
    if (!el || visible) return
    const obs = getObserver()
    callbacks.set(el, () => setVisible(true))
    obs.observe(el)
    // Anything already on screen shows on the next frame, without waiting
    // for the observer's first report.
    onScroll()
    return () => {
      obs.unobserve(el)
      callbacks.delete(el)
    }
  }, [visible])
  return [ref, visible]
}

export function useScrolled(threshold = 12) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > threshold)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [threshold])
  return scrolled
}
