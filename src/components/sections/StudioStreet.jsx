import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../../lib/hooks'
import meadowUrl from '../../../assets/meadow-apartments.glb?url'
import sageworksUrl from '../../../assets/sageworks-offices.glb?url'
import harborlightUrl from '../../../assets/harborlight-hospital.glb?url'
import cloudlineUrl from '../../../assets/cloudline-tower.glb?url'

/**
 * Architecture: the studio street, shown beside the studio's services
 * (StudioIndex in DivisionHeroes.jsx). The studio models in assets/ stand
 * on one street, and scrolling walks along it. Each building goes from its
 * drawing (design), to the model rising out of it with a red line at the
 * cut (detail), to its windows lit at handover (implementation); the walk
 * ends stepping back to the whole street, built.
 *
 * The line beside the model fills with a red rule as its building goes from
 * drawing to lit (--row-q on the board, divisions.css). On a wide screen the services
 * board it sits in is the scroll track (`board`, pinned while it passes); on
 * a phone the stage keeps a track of its own below the list. Without WebGL,
 * or if the models fail to load, `fallback` shows instead.
 *
 * The scene is drawn by lib/streetScene.js; this file turns scroll into a
 * point on the walk.
 */

// The model files, by the name used in divisions.js. `scale` puts a floor at
// the same height in all three, so the street reads true.
const MODELS = {
  'meadow-apartments': { url: meadowUrl, scale: 1 },
  'sageworks-offices': { url: sageworksUrl, scale: 1.16 },
  'harborlight-hospital': { url: harborlightUrl, scale: 1.27 },
  'cloudline-tower': { url: cloudlineUrl, scale: 1.5 },
}

// The steps within one line's share of the walk (0..1): the model is drawn,
// rises, is lit, and at the end of its share is taken down again (top
// first) to make way for the next. The last share brings them all in.
const DRAW = [0, 0.3]
const BUILD = [0.3, 0.68]
const LIGHT = [0.64, 0.82]
const LEAVE = [0.88, 1]
const ALL = { draw: [0, 0.28], build: [0.24, 0.58], light: [0.54, 0.74] }

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const ramp = (v, [a, b]) => clamp((v - a) / (b - a))
const ease = (t) => t * t * (3 - 2 * t)
const lerp = (a, b, t) => a + (b - a) * t

/**
 * The scene at walk point s. Shares 0..n-1 each show one model alone, in the
 * middle of the stage; share n shows the whole street, every model in its
 * place. s starts below 0, while the first drawing is drafted as the board
 * arrives. aspect is the stage's width over height: on a tall (phone) stage
 * the closing view turns to look down the street, tower nearest, so all of
 * it fits large.
 */
function storyAt(s, layout, aspect = 1.6) {
  const n = layout.length
  const tall = aspect < 1

  if (s >= n) {
    // The close: all of them at once, in their places along the street.
    const u = clamp(s - n)
    const left = layout[0].cx - layout[0].w / 2
    const right = layout[n - 1].cx + layout[n - 1].w / 2
    const tallest = Math.max(...layout.map((b) => b.h))
    const deepest = Math.max(...layout.map((b) => b.d))
    return {
      buildings: layout.map(() => ({
        draw: ramp(u, ALL.draw),
        cut: ease(ramp(u, ALL.build)),
        lights: ease(ramp(u, ALL.light)),
        x: 0,
      })),
      frame: {
        center: [(left + right) / 2, tallest * (tall ? 0.36 : 0.4), 0],
        halfW: (right - left) * 0.54,
        halfD: deepest * 0.6,
        halfH: tallest * (tall ? 0.7 : 0.6),
        pitch: tall ? 0.22 : 0.15,
        yaw: lerp(-0.62, tall ? 0.95 : -0.32, ease(u)),
      },
      warmth: ease(ramp(u, [0.5, 0.9])),
    }
  }

  // One model alone, stood in the middle (its offset brings it to x = 0).
  const k = clamp(Math.floor(s), 0, n - 1)
  const u = s - k
  const gone = ease(ramp(u, LEAVE))
  const b = layout[k]
  const buildings = layout.map((_, i) =>
    i !== k
      ? {}
      : {
          draw: ramp(u, k === 0 ? [-0.5, DRAW[1]] : DRAW) * (1 - gone),
          cut: ease(ramp(u, BUILD)) * (1 - gone),
          lights: ease(ramp(u, LIGHT)) * (1 - gone),
          x: -b.cx,
        },
  )
  // A deep plot (the hospital's forecourt) reaches low in the picture: allow for it.
  const frame = {
    center: [0, b.h * 0.42, 0],
    halfW: b.w * 0.8,
    halfD: b.d * 0.6,
    halfH: Math.max(b.h * 0.66, b.h * 0.4 + b.d * 0.3),
    pitch: 0.2,
    // A slow turn while it is built; back to the start, unseen, between models.
    yaw: -0.62 + 0.34 * ease(clamp(u / 0.88)),
  }
  return { buildings, frame, warmth: 0 }
}

