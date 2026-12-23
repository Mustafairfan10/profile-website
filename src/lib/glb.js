/**
 * A small reader for the studio's building models (assets/*.glb).
 *
 * The models are plain glTF 2.0 binaries: untextured, flat-coloured meshes
 * with an emissive glow on their lit windows. This reads only what the
 * street scene draws (positions, normals, indices, base and emissive colour)
 * and leaves out the invisible collider meshes the files also carry.
 *
 * Returns { parts, bounds } in the model's own units, every part already
 * moved into world space:
 *   parts:  [{ positions, normals, indices, name, color, emissive }]
 *   bounds: { min: [x, y, z], max: [x, y, z] }
 */

const GLB_MAGIC = 0x46546c67 // 'glTF'
const CHUNK_JSON = 0x4e4f534a
const CHUNK_BIN = 0x004e4942

const COMPONENTS = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT4: 16 }
const ARRAYS = {
  5121: Uint8Array,
  5123: Uint16Array,
  5125: Uint32Array,
  5126: Float32Array,
}

// Helper geometry for physics, never drawn.
const HIDDEN = /^(collider|collision)/i

export async function loadGlb(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Model ${url}: ${res.status}`)
  return parseGlb(await res.arrayBuffer())
}

export function parseGlb(buffer) {
  const view = new DataView(buffer)
  if (view.getUint32(0, true) !== GLB_MAGIC) throw new Error('Not a GLB file')

  let json
  let bin
  for (let at = 12; at < view.byteLength; ) {
    const length = view.getUint32(at, true)
    const type = view.getUint32(at + 4, true)
    const start = at + 8
    if (type === CHUNK_JSON) json = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, start, length)))
    else if (type === CHUNK_BIN) bin = { buffer, offset: start }
    at = start + length
  }
  if (!json || !bin) throw new Error('GLB is missing a chunk')

  const read = (index) => readAccessor(json, bin, index)
  const parts = []
  const min = [Infinity, Infinity, Infinity]
  const max = [-Infinity, -Infinity, -Infinity]

  const visit = (nodeIndex, parent) => {
    const node = json.nodes[nodeIndex]
    if (HIDDEN.test(node.name || '')) return
    const world = multiply(parent, localMatrix(node))
    if (node.mesh != null) {
      for (const prim of json.meshes[node.mesh].primitives) {
        if ((prim.mode ?? 4) !== 4 || prim.attributes.POSITION == null) continue
        const material = json.materials?.[prim.material] || {}
        const pbr = material.pbrMetallicRoughness || {}
        const base = pbr.baseColorFactor || [1, 1, 1, 1]
        if (base[3] === 0) continue // fully transparent: a helper, not a surface

        const positions = transformPoints(read(prim.attributes.POSITION), world)
        const normals = prim.attributes.NORMAL != null ? transformNormals(read(prim.attributes.NORMAL), world) : null
        const count = positions.length / 3
        let indices = prim.indices != null ? read(prim.indices) : null
        if (!indices) {
          indices = new Uint32Array(count)
          for (let i = 0; i < count; i++) indices[i] = i
        }
        for (let i = 0; i < positions.length; i += 3) {
          for (let k = 0; k < 3; k++) {
            const v = positions[i + k]
            if (v < min[k]) min[k] = v
            if (v > max[k]) max[k] = v
          }
        }
        const strength = material.extensions?.KHR_materials_emissive_strength?.emissiveStrength ?? 1
        const emissive = (material.emissiveFactor || [0, 0, 0]).map((c) => c * strength)
        parts.push({
          name: material.name || node.name || '',
          positions,
          normals: normals || flatNormals(positions, indices),
          indices: Uint32Array.from(indices),
          color: base.slice(0, 3),
          emissive,
        })
      }
    }
    for (const child of node.children || []) visit(child, world)
  }

  const scene = json.scenes?.[json.scene ?? 0]
  for (const root of scene?.nodes || []) visit(root, IDENTITY)
  return { parts, bounds: { min, max } }
}

/* ---------- Accessors ---------- */

function readAccessor(json, bin, index) {
  const acc = json.accessors[index]
  const Array_ = ARRAYS[acc.componentType]
  const size = COMPONENTS[acc.type]
  const out = new Array_(acc.count * size)
  if (acc.bufferView == null) return out
  const bv = json.bufferViews[acc.bufferView]
  const bytes = Array_.BYTES_PER_ELEMENT
  const stride = bv.byteStride || size * bytes
  const start = bin.offset + (bv.byteOffset || 0) + (acc.byteOffset || 0)
  const view = new DataView(bin.buffer)
  const get = {
    5121: (o) => view.getUint8(o),
    5123: (o) => view.getUint16(o, true),
    5125: (o) => view.getUint32(o, true),
    5126: (o) => view.getFloat32(o, true),
  }[acc.componentType]
  for (let i = 0; i < acc.count; i++) {
    const o = start + i * stride
    for (let k = 0; k < size; k++) out[i * size + k] = get(o + k * bytes)
  }
  return out
}

/* ---------- Matrices (column-major, as glTF stores them) ---------- */

const IDENTITY = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]

function localMatrix(node) {
  if (node.matrix) return node.matrix
  const [x, y, z, w] = node.rotation || [0, 0, 0, 1]
  const [sx, sy, sz] = node.scale || [1, 1, 1]
  const [tx, ty, tz] = node.translation || [0, 0, 0]
  return [
    (1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
    2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
    2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0,
    tx, ty, tz, 1,
  ]
}

function multiply(a, b) {
  const out = new Array(16)
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]
    }
  }
  return out
}

function transformPoints(src, m) {
  const out = new Float32Array(src.length)
  for (let i = 0; i < src.length; i += 3) {
    const x = src[i], y = src[i + 1], z = src[i + 2]
    out[i] = m[0] * x + m[4] * y + m[8] * z + m[12]
    out[i + 1] = m[1] * x + m[5] * y + m[9] * z + m[13]
    out[i + 2] = m[2] * x + m[6] * y + m[10] * z + m[14]
  }
  return out
}

function transformNormals(src, m) {
  // Fine for the rotations and uniform scales these models use.
  const out = new Float32Array(src.length)
  for (let i = 0; i < src.length; i += 3) {
    const x = src[i], y = src[i + 1], z = src[i + 2]
    const nx = m[0] * x + m[4] * y + m[8] * z
    const ny = m[1] * x + m[5] * y + m[9] * z
    const nz = m[2] * x + m[6] * y + m[10] * z
    const l = Math.hypot(nx, ny, nz) || 1
    out[i] = nx / l
    out[i + 1] = ny / l
    out[i + 2] = nz / l
  }
  return out
}

function flatNormals(positions, indices) {
  const out = new Float32Array(positions.length)
  for (let t = 0; t + 2 < indices.length; t += 3) {
    const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3]
    const ux = positions[b] - positions[a], uy = positions[b + 1] - positions[a + 1], uz = positions[b + 2] - positions[a + 2]
    const vx = positions[c] - positions[a], vy = positions[c + 1] - positions[a + 1], vz = positions[c + 2] - positions[a + 2]
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx
    const l = Math.hypot(nx, ny, nz) || 1
    for (const v of [a, b, c]) {
      out[v] = nx / l
      out[v + 1] = ny / l
      out[v + 2] = nz / l
    }
  }
  return out
}
