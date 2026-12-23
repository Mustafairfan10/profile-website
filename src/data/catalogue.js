/**
 * Product catalogue (brief §9.6), case studies (§9.4) and gallery (§9.5).
 * Stand-in content until the client's product list, photos and case study
 * arrive. Every record is shaped like the planned CMS content model.
 */

export const PRODUCT_CATEGORIES = [
  { slug: 'business-cards', name: 'Business cards', division: 'print' },
  { slug: 'letterheads-envelopes', name: 'Letterheads and envelopes', division: 'print' },
  { slug: 'brochures-catalogues', name: 'Brochures and catalogues', division: 'print' },
  { slug: 'books-reports', name: 'Books and reports', division: 'print' },
  { slug: 'packaging', name: 'Packaging', division: 'print' },
  { slug: 'signage-panaflex', name: 'Signage and panaflex', division: 'print' },
  { slug: 'notebooks-diaries', name: 'Notebooks and diaries', division: 'merch' },
  { slug: 'pens-desk', name: 'Pens and desk items', division: 'merch' },
  { slug: 'apparel-uniforms', name: 'Apparel and uniforms', division: 'merch' },
  { slug: 'gift-boxes', name: 'Gift boxes', division: 'merch' },
  { slug: 'backdrops-standees', name: 'Backdrops and standees', division: 'events' },
  { slug: 'exhibition-stalls', name: 'Exhibition stalls', division: 'events' },
]

export const PRODUCTS = [
  { id: 'std-cards', image: 'cards-studio', name: 'Standard business cards', spec: '350gsm matte, 100–1,000 cards', category: 'business-cards' },
  { id: 'premium-cards', image: 'cards-premium', name: 'Premium business cards', spec: 'Spot UV, foil or emboss', category: 'business-cards' },
  { id: 'textured-cards', image: 'cards-stone', name: 'Textured stock cards', spec: 'Linen or felt-marked, 400gsm', category: 'business-cards' },
  { id: 'letterhead-set', image: 'letterhead-studio', name: 'Letterhead set', spec: 'Letterheads, envelopes, compliment slips', category: 'letterheads-envelopes' },
  { id: 'envelopes', image: 'envelope-kraft', name: 'Branded envelopes', spec: 'DL, A4 and A5, window or plain', category: 'letterheads-envelopes' },
  { id: 'brochure', image: 'brochure', name: 'Corporate brochure', spec: '8–24 pages, saddle-stitched', category: 'brochures-catalogues' },
  { id: 'folder', image: 'folder', name: 'Presentation folder', spec: 'With pocket and card slot', category: 'brochures-catalogues' },
  { id: 'flyers', image: 'flyers', name: 'Flyers and leaflets', spec: 'A4, A5 or DL, single or folded', category: 'brochures-catalogues' },
  { id: 'profile-book', image: 'book-studio', name: 'Company profile book', spec: 'Hardbound or perfect-bound', category: 'books-reports' },
  { id: 'annual-report', image: 'report-white', name: 'Annual report', spec: 'Perfect-bound, uncoated or silk', category: 'books-reports' },
  { id: 'food-box', image: 'food-box', name: 'Kraft food boxes', spec: 'Takeaway and lunch boxes, printed or plain', category: 'packaging' },
  { id: 'rigid-box', image: 'giftbox-white', name: 'Rigid gift box', spec: 'Wrapped board, magnetic close', category: 'packaging' },
  { id: 'paper-bags', image: 'paperbag-studio', name: 'Branded paper bags', spec: 'Kraft or laminated, rope handles', category: 'packaging' },
  { id: 'panaflex', image: 'expo-3', name: 'Panaflex sign', spec: 'Backlit or front-lit, any size', category: 'signage-panaflex' },
  { id: 'rollup', image: 'expo-1', name: 'Roll-up standee', spec: '850 × 2000mm with carry case', category: 'signage-panaflex' },
  { id: 'diary', image: 'diary-studio', name: 'Executive diary', spec: 'Dated or undated, debossed cover', category: 'notebooks-diaries' },
  { id: 'notebook', image: 'notebook-studio', name: 'Branded notebook', spec: 'A5, hard cover, elastic band', category: 'notebooks-diaries' },
  { id: 'pen-set', image: 'fountain-pen', name: 'Metal pen set', spec: 'Laser-engraved, gift boxed', category: 'pens-desk' },
  { id: 'desk-set', image: 'desk-organiser', name: 'Desk organiser set', spec: 'Wood or leatherette', category: 'pens-desk' },
  { id: 'polo', image: 'polo', name: 'Embroidered polo', spec: 'Pique cotton, chest logo', category: 'apparel-uniforms' },
  { id: 'tshirt', image: 'tshirt-studio', name: 'Printed T-shirt', spec: 'Cotton, screen or DTF printed', category: 'apparel-uniforms' },
  { id: 'cap', image: 'cap', name: 'Branded cap', spec: 'Embroidered, adjustable', category: 'apparel-uniforms' },
  { id: 'gift-box', image: 'giftbox-ribbon', name: 'Executive gift box', spec: 'Curated set, custom insert', category: 'gift-boxes' },
  { id: 'welcome-kit', image: 'tote-plain', name: 'Welcome kit', spec: 'Notebook, pen, bottle, tote', category: 'gift-boxes' },
  { id: 'backdrop', image: 'stage-gala', name: 'Stage backdrop', spec: 'Fabric or flex, framed', category: 'backdrops-standees' },
  { id: 'step-repeat', image: 'stage-lights', name: 'Step-and-repeat wall', spec: 'Media wall with logo grid', category: 'backdrops-standees' },
  { id: 'shell-stall', image: 'expo-2', name: 'Shell-scheme stall', spec: '3×3m, graphics included', category: 'exhibition-stalls' },
  { id: 'custom-stall', image: 'conf-hall', name: 'Custom-built stall', spec: 'Designed and built to brief', category: 'exhibition-stalls' },
]

