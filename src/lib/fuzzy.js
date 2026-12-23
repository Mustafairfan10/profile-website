/**
 * A forgiving search for the product catalogue. People type fast, on phones,
 * and in more than one spelling ("visting crads", "diarys", "rollup"), so a
 * query matches when its words are close to the words of an item:
 * - case, accents and punctuation are ignored, and plurals fold ("boxes" is "box");
 * - a word still being typed matches the start of a word ("broch");
 * - typos are forgiven by edit distance (a swap, a missing, extra or wrong
 *   letter), more of them the longer the word;
 * - a few everyday names map to the catalogue's own ("visiting" cards, "flex").
 * Every word must match; when none can, the items matching any word are shown
 * instead. When the words were guessed, the guess is returned so the page can
 * say what it searched for.
 */

/* Everyday names mapped to the words the catalogue uses. */
const SYNONYMS = {
  visiting: 'business',
  tshirt: 'polo',
  shirt: 'polo',
  tee: 'polo',
  cup: 'mug',
  flask: 'bottle',
  banner: 'panaflex',
  flex: 'panaflex',
  sign: 'signage',
  board: 'signage',
  standy: 'standee',
  booth: 'stall',
  stand: 'standee',
  planner: 'diary',
  journal: 'diary',
  leaflet: 'flyer',
  pamphlet: 'flyer',
  magazine: 'book',
  giveaway: 'gift',
  hamper: 'gift',
  carton: 'box',
}

const stem = (w) => {
  if (w.length > 4 && w.endsWith('ies')) return `${w.slice(0, -3)}y`
  if (w.length > 4 && /(ses|xes|ches|shes)$/.test(w)) return w.slice(0, -2)
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1)
  return w
}

/** Lowercase words without accents or punctuation, plurals folded. */
const words = (text) =>
  String(text ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map(stem)

/* Edit distance with swaps (optimal string alignment), giving up past max. */
function distance(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1
  let prev2 = null
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j)
  for (let i = 1; i <= a.length; i++) {
    const row = [i]
    let best = i
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      let d = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + cost)
      if (prev2 && i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d = Math.min(d, prev2[j - 2] + 1)
      row.push(d)
      if (d < best) best = d
    }
    if (best > max) return max + 1
    prev2 = prev
    prev = row
  }
  return prev[b.length]
}

const allowed = (len) => (len <= 3 ? 0 : len <= 5 ? 1 : 2)

/* How well one typed word fits one catalogue word: 0 (not at all) to 1, and
   whether that fit was a guess (a typo forgiven) rather than what was typed. */
function fit(q, w) {
  if (q === w) return [1, false]
  if (w.startsWith(q)) return [q.length >= 2 ? 0.85 : 0, false]
  if (q.length >= 4 && w.includes(q)) return [0.7, false]
  const max = allowed(q.length)
  if (!max) return [0, false]
  const d = distance(q, w, max)
  if (d <= max) return [0.65 - d * 0.1, true]
  // A word still being typed, with a typo in it: "brohc" for brochure.
  if (q.length >= 4 && w.length > q.length && distance(q, w.slice(0, q.length), 1) <= 1) return [0.4, true]
  return [0, false]
}

/* The catalogue's word for an everyday one, typos forgiven ("visting"). */
function synonymOf(w) {
  if (SYNONYMS[w]) return SYNONYMS[w]
  if (w.length < 5) return ''
  for (const key in SYNONYMS) if (distance(w, key, allowed(w.length)) <= allowed(w.length)) return SYNONYMS[key]
  return ''
}

/* The words of one text, folded, each with its spelling as written. Joined
   forms are added too, so "rollup" finds "Roll-up" and "tshirt" "T-shirt". */
function indexWords(text, weight, into) {
  const raw = String(text ?? '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const spelled = [
    ...raw.replace(/[^a-z0-9]+/g, ' ').split(' '),
    ...(raw.match(/[a-z0-9]+(?:[-'’][a-z0-9]+)+/g) || []).map((w) => w.replace(/[-'’]/g, '')),
  ].filter(Boolean)
  for (const w of spelled) {
    const key = stem(w)
    if ((into.get(key)?.[1] ?? 0) < weight) into.set(key, [w, weight])
  }
}

/**
 * Build a search over items. textOf(item) gives the texts an item is found
 * by, most telling first (its name): words in the first count in full, words
 * in the rest a little less, so a product named for the word leads.
 * Returns query => { results, guess }: results in order of fit (ties keep the
 * catalogue's order), and guess, the words searched for if any were guessed.
 */
export function makeSearch(items, textOf) {
  const index = items.map((item) => {
    const own = new Map()
    ;[].concat(textOf(item)).forEach((text, i) => indexWords(text, i === 0 ? 1 : 0.75, own))
    return { item, own }
  })

  return (query) => {
    const typed = words(query)
    if (!typed.length) return { results: items, guess: '' }
    // Each typed word, and the catalogue's word for it if it is an everyday one.
    const asked = typed.map((w) => [w, synonymOf(w)].filter(Boolean))

    const scored = index.map(({ item, own }, order) => {
      let total = 0
      let hits = 0
      let guessed = false
      const best = asked.map((alts) => {
        let top = [0, false, '']
        alts.forEach((q, alt) => {
          for (const [w, [spelt, weight]] of own) {
            const [s, g] = fit(q, w)
            const score = s * weight * (alt ? 0.9 : 1)
            if (score > top[0]) top = [score, g || alt > 0, spelt]
          }
        })
        if (top[0] > 0) {
          total += top[0]
          hits += 1
          guessed ||= top[1]
        }
        return top
      })
      return { item, order, total, hits, guessed, best }
    })

    let found = scored.filter((s) => s.hits === asked.length)
    let partial = false
    if (!found.length) {
      found = scored.filter((s) => s.hits > 0)
      partial = found.length > 0
    }
    found.sort((a, b) => b.total - a.total || a.order - b.order)

    const lead = found[0]
    const guess =
      lead && (lead.guessed || partial)
        ? lead.best
            .filter((b) => b[0] > 0)
            .map((b) => b[2])
            .join(' ')
        : ''
    return { results: found.map((s) => s.item), guess }
  }
}
