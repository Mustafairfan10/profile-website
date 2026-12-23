/**
 * The studio street: the three building models stood side by side on the
 * page's soft white, drawn with plain WebGL (no 3D library, a few KB).
 *
 * Each building can be shown at any point between three states:
 *   draw   0..1  its linework drafted from the ground up, hidden lines removed
 *   cut    0..1  the solid model risen to that share of its height, with a
 *                red construction line at the cut and the inside drawn as a
 *                section (poché), the drawing still showing above it
 *   lights 0..1  its windows, lamps and beacon lit: the handover
 *   x            moved that far along the street (0: its place in the row)
 *
 * The camera frames a point along the street; frames between buildings are
 * blended, so one number can walk the whole street (see storyAt in
 * StudioStreet.jsx). Nothing here knows about scrolling or React.
 */

/* ---------- Palette (sRGB, from tokens.css) ---------- */

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
const toLinear = (c) => c.map((v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4)))

const INK = hex('#14243a') // --navy: the drawing
const RED = toLinear(hex('#b21f2d')) // --red: the construction line
const POCHE = toLinear(hex('#22385a')) // --navy-mid: the section cut
const DARK_GLASS = toLinear(hex('#1b2c44')) // unlit windows
const SHADOW = hex('#14243a')

/* ---------- Shaders ---------- */

const SOLID_VS = `
attribute vec3 aPos;
attribute vec3 aNor;
attribute vec3 aCol;
attribute vec3 aEmi;
attribute float aKind;
uniform mat4 uVP;
uniform vec3 uOffset;     // where the building stands this frame
varying vec3 vPos;
varying vec3 vNor;
varying vec3 vCol;
varying vec3 vEmi;
varying float vKind;
void main() {
  vPos = aPos + uOffset; vNor = aNor; vCol = aCol; vEmi = aEmi; vKind = aKind;
  gl_Position = uVP * vec4(vPos, 1.0);
}`

const SOLID_FS = `
precision highp float;
uniform float uMode;      // 0: colour below the cut, 1: depth only above it
uniform float uCut;       // world height of the cut
uniform float uTop;       // the building's full height
uniform float uLights;
uniform float uBeacon;
uniform vec3 uKeyDir;
uniform vec3 uKeyCol;
uniform vec3 uSky;
uniform vec3 uGround;
uniform vec3 uBg;
uniform vec3 uCam;
uniform vec2 uFog;
uniform vec3 uRed;
uniform vec3 uPoche;
uniform vec3 uDarkGlass;
varying vec3 vPos;
varying vec3 vNor;
varying vec3 vCol;
varying vec3 vEmi;
varying float vKind;
void main() {
  if (uMode > 0.5) {
    if (vPos.y <= uCut) discard;
    gl_FragColor = vec4(0.0);
    return;
  }
  if (vPos.y > uCut) discard;
  vec3 col;
  if (!gl_FrontFacing) {
    col = uPoche;
  } else {
    vec3 n = normalize(vNor);
    vec3 light = mix(uGround, uSky, n.y * 0.5 + 0.5) + uKeyCol * max(dot(n, uKeyDir), 0.0);
    if (vKind > 2.5) {
      // A sign: painted by day, glowing once the building is handed over.
      col = vCol * light + vCol * 0.7 * uLights;
    } else if (vKind > 0.5) {
      // A lamp: dark glass until handover, then lit from inside (the beacon
      // pulses). Lit glass glows on its own, whatever the daylight.
      float on = uLights * (vKind > 1.5 ? uBeacon : 1.0);
      col = mix(uDarkGlass * light, vCol * 0.5 + vEmi, on);
    } else {
      col = vCol * light + vEmi;
    }
  }
  if (uCut < uTop - 0.001 && uCut - vPos.y < 0.09) col = uRed;
  float f = smoothstep(uFog.x, uFog.y, distance(vPos, uCam));
  col = mix(col, uBg, f * 0.8);
  col = col / (1.0 + col * 0.2) * 1.08;
  gl_FragColor = vec4(pow(col, vec3(1.0 / 2.2)), 1.0);
}`

