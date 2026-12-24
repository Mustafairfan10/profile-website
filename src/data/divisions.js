/**
 * The five divisions (brief §1, §6.7, §6.8, §9.2).
 *
 * Printing & Publishing copy comes from the approved wireframe. Hero lines for
 * the other four are DRAFTS following the same pattern (open item 1): the
 * client still needs to write or approve them.
 */
export const DIVISIONS = [
  {
    id: 'print', icon: 'book',
    label: 'Printing & publishing',
    webImage: 'press-hands',
    image: 'press-orange',
    slug: 'printing-publishing',
    code: 'PRINT',
    name: 'Printing & Publishing',
    short: 'Business cards, brochures, books, packaging and signage.',
    seoTitle: 'Printing & Publishing in Islamabad',
    heroTitle: 'Print that represents you.',
    heroText:
      'The division Profile started with in 1988: offset and digital printing, publishing and packaging, designed and produced in-house.',
    heroPlate: 'The press floor',
    quoteLabel: 'Start a print order',
    workLabel: 'See print work',
    offerEyebrow: 'What we print',
    offerTitle: 'Everything your brand needs on paper',
    consultText:
      "Book a free 20-minute consultation with our print team. We'll suggest the right paper, finish and quantity.",
    formIntro: 'Tell us the product, quantity and deadline. Upload your file if you have one.',
    whatsapp: "Hi Profile, I'd like a quote for printing.",
    offers: [
      { name: 'Business cards and stationery', image: 'stationery', examples: 'Letterheads, envelopes, notebooks' },
      { name: 'Brochures and catalogues', image: 'brochure', examples: 'Company profiles, menus, flyers' },
      { name: 'Books and publishing', image: 'books-stack', examples: 'Reports, magazines, annual reports' },
      { name: 'Signage and panaflex', image: 'expo-3', examples: 'Shop signs, banners, standees' },
      { name: 'Packaging', image: 'paper-bag', examples: 'Boxes, bags, labels' },
      { name: 'Large format and display', image: 'expo-1', examples: 'Exhibition panels, backdrops' },
    ],
  },
  {
    id: 'facilities', icon: 'building',
    label: 'Corporate facilities',
    webImage: 'technician',
    image: 'cleaners',
    slug: 'corporate-facility-management',
    code: 'FACILITIES',
    name: 'Corporate Facility Management',
    short: 'Upkeep, maintenance and services for offices and buildings.',
    seoTitle: 'Corporate Facility Management in Islamabad',
    heroTitle: 'Buildings, quietly well kept.',
    heroText:
      'Housekeeping, maintenance and building services for offices and institutions, run by our own trained teams to one standard.',
    heroPlate: 'Our facilities team on site',
    quoteLabel: 'Book a site walk-through',
    workLabel: 'See facilities work',
    offerEyebrow: 'What we manage',
    offerTitle: 'Everything your building needs, day after day',
    consultText:
      "Book a free site walk-through with our facilities team. We'll recommend the right staffing, schedule and scope.",
    formIntro: 'Tell us about the building, its size and the services you need.',
    whatsapp: "Hi Profile, I'd like a quote for corporate facility management.",
    // art: the service's drawing on its tile (CategoryTiles.jsx); image: its photograph elsewhere.
    offers: [
      { name: 'Housekeeping and janitorial', art: 'housekeeping', image: 'window-clean', examples: 'Daily cleaning, deep cleans, washrooms' },
      { name: 'Technical maintenance', art: 'maintenance', image: 'technician', examples: 'Electrical, plumbing, HVAC upkeep' },
      { name: 'Front desk and support staff', art: 'front-desk', image: 'reception', examples: 'Reception, office assistants, runners' },
      { name: 'Hygiene and pest control', art: 'hygiene', image: 'technician-2', examples: 'Scheduled treatments, sanitisation' },
      { name: 'Grounds and landscaping', art: 'grounds', image: 'lawn', examples: 'Lawns, planters, outdoor areas' },
      { name: 'Office moves and setup', art: 'moves', image: 'movers', examples: 'Relocation, furniture, fit-out support' },
    ],
  },
  {
    id: 'spaces', icon: 'setsquare',
    label: 'Architecture & interiors',
    webImage: 'drawings',
    image: 'reception-green',
    slug: 'architecture-interiors',
    code: 'SPACES',
    name: 'Architecture & Interior Designing',
    short: 'Concept to completion for offices, homes and retail.',
    seoTitle: 'Architecture & Interior Design in Islamabad',
    heroTitle: 'Spaces shaped around you.',
    heroText:
      'Architecture and interiors from first sketch to final handover, designed in our studio and built by teams we have trusted for years.',
    heroPlate: 'A completed office interior',
    quoteLabel: 'Discuss your space',
    workLabel: 'See interiors work',
    offerEyebrow: 'What we design and build',
    offerTitle: 'From the first drawing to the final detail',
    consultText:
      "Book a free consultation with our design team. We'll talk through your space, budget and timeline.",
    formIntro: 'Tell us about the space, its size, location and when you need it ready.',
    whatsapp: "Hi Profile, I'd like to discuss an interiors project.",
    offers: [
      { name: 'Office interiors', image: 'office-wood', examples: 'Workspaces, boardrooms, receptions' },
      { name: 'Retail and showroom fit-out', image: 'showroom', examples: 'Stores, showrooms, branches' },
      { name: 'Residential interiors', image: 'living', examples: 'Homes, apartments, renovations' },
      { name: 'Architectural design', image: 'drawings', examples: 'Concepts, drawings, approvals' },
      { name: 'Custom joinery and furniture', image: 'joinery', examples: 'Built-ins, desks, display units' },
      { name: 'Project management', image: 'blueprint-ruler', examples: 'Site supervision, handover' },
    ],
    /**
     * The studio board (StudioIndex, StudioStreet.jsx): one line per studio
     * model in assets/, the model shown beside its line from drawing to
     * handover, then a last line (`final`) that brings all of them in
     * together. `model` names the file in assets/; `name` is read out to
     * screen readers; `service` and `examples` make the line; `image` is
     * shown beside it only when the models cannot be.
     * DRAFT: "Healthcare spaces" is not among the offers above:
     * the client should confirm it, or the hospital's line can name another.
     */
    street: {
      models: [
        { model: 'meadow-apartments', name: 'Meadow Apartments', service: 'Residential interiors', examples: 'Homes, apartments, renovations', image: 'living' },
        { model: 'sageworks-offices', name: 'Sageworks Offices', service: 'Office interiors', examples: 'Workspaces, boardrooms, receptions', image: 'office-wood' },
        { model: 'harborlight-hospital', name: 'Harborlight Hospital', service: 'Healthcare spaces', examples: 'Clinics, hospitals, institutions', image: 'lobby' },
        { model: 'cloudline-tower', name: 'Cloudline Tower', service: 'Architectural design', examples: 'Concepts, drawings, approvals', image: 'drawings' },
      ],
      final: { service: 'Project management', examples: 'Site supervision, handover', image: 'blueprint-ruler' },
    },
  },
  {
    id: 'merch', icon: 'gift',
    label: 'Merchandise & giveaways',
    webImage: 'giftbox-black',
    image: 'giftbox-black',
    slug: 'corporate-merchandise',
    code: 'MERCH',
    name: 'Corporate Merchandise & Giveaways',
    short: 'Branded gifts, uniforms and event kits.',
    seoTitle: 'Corporate Gifts & Merchandise in Islamabad',
    heroTitle: 'Gifts that carry your name.',
    heroText:
      'Branded gifts, apparel and kits, sourced, finished and packed with the care of a press that has been printing names since 1988.',
    heroPlate: 'Branded gift sets',
    quoteLabel: 'Plan a gift order',
    workLabel: 'See merchandise work',
    offerEyebrow: 'What we brand',
    offerTitle: 'Merchandise people keep and use',
    consultText:
      "Book a free consultation with our merchandise team. We'll suggest items, finishes and quantities that fit your budget.",
    formIntro: 'Tell us the items, quantity and deadline. Upload your logo if you have it.',
    whatsapp: "Hi Profile, I'd like a quote for corporate merchandise.",
    offers: [
      { name: 'Executive gift sets', image: 'giftbox-white', examples: 'Boxed sets, leather, premium pens' },
      { name: 'Notebooks and diaries', image: 'diary', examples: 'Diaries, planners, journals' },
      { name: 'Pens and desk items', image: 'fountain-pen', examples: 'Pens, organisers, desk sets' },
      { name: 'Apparel and uniforms', image: 'polo', examples: 'Polos, caps, jackets, uniforms' },
      { name: 'Event and welcome kits', image: 'tote', examples: 'Lanyards, bags, onboarding kits' },
      { name: 'Drinkware and tech', image: 'mug', examples: 'Mugs, bottles, power banks' },
    ],
  },
  {
    id: 'events', icon: 'calendar',
    label: 'Events & activation',
    webImage: 'stage-lights',
    image: 'conf-crowd',
    slug: 'events-activation',
    code: 'EVENTS',
    name: 'Events & Activation',
    short: 'Launches, exhibitions, conferences and brand activations.',
    seoTitle: 'Event Management in Islamabad',
    heroTitle: 'Moments people remember.',
    heroText:
      'Corporate events and private occasions, from conferences and launches to weddings and family celebrations, planned, built and run end to end, with print and merchandise in-house.',
    heroPlate: 'An event on the day',
    // The hero's one line under the title, kept short so the film behind it
    // shows (heroText, the longer version, is the page's description).
    heroLine: 'Corporate and private events, planned and run end to end.',
    /**
     * The stage hero's background film (StageHero, DivisionHeroes.jsx): a
     * short muted loop played behind the title. Put the files in
     * public/videos/ and give their paths here, e.g. '/videos/events-hero.mp4'.
     * Aim for 8-15 s, 1920x1080, H.264 MP4 under ~4 MB (WebM optional, it is
     * tried first). Empty: the stage photo shows, as now.
     * DRAFT: a stock clip (Mixkit #5224, "Sequence of a decorated wedding
     * table", Mixkit Stock Video Free License) until the client's own event
     * footage arrives.
     */
    heroVideo: { mp4: '/videos/events-hero.mp4', webm: '' },
    /**
     * The running order along the foot of the stage hero: every kind of event
     * the team takes on, corporate and private. Shown instead of the offer
     * names (which stay as the service cards below).
     * DRAFT: confirm the private-events lines with the client.
     */
    ticker: [
      'Corporate events',
      'Conferences and seminars',
      'Weddings and family events',
      'Product launches',
      'Exhibitions and stalls',
      'Gala dinners',
      'Brand activations',
      'Full event management',
    ],
    quoteLabel: 'Plan your event',
    workLabel: 'See event work',
    offerEyebrow: 'What we stage',
    offerTitle: 'Every part of the day, handled',
    consultText:
      "Book a free planning call with our events team. We'll shape the format, venue and budget with you.",
    formIntro: 'Tell us the event, date, city and number of guests.',
    whatsapp: "Hi Profile, I'd like to plan an event.",
    offers: [
      { name: 'Conferences and seminars', image: 'conf-hall', examples: 'Stages, AV, registration' },
      { name: 'Exhibitions and stalls', image: 'expo-2', examples: 'Stall design, build, staffing' },
      { name: 'Product launches', image: 'stage-lights', examples: 'Concept, venue, production' },
      { name: 'Brand activations', image: 'conf-speaker', examples: 'Campus, retail and street activations' },
      { name: 'Backdrops and standees', image: 'stage-gala', examples: 'Stage backdrops, step-and-repeat' },
      { name: 'Ceremonies and dinners', image: 'stage-dinner', examples: 'Award nights, corporate dinners' },
    ],
  },
]

export const divisionById = (id) => DIVISIONS.find((d) => d.id === id)
export const divisionBySlug = (slug) => DIVISIONS.find((d) => d.slug === slug)
export const divisionPath = (d) => `/divisions/${d.slug}`