/** How far the line now shown is from drawing to lit (0..1). */
function progressAt(s, n) {
  if (s >= n) return ramp(s - n, [0, ALL.light[1]])
  const u = s - clamp(Math.floor(s), 0, n - 1)
  return ramp(u, [s < 0.3 ? -0.5 : 0, LIGHT[1]])
}

// Below this width the stage scrolls on its own track, under the list.
const PHONE = '(max-width: 900px)'

/**
 * onActive(i): the line now shown, 0..n (n: the closing line, all models).
 * onLive(bool): whether the models are showing (false: the fallback is).
 */
export function StreetStage({ street, board, fallback = null, onActive, onLive }) {
  const track = useRef(null)
  const stage = useRef(null)
  // 'idle' | 'ready' | 'flat' (no picture: no WebGL or a failed load)
  const [status, setStatus] = useState('idle')
  const [near, setNear] = useState(false)
  // Each scene gets a canvas of its own, made here and thrown away with it:
  // a canvas whose context was given up cannot draw again, so a rebuild (a
  // lost context, or new data while developing) never reuses one. A lost
  // context is rebuilt twice before the fallback takes over.
  const [attempt, setAttempt] = useState(0)
  const label = `Studio models of ${street.models.map((m) => m.name).join(', ')}, shown from drawing to finished building.`
  const [line, setLine] = useState(0)
  const count = street.models.length
  // The callbacks change identity on every render of the board: read them
  // from a ref so the scene is not rebuilt each time.
  const report = useRef({ onActive, onLive })
  useEffect(() => {
    report.current = { onActive, onLive }
  })
  useEffect(() => {
    report.current.onLive?.(status === 'ready')
  }, [status])

  // Load the models once the section is near the screen.
  useEffect(() => {
    const el = track.current
    if (!el || near) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          setNear(true)
        }
      },
      { rootMargin: '900px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [near])

  // Build the scene once, when near; it lives until the page is left.
  useEffect(() => {
    if (!near) return
    let cancelled = false
    let cleanup = () => {}
    const el = document.createElement('canvas')
    el.className = 'street__canvas'
    el.setAttribute('role', 'img')
    el.setAttribute('aria-label', label)
    ;(async () => {
      try {
        const [{ loadGlb }, { createStreet }] = await Promise.all([import('../../lib/glb'), import('../../lib/streetScene')])
        const models = await Promise.all(
          street.models.map(async (m) => ({ model: await loadGlb(MODELS[m.model].url), scale: MODELS[m.model].scale })),
        )
        if (cancelled || !stage.current) return
        stage.current.append(el)
        cleanup = run(createStreet(el, models))
        setStatus('ready')
      } catch (err) {
        if (!cancelled) {
          console.warn('Studio street: showing the line only.', err)
          setStatus('flat')
        }
      }
    })()
    return () => {
      cancelled = true
      cleanup()
      el.remove()
    }

    function run(scene) {
      const reduced = prefersReducedMotion()
      let target = 0
      let shown = 0
      let raf = 0
      let visible = true
      let drag = null
      let turn = 0
      let lastLine = -1

      // Scroll -> walk point: from -0.5, when the track's top is 60% down the
      // screen, to n + 1, when its foot reaches the bottom (where the stage
      // lets go). The track is the board, or on a phone the stage's own.
      const phone = window.matchMedia(PHONE)
      const measure = () => {
        const vh = window.innerHeight
        const r = ((phone.matches ? track.current : board?.current) || track.current).getBoundingClientRect()
        const p = clamp((vh * 0.6 - r.top) / Math.max(1, r.height - vh * 0.4))
        target = lerp(-0.5, count + 1, p)
      }

      const frame = (now) => {
        raf = 0
        const t = now / 1000
        shown = reduced ? target : lerp(shown, target, 0.12)
        if (Math.abs(shown - target) < 0.0005) shown = target
        const state = storyAt(shown, scene.layout, scene.aspect())
        if (!drag) turn *= 0.92
        state.frame.yaw += turn + (reduced ? 0 : Math.sin(t * 0.3) * 0.035)
        state.beacon = reduced ? 1 : 0.35 + 0.65 * Math.pow(Math.max(0, Math.sin(t * 2.2)), 8)
        scene.render(state)

        board?.current?.style.setProperty('--row-q', progressAt(shown, count).toFixed(3))
        const now_ = clamp(Math.floor(shown), 0, count)
        if (now_ !== lastLine) {
          lastLine = now_
          setLine(now_)
          report.current.onActive?.(now_)
        }
        // Keep drawing while there is motion to show; otherwise wait for scroll.
        if (visible && (!reduced || shown !== target || drag || Math.abs(turn) > 0.001)) raf = requestAnimationFrame(frame)
      }
      const kick = () => {
        if (!raf && visible) raf = requestAnimationFrame(frame)
      }
      const onScroll = () => {
        measure()
        kick()
      }

      // Drag sideways to turn the model a little; it settles back on release.
      const down = (e) => {
        drag = { x: e.clientX, turn }
        el.setPointerCapture?.(e.pointerId)
        kick()
      }
      const move = (e) => {
        if (!drag) return
        turn = clamp(drag.turn + (e.clientX - drag.x) * 0.006, -0.9, 0.9)
        kick()
      }
      const up = () => {
        drag = null
        kick()
      }
      const lost = (e) => {
        e.preventDefault()
        cancelAnimationFrame(raf)
        visible = false
        if (attempt < 2) setAttempt(attempt + 1)
        else setStatus('flat')
      }
      el.addEventListener('pointerdown', down)
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerup', up)
      el.addEventListener('pointercancel', up)
      el.addEventListener('webglcontextlost', lost)

      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting
        if (visible) onScroll()
      })
      io.observe(track.current)
      const ro = new ResizeObserver(() => {
        scene.resize()
        onScroll()
      })
      ro.observe(el)
      window.addEventListener('scroll', onScroll, { passive: true })

      measure()
      shown = target
      kick()

      return () => {
        cancelAnimationFrame(raf)
        io.disconnect()
        ro.disconnect()
        window.removeEventListener('scroll', onScroll)
        el.removeEventListener('pointerdown', down)
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerup', up)
        el.removeEventListener('pointercancel', up)
        el.removeEventListener('webglcontextlost', lost)
        scene.dispose()
      }
    }
  }, [near, street.models, count, board, attempt, label])

  return (
    <div ref={track} className={`street street--${status}`}>
      <div ref={stage} className="street__stage">
        {status === 'flat' && fallback}
        {/* On a phone the list is out of sight while the models play: name the line here. */}
        <p className="street__line" aria-hidden="true">
          {(street.models[line] || street.final)?.service}
        </p>
        {/* The canvas is added here by the effect above. */}
      </div>
    </div>
  )
}