const LINE_VS = `
attribute vec3 aA;
attribute vec3 aB;
attribute vec3 aMeta;     // side, end, order
uniform mat4 uVP;
uniform vec2 uHalf;       // half the drawing buffer, in pixels
uniform float uWidth;     // half the line width, in pixels
uniform vec3 uOffset;
varying float vEnd;
varying float vOrder;
varying float vY;
void main() {
  vec4 pa = uVP * vec4(aA + uOffset, 1.0);
  vec4 pb = uVP * vec4(aB + uOffset, 1.0);
  vec2 d = pb.xy / pb.w * uHalf - pa.xy / pa.w * uHalf;
  float l = length(d);
  d = l > 0.0001 ? d / l : vec2(1.0, 0.0);
  vec4 p = mix(pa, pb, aMeta.y);
  vec2 off = vec2(-d.y, d.x) * aMeta.x + d * (aMeta.y * 2.0 - 1.0) * 0.5;
  p.xy += off * uWidth / uHalf * p.w;
  gl_Position = p;
  vEnd = aMeta.y;
  vOrder = aMeta.z;
  vY = mix(aA.y, aB.y, aMeta.y);
}`

const LINE_FS = `
precision highp float;
uniform float uDraw;
uniform float uCut;
uniform float uAlpha;
uniform vec3 uInk;
varying float vEnd;
varying float vOrder;
varying float vY;
void main() {
  float shown = clamp((uDraw - vOrder) * 4.0, 0.0, 1.0);
  if (vEnd > shown || vY < uCut - 0.03) discard;
  gl_FragColor = vec4(uInk * uAlpha, uAlpha);
}`

const GROUND_VS = `
attribute vec2 aXZ;
uniform mat4 uVP;
varying vec2 vXZ;
void main() {
  vXZ = aXZ;
  gl_Position = uVP * vec4(aXZ.x, 0.0, aXZ.y, 1.0);
}`

const GROUND_FS = `
precision highp float;
uniform vec4 uBox[6];     // centre x, centre z, half width, half depth
uniform float uShade[6];  // shadow strength per building (0: none)
uniform vec2 uLean;       // where the shadow falls
uniform vec3 uColor;
varying vec2 vXZ;
float box(vec2 p, vec4 b) {
  vec2 q = abs(p - b.xy) - b.zw;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
}
void main() {
  float a = 0.0;
  for (int i = 0; i < 6; i++) {
    float contact = 1.0 - smoothstep(-0.4, 0.9, box(vXZ, uBox[i]));
    float thrown = 1.0 - smoothstep(-1.0, 4.0, box(vXZ - uLean * (1.0 + float(i) * 0.35), uBox[i]));
    a = max(a, (contact * 0.2 + thrown * 0.09) * uShade[i]);
  }
  gl_FragColor = vec4(uColor * a, a);
}`

/* ---------- Building geometry ---------- */

// Which materials glow at handover: 1 = windows and lamps, 2 = the beacon,
// 3 = a sign (the hospital's), which keeps its own colour by day.
const kindOf = (name) => (/beacon/i.test(name) ? 2 : /signal/i.test(name) ? 3 : /(^|-)lit-|lamp-lens/i.test(name) ? 1 : 0)

/**
 * Lays the models out along one street: each scaled (so a floor is the same
 * height in all of them), stood on the ground and set beside the last.
 */
function layoutModels(models, gap) {
  let x = 0
  const placed = models.map(({ model, scale = 1 }) => {
    const { min, max } = model.bounds
    const w = (max[0] - min[0]) * scale
    const d = (max[2] - min[2]) * scale
    const h = (max[1] - min[1]) * scale
    const cx = x + w / 2
    x += w + gap
    return {
      model, scale, w, d, h, cx,
      // model point -> world point
      map: (px, py, pz) => [
        cx + (px - (min[0] + max[0]) / 2) * scale,
        (py - min[1]) * scale,
        (pz - (min[2] + max[2]) / 2) * scale,
      ],
    }
  })
  const shift = (x - gap) / 2
  for (const b of placed) b.cx -= shift
  return placed.map((b) => ({ ...b, map: (px, py, pz) => { const p = b.map(px, py, pz); p[0] -= shift; return p } }))
}

function buildSolid(b) {
  const out = []
  for (const part of b.model.parts) {
    const kind = kindOf(part.name)
    const { positions: P, normals: N, indices: I, color, emissive } = part
    for (let i = 0; i < I.length; i++) {
      const v = I[i] * 3
      out.push(...b.map(P[v], P[v + 1], P[v + 2]), N[v], N[v + 1], N[v + 2], ...color, ...emissive, kind)
    }
  }
  return new Float32Array(out)
}

/**
 * The drawing: every edge where two faces meet at more than ~28 degrees,
 * plus open edges (window and door outlines). Each becomes a thin quad, with
 * an order (mostly its height) that decides when it is drafted.
 */
