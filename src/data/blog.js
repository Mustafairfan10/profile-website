/**
 * The journal. DRAFTS for launch: six practical notes, one or two per
 * division, written from the brief. The client should review each before
 * publishing, and replace the stand-in photographs with their own.
 *
 * A body is a list of blocks: { p } a paragraph, { h } a subheading,
 * { list } a short list.
 */
export const POSTS = [
  {
    slug: 'choosing-paper-for-business-cards',
    title: 'Choosing paper for business cards that feel right in the hand',
    division: 'print',
    date: '2026-12-08',
    image: 'cards-premium',
    excerpt: 'Weight, finish and colour decide how a card is remembered long before anyone reads it. A short guide to getting them right.',
    body: [
      { p: 'A business card is often the first thing of yours a client holds. Before they read your name, they have already felt the weight of the stock and the texture of its surface, and formed an impression of the business behind it.' },
      { h: 'Start with weight' },
      { p: 'Card stock is measured in grams per square metre (gsm). Most everyday cards sit around 300 to 350 gsm; anything heavier reads as premium, and duplexed stocks, two sheets laminated together, give a satisfying thickness without bending.' },
      { h: 'Then the finish' },
      { list: ['Matte: calm, easy to write on, and kind to photography.', 'Uncoated: natural and tactile, ideal for letterpress and foil.', 'Soft-touch lamination: velvety and durable, best for dark designs.', 'Gloss: vivid colour, though it shows fingerprints.'] },
      { h: 'Small details that matter' },
      { p: 'Spot UV, foil and embossing draw the eye to one element, usually the logo. Use one of them, not all three. Ask to see a printed proof on the actual stock before the full run: colours shift from screen to paper, and a proof is the only honest test.' },
      { p: 'Our print team keeps a sample library of stocks and finishes at the studio in Blue Area. Bring your design, or your idea for one, and we will help you choose.' },
    ],
  },
  {
    slug: 'planning-a-corporate-event-timeline',
    title: 'Planning a corporate event: a working timeline',
    division: 'events',
    date: '2026-11-24',
    image: 'conf-hall',
    excerpt: 'From the first brief to the morning after, the order in which decisions are made shapes the whole day. Here is the sequence we follow.',
    body: [
      { p: 'Most event problems are timing problems. A venue booked before the guest list is settled, or print ordered before the programme is final, creates work twice. Planning in the right order removes most of the stress.' },
      { h: 'Eight to twelve weeks out' },
      { list: ['Agree the purpose, audience and budget in one page.', 'Shortlist venues against guest numbers and the city.', 'Fix the date and confirm the venue.'] },
      { h: 'Four to eight weeks out' },
      { list: ['Design the programme, stage and branding.', 'Confirm speakers, AV and catering.', 'Send invitations and open registration.'] },
      { h: 'The final fortnight' },
      { p: 'Lock the run of show, print backdrops, badges and signage, and brief every supplier on the same timeline. A rehearsal on the day before catches most of what would otherwise go wrong in front of guests.' },
      { p: 'Because print and merchandise are made in-house at Profile, the last-minute changes that always come can be absorbed without a new supplier in the chain.' },
    ],
  },
  {
    slug: 'office-interiors-that-work',
    title: 'Office interiors that work as hard as the people in them',
    division: 'spaces',
    date: '2026-11-10',
    image: 'office-wood',
    excerpt: 'A good office is planned around how a team actually works: where it meets, where it concentrates and how visitors are received.',
    body: [
      { p: 'An office fit-out is a long-term decision. Done well, it makes daily work easier and tells visitors who you are the moment they step in. Done in a hurry, it is lived with for years.' },
      { h: 'Begin with how the team works' },
      { p: 'Before any drawing, we spend time understanding the day: how many people are in at once, how often they meet, what needs quiet and what needs to be close together. The plan follows from those answers.' },
      { h: 'Three zones to get right' },
      { list: ['Reception: the first impression, and the place for your brand.', 'Focus space: desks with good light, acoustics and storage.', 'Meeting space: rooms sized for how meetings really happen.'] },
      { h: 'Materials that age well' },
      { p: 'Timber, stone and good joinery outlast trends. Spend on what people touch every day, such as desks, doors and handles, and keep the rest simple.' },
      { p: 'Our studio takes projects from first sketch to final handover, with joinery made by teams we have worked with for years.' },
    ],
  },
  {
    slug: 'corporate-gifts-people-keep',
    title: 'Corporate gifts people actually keep',
    division: 'merch',
    date: '2026-10-27',
    image: 'giftbox-white',
    excerpt: 'The best branded gifts are useful, well made and quietly branded. How to choose items that stay on desks rather than in drawers.',
    body: [
      { p: 'A gift with your name on it keeps working for as long as it is used. The aim is simple: choose something people want to keep, and brand it with restraint.' },
      { h: 'Useful first' },
      { p: 'Notebooks, good pens, drinkware and desk items are used every day. Novelty items are fun for a week. When in doubt, choose the everyday object and make it a better version than the recipient would buy themselves.' },
      { h: 'Brand it quietly' },
      { list: ['Deboss or foil a small logo rather than printing it large.', 'Match the finish to the object: embroidery on fabric, engraving on metal.', 'Let the packaging carry the colour, not the product.'] },
      { h: 'Allow enough time' },
      { p: 'Sourcing, sampling and finishing take longer than most expect. For quantities in the hundreds, start four to six weeks before the date you need them.' },
    ],
  },
  {
    slug: 'facility-management-checklist',
    title: 'A simple checklist for well-kept office buildings',
    division: 'facilities',
    date: '2026-10-13',
    image: 'window-clean',
    excerpt: 'Daily, weekly and monthly: the routine that keeps a building clean, safe and running without anyone having to think about it.',
    body: [
      { p: 'A well-kept building is one nobody notices. The work happens on a routine, before problems appear, and it is done to the same standard every time.' },
      { h: 'Every day' },
      { list: ['Cleaning of work areas, kitchens and washrooms.', 'Reception and front desk staffed and tidy.', 'A walk-round to report anything broken.'] },
      { h: 'Every week' },
      { list: ['Deep clean of high-traffic areas.', 'Check of lighting, doors and fixtures.', 'Waste and recycling collections confirmed.'] },
      { h: 'Every month and season' },
      { p: 'Service the air conditioning, check electrical and plumbing systems, and schedule pest control and grounds work. Keeping a simple log means nothing is missed when people change.' },
      { p: 'Our facilities team can take on the whole routine, or one part of it, with our own trained staff.' },
    ],
  },
  {
    slug: 'preparing-print-ready-files',
    title: 'Preparing print-ready files: what your printer needs',
    division: 'print',
    date: '2026-09-29',
    image: 'brochure',
    excerpt: 'Bleed, resolution and colour mode: the three checks that save a print job from delays and reprints.',
    body: [
      { p: 'Most delays in print come from files that are not ready for press. A few checks before you send a file save days.' },
      { h: 'Add bleed' },
      { p: 'Anything that runs to the edge of the page should extend 3 mm beyond the trim line. Without bleed, a thin white edge can appear after cutting.' },
      { h: 'Check resolution' },
      { p: 'Photographs should be 300 dpi at the size they will print. An image that looks sharp on screen can print soft if it was taken from a website.' },
      { h: 'Use the right colour mode' },
      { list: ['Set documents in CMYK, not RGB.', 'Convert text and logos to outlines, or embed the fonts.', 'Export a press-quality PDF.'] },
      { p: 'Not sure your file is ready? Upload it with your enquiry and our pre-press team will check it before anything is printed.' },
    ],
  },
]

export const postBySlug = (slug) => POSTS.find((p) => p.slug === slug)
export const postPath = (p) => `/blog/${p.slug}`

/** Minutes to read, at about 220 words a minute. */
export function readingTime(post) {
  const words = post.body
    .map((b) => b.p || b.h || (b.list || []).join(' '))
    .join(' ')
    .split(/\s+/).length
  return Math.max(1, Math.round(words / 220))
}

export function formatDate(iso) {
  return new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