export const categoryBySlug = (slug) => PRODUCT_CATEGORIES.find((c) => c.slug === slug)

export const CASE_STUDIES = [
  {
    slug: 'undp-annual-report-launch',
    image: 'books-dark',
    client: 'UNDP',
    title: 'Annual report and launch',
    divisions: ['print', 'events'],
    year: 'TBC', // TODO
    filmUrl: '', // TODO: 60–90 second film
    summary: 'A flagship report printed, bound and delivered on a fixed date, then launched to partners in one evening.',
    story: [
      {
        label: 'The challenge',
        title: 'What they needed',
        text: 'A substantial annual report for partners and government, to a strict brand standard, with a launch date that could not move.',
      },
      {
        label: 'Our approach',
        title: 'What we did',
        text: 'One team from proof to podium: colour-checked press runs, hand-finished binding, then the launch venue, backdrop and guest kits from our events and merchandise divisions.',
      },
      {
        label: 'The result',
        title: 'What changed',
        text: 'Every copy delivered ahead of the launch, a single point of contact throughout and an evening that reflected the work inside the report.',
      },
    ],
    // TODO: real figures from the client
    stats: [
      { value: '1', label: 'Team, from print to launch' },
      { value: '0', label: 'Missed deadlines' },
      { value: '2', label: 'Divisions working together' },
    ],
    quote: {
      text: 'They treated our report as if it carried their own name. Everything arrived checked, on time and exactly as agreed.',
      name: 'Communications team',
      org: 'UNDP',
    },
    gallery: [
      { image: 'press-hands', caption: 'On press' },
      { image: 'books-stack', caption: 'Bound and checked' },
      { image: 'books-closeup', caption: 'Finishing detail' },
      { image: 'conf-hall', caption: 'The launch venue' },
      { image: 'stage-gala', caption: 'Launch evening' },
      { image: 'handshake', caption: 'Handover' },
    ],
  },
  {
    slug: 'head-office-interior',
    image: 'office-wood',
    client: 'Corporate client',
    title: 'Head office interior',
    divisions: ['spaces'],
    year: 'TBC',
    filmUrl: '',
    summary: 'A working head office redesigned floor by floor, without stopping the business inside it.',
    story: [
      { label: 'The challenge', title: 'What they needed', text: 'A modern, welcoming head office delivered in phases while staff kept working.' },
      { label: 'Our approach', title: 'What we did', text: 'Phased design and night-shift builds, with joinery made in-house and a single site lead.' },
      { label: 'The result', title: 'What changed', text: 'A calm, bright workplace handed over floor by floor, on budget.' },
    ],
    stats: [
      { value: '3', label: 'Floors, phased handover' },
      { value: '0', label: 'Days of lost work' },
      { value: '1', label: 'Site lead, start to finish' },
    ],
    quote: { text: 'We kept working the whole time and barely noticed the builders were there.', name: 'Office manager', org: 'Corporate client' },
    gallery: [
      { image: 'drawings', caption: 'Drawings' },
      { image: 'joinery', caption: 'Joinery, made in-house' },
      { image: 'reception-green', caption: 'Reception' },
      { image: 'boardroom-wood', caption: 'Boardroom' },
      { image: 'office-open', caption: 'Open floor' },
      { image: 'lobby', caption: 'Lobby' },
    ],
  },
  {
    slug: 'conference-and-exhibition',
    image: 'conf-hall',
    client: 'Development-sector client',
    title: 'Conference and exhibition',
    divisions: ['events', 'merch'],
    year: 'TBC',
    filmUrl: '',
    summary: 'A two-day conference with an exhibition hall, staged and supplied by one partner.',
    story: [
      { label: 'The challenge', title: 'What they needed', text: 'A national conference with partner stalls, delegate kits and a tight build window.' },
      { label: 'Our approach', title: 'What we did', text: 'Stage, stalls, signage and kits produced together, with an overnight build and a crew on the floor.' },
      { label: 'The result', title: 'What changed', text: 'Doors opened on time with every stall dressed and every delegate kitted.' },
    ],
    stats: [
      { value: '2', label: 'Days, one crew' },
      { value: '1', label: 'Overnight build' },
      { value: '3', label: 'Divisions involved' },
    ],
    quote: { text: 'One call, and the whole event came together.', name: 'Event coordinator', org: 'Development-sector client' },
    gallery: [
      { image: 'expo-2', caption: 'Overnight build' },
      { image: 'expo-1', caption: 'Partner stalls' },
      { image: 'conf-speaker', caption: 'Main stage' },
      { image: 'tote', caption: 'Delegate kits' },
      { image: 'conf-crowd', caption: 'Plenary' },
      { image: 'stage-lights', caption: 'Closing night' },
    ],
  },
]