function buildLines(b) {
  const edges = new Map()
  const key = (x, y, z) => `${Math.round(x * 500)},${Math.round(y * 500)},${Math.round(z * 500)}`
  for (const part of b.model.parts) {
    const { positions: P, indices: I } = part
    for (let t = 0; t + 2 < I.length; t += 3) {
      const tri = [I[t], I[t + 1], I[t + 2]].map((i) => b.map(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]))
      const [p0, p1, p2] = tri
      const u = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]]
      const v = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]]
      const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
      const len = Math.hypot(...n)
      if (len < 1e-8) continue
      n[0] /= len; n[1] /= len; n[2] /= len
      for (let e = 0; e < 3; e++) {
        const a = tri[e]
        const c = tri[(e + 1) % 3]
        const ka = key(...a)
        const kc = key(...c)
        const k = ka < kc ? ka + '|' + kc : kc + '|' + ka
        let edge = edges.get(k)
        if (!edge) edges.set(k, (edge = { a, c, normals: [] }))
        edge.normals.push(n)
      }
    }
  }
  const crease = Math.cos((28 * Math.PI) / 180)
  const out = []
  for (const { a, c, normals } of edges.values()) {
    let keep = normals.length === 1
    for (let i = 0; i < normals.length && !keep; i++) {
      for (let j = i + 1; j < normals.length; j++) {
        const [m, n] = [normals[i], normals[j]]
        if (m[0] * n[0] + m[1] * n[1] + m[2] * n[2] < crease) { keep = true; break }
      }
    }
    if (!keep) continue
    const low = Math.min(a[1], c[1]) / b.h
    const jitter = (Math.sin(a[0] * 12.9898 + a[2] * 78.233 + c[1] * 37.719) * 43758.5453) % 1
    const order = low * 0.78 + Math.abs(jitter) * 0.18
    // two triangles: (A,-1)(B,-1)(B,+1) (A,-1)(B,+1)(A,+1)
    for (const [side, end] of [[-1, 0], [-1, 1], [1, 1], [-1, 0], [1, 1], [1, 0]]) {
      out.push(...a, ...c, side, end, order)
    }
  }
  return new Float32Array(out)
}

/* ---------- Matrices ---------- */

function perspective(fovy, aspect, near, far) {
  const f = 1 / Math.tan(fovy / 2)
  const nf = 1 / (near - far)
  return [f / aspect, 0, 0, 0, 0, f, 0, 0, 0, 0, (far + near) * nf, -1, 0, 0, 2 * far * near * nf, 0]
}

function lookAt(eye, at) {
  const z = norm(sub(eye, at))
  const x = norm(cross([0, 1, 0], z))
  const y = cross(z, x)
  return [x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]
}

function mul(a, b) {
  const o = new Float32Array(16)
  for (let c = 0; c < 4; c++)
    for (let r = 0; r < 4; r++)
      o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]
  return o
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const mix = (a, b, t) => a + (b - a) * t

/* ---------- GL helpers ---------- */

function program(gl, vs, fs) {
  const p = gl.createProgram()
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader')
    gl.attachShader(p, s)
  }
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || 'link')
  const loc = {}
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS)
  for (let i = 0; i < n; i++) {
    const name = gl.getActiveUniform(p, i).name.replace(/\[0\]$/, '')
    loc[name] = gl.getUniformLocation(p, name)
  }
  return { p, loc }
}

function bindAttributes(gl, prog, layout) {
  const stride = layout.reduce((s, [, size]) => s + size, 0) * 4
  let offset = 0
  for (const [name, size] of layout) {
    const at = gl.getAttribLocation(prog.p, name)
    if (at >= 0) {
      gl.enableVertexAttribArray(at)
      gl.vertexAttribPointer(at, size, gl.FLOAT, false, stride, offset)
    }
    offset += size * 4
  }
  return () => {
    for (const [name] of layout) {
      const at = gl.getAttribLocation(prog.p, name)
      if (at >= 0) gl.disableVertexAttribArray(at)
    }
  }
}

const SOLID_LAYOUT = [['aPos', 3], ['aNor', 3], ['aCol', 3], ['aEmi', 3], ['aKind', 1]]
const LINE_LAYOUT = [['aA', 3], ['aB', 3], ['aMeta', 3]]

/* ---------- The scene ---------- */

/**
 * models: [{ model: loadGlb() result, scale }], in street order.
 * Returns { layout, render(state), resize(), dispose() }.
 */
