/**
 * Photo paths. Each image in /public/images ships in two widths:
 * name.webp (1400px) and name-sm.webp (720px). Names come from the data files.
 * Only plain names are accepted, so a data value can never point elsewhere.
 */
const SAFE = /^[a-z0-9-]+$/

const base = (name) => (SAFE.test(name) ? `/images/${name}` : '/images/press-orange')

export const imageSrc = (name) => `${base(name)}.webp`

export const imageSrcSet = (name) => `${base(name)}-sm.webp 720w, ${base(name)}.webp 1400w`