export const caseStudyBySlug = (slug) => CASE_STUDIES.find((c) => c.slug === slug)

export const GALLERY = [
  { id: 'g1', image: 'books-dark', title: 'Annual report and stationery', client: 'UNDP', division: 'print', caseStudy: 'undp-annual-report-launch' },
  { id: 'g2', image: 'office-wood', title: 'Head office interior', client: 'Corporate client', division: 'spaces', caseStudy: 'head-office-interior' },
  { id: 'g3', image: 'conf-hall', title: 'Conference and exhibition', client: 'Development sector', division: 'events', caseStudy: 'conference-and-exhibition' },
  { id: 'g4', image: 'giftbox-black', title: 'Branded gift kits', client: 'Corporate client', division: 'merch' },
  { id: 'g5', image: 'expo-3', title: 'Retail signage roll-out', client: 'Retail brand', division: 'print' },
  { id: 'g6', image: 'cleaners', title: 'Office upkeep programme', client: 'Institution', division: 'facilities' },
  { id: 'g7', image: 'showroom', title: 'Showroom fit-out', client: 'Retail brand', division: 'spaces' },
  { id: 'g8', image: 'stage-lights', title: 'Product launch', client: 'Corporate client', division: 'events' },
  { id: 'g9', image: 'books-stack', title: 'Book publishing', client: 'Publisher', division: 'print' },
  { id: 'g10', image: 'polos', title: 'Uniform programme', client: 'Hospitality client', division: 'merch' },
  { id: 'g11', image: 'lawn', title: 'Campus maintenance', client: 'Education client', division: 'facilities' },
  { id: 'g12', image: 'paper-bag', title: 'Packaging range', client: 'Food brand', division: 'print' },
  { id: 'g13', image: 'boardroom', title: 'Boardroom and reception', client: 'Bank', division: 'spaces' },
  { id: 'g14', image: 'conf-speaker', title: 'Brand activation tour', client: 'Telecom client', division: 'events' },
  { id: 'g15', image: 'diary', title: 'Executive diaries', client: 'Corporate client', division: 'merch' },
]