export function createStreet(canvas, models, { background = '#f5f5f2', gap = 3.2 } = {}) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: false })
  if (!gl) throw new Error('WebGL unavailable')

  const solid = program(gl, SOLID_VS, SOLID_FS)
  const line = program(gl, LINE_VS, LINE_FS)
  const ground = program(gl, GROUND_VS, GROUND_FS)

  const placed = layoutModels(models, gap)
  const buildings = placed.map((b) => {
    const s = buildSolid(b)
    const l = buildLines(b)
    const sBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, sBuf)
    gl.bufferData(gl.ARRAY_BUFFER, s, gl.STATIC_DRAW)
    const lBuf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, lBuf)
    gl.bufferData(gl.ARRAY_BUFFER, l, gl.STATIC_DRAW)
    return { ...b, sBuf, sCount: s.length / 13, lBuf, lCount: l.length / 9 }
  })

  const gBuf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, gBuf)
  const G = 120
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-G, -G, G, -G, G, G, -G, -G, G, G, -G, G]), gl.STATIC_DRAW)

  const bg = toLinear(hex(background))
  const fov = (26 * Math.PI) / 180
  let width = 1
  let height = 1
  let dpr = 1

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    width = Math.max(1, Math.round(canvas.clientWidth * dpr))
    height = Math.max(1, Math.round(canvas.clientHeight * dpr))
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width
      canvas.height = height
    }
  }

  /**
   * The camera for a frame: a target, the half extents to fit (width along
   * the street, depth across it, height), and an angle. Seen at an angle, the
   * width to fit is part street width, part depth.
   */
  function camera({ center, halfW, halfD = 0, halfH, yaw, pitch, lift = 0 }, aspect) {
    const t = Math.tan(fov / 2)
    const across = halfW * Math.abs(Math.cos(yaw)) + halfD * Math.abs(Math.sin(yaw))
    const dist = Math.max(halfH / t, across / (t * aspect)) * 1.04
    const cp = Math.cos(pitch)
    const eye = [
      center[0] + Math.sin(yaw) * cp * dist,
      center[1] + Math.sin(pitch) * dist + lift,
      center[2] + Math.cos(yaw) * cp * dist,
    ]
    const vp = mul(perspective(fov, aspect, Math.max(0.5, dist * 0.05), dist * 6), lookAt(eye, [center[0], center[1] + lift * 0.4, center[2]]))
    return { vp, eye, dist }
  }

  /**
   * state: {
   *   buildings: [{ draw, cut, lights }],
   *   frame: { center, halfW, halfH, yaw, pitch },
   *   beacon: 0..1, warmth: 0..1,
   *   size: [w, h]  optional: draw into that corner of the canvas only
   * }
   */
  function render(state) {
    const [vw, vh] = state.size || [width, height]
    gl.viewport(0, 0, vw, vh)
    gl.clearColor(0, 0, 0, 0)
    gl.clearDepth(1)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)

    const { vp, eye, dist } = camera(state.frame, vw / vh)
    const warmth = state.warmth || 0
    const keyDir = norm([-0.55, mix(0.78, 0.5, warmth), 0.62])
    const keyCol = [mix(1.05, 1.15, warmth), mix(1.0, 0.9, warmth), mix(0.92, 0.66, warmth)]
    const sky = [mix(0.4, 0.36, warmth), mix(0.44, 0.38, warmth), mix(0.52, 0.46, warmth)]
    const groundCol = [0.2, 0.18, 0.16]

    // 1. The ground: no surface of its own, only the shadows on the page.
    gl.disable(gl.DEPTH_TEST)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.useProgram(ground.p)
    gl.uniformMatrix4fv(ground.loc.uVP, false, vp)
    // Up to six buildings cast a shadow (the shader's limit).
    const boxes = new Float32Array(24)
    const shade = new Float32Array(6)
    buildings.forEach((b, i) => {
      if (i > 5) return
      boxes.set([b.cx + (state.buildings[i]?.x || 0), 0, b.w / 2 - 0.3, b.d / 2 - 0.3], i * 4)
      shade[i] = Math.min(1, (state.buildings[i]?.cut || 0) * 1.4)
    })
    gl.uniform4fv(ground.loc.uBox, boxes)
    gl.uniform1fv(ground.loc.uShade, shade)
    gl.uniform2fv(ground.loc.uLean, [keyDir[0] * -1.6, keyDir[2] * -1.6])
    gl.uniform3fv(ground.loc.uColor, SHADOW)
    gl.bindBuffer(gl.ARRAY_BUFFER, gBuf)
    const at = gl.getAttribLocation(ground.p, 'aXZ')
    gl.enableVertexAttribArray(at)
    gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0)
    gl.drawArrays(gl.TRIANGLES, 0, 6)
    gl.disableVertexAttribArray(at)

    // 2. The built part of each model, then 3. the unbuilt part as depth
    // only, so the drawing above the cut hides its own back lines.
    gl.enable(gl.DEPTH_TEST)
    gl.depthFunc(gl.LEQUAL)
    gl.disable(gl.BLEND)
    gl.useProgram(solid.p)
    const L = solid.loc
    gl.uniformMatrix4fv(L.uVP, false, vp)
    gl.uniform3fv(L.uKeyDir, keyDir)
    gl.uniform3fv(L.uKeyCol, keyCol)
    gl.uniform3fv(L.uSky, sky)
    gl.uniform3fv(L.uGround, groundCol)
    gl.uniform3fv(L.uBg, bg)
    gl.uniform3fv(L.uCam, eye)
    gl.uniform2fv(L.uFog, [dist * 1.1, dist * 3.2])
    gl.uniform3fv(L.uRed, RED)
    gl.uniform3fv(L.uPoche, POCHE)
    gl.uniform3fv(L.uDarkGlass, DARK_GLASS)
    gl.uniform1f(L.uBeacon, state.beacon ?? 1)

    for (const mode of [0, 1]) {
      if (mode === 1) {
        gl.colorMask(false, false, false, false)
        gl.enable(gl.POLYGON_OFFSET_FILL)
        gl.polygonOffset(1.5, 2)
      }
      gl.uniform1f(L.uMode, mode)
      buildings.forEach((b, i) => {
        const s = state.buildings[i] || {}
        const draw = s.draw || 0
        const cutY = (s.cut || 0) * (b.h + 0.01) - (s.cut > 0 ? 0 : 0.01)
        if (mode === 0 && !(s.cut > 0)) return
        if (mode === 1 && (draw <= 0 || s.cut >= 1)) return
        gl.uniform1f(L.uCut, cutY)
        gl.uniform1f(L.uTop, b.h)
        gl.uniform1f(L.uLights, s.lights || 0)
        gl.uniform3f(L.uOffset, s.x || 0, 0, 0)
        gl.bindBuffer(gl.ARRAY_BUFFER, b.sBuf)
        const off = bindAttributes(gl, solid, SOLID_LAYOUT)
        gl.drawArrays(gl.TRIANGLES, 0, b.sCount)
        off()
      })
    }
    gl.colorMask(true, true, true, true)
    gl.disable(gl.POLYGON_OFFSET_FILL)

    // 4. The drawing, over what is not yet built.
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.depthMask(false)
    gl.useProgram(line.p)
    gl.uniformMatrix4fv(line.loc.uVP, false, vp)
    gl.uniform2fv(line.loc.uHalf, [vw / 2, vh / 2])
    gl.uniform1f(line.loc.uWidth, 0.62 * dpr)
    gl.uniform3fv(line.loc.uInk, INK)
    buildings.forEach((b, i) => {
      const s = state.buildings[i] || {}
      const draw = s.draw || 0
      if (draw <= 0 || s.cut >= 1) return
      gl.uniform1f(line.loc.uDraw, draw * 1.25)
      gl.uniform1f(line.loc.uCut, (s.cut || 0) * b.h)
      gl.uniform1f(line.loc.uAlpha, 0.82)
      gl.uniform3f(line.loc.uOffset, s.x || 0, 0, 0)
      gl.bindBuffer(gl.ARRAY_BUFFER, b.lBuf)
      const off = bindAttributes(gl, line, LINE_LAYOUT)
      gl.drawArrays(gl.TRIANGLES, 0, b.lCount)
      off()
    })
    gl.depthMask(true)
  }

  function dispose() {
    for (const b of buildings) {
      gl.deleteBuffer(b.sBuf)
      gl.deleteBuffer(b.lBuf)
    }
    gl.deleteBuffer(gBuf)
    for (const p of [solid, line, ground]) gl.deleteProgram(p.p)
    gl.getExtension('WEBGL_lose_context')?.loseContext()
  }

  resize()
  return {
    aspect: () => width / height,
    layout: buildings.map(({ cx, w, d, h }) => ({ cx, w, d, h })),
    render,
    resize,
    dispose,
  }
}
