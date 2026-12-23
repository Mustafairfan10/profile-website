/** Break a short hero line into two balanced lines. */
export function splitTitle(t) {
  const words = t.split(' ')
  if (words.length < 3) return [t]
  const mid = Math.ceil(words.length / 2)
  return [words.slice(0, mid).join(' '), words.slice(mid).join(' ')]
}
