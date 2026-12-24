/**
 * Site-wide settings and contact details.
 *
 * CLIENT TO CONFIRM (brief §13 / §15): every value marked TODO below is a
 * stand-in until Profile sends final details. These will move to the CMS.
 */
export const SITE = {
  name: 'Profile',
  legalName: 'Profile',
  founded: 1988,
  tagline: 'One parent company, five specialist divisions. Here for the longer run, since 1988.',
  url: 'https://www.profile.com.pk', // TODO: final domain
  city: 'Islamabad',
  areasServed: ['Islamabad', 'Rawalpindi'],
}

export const CONTACT = {
  // Phone in display form and in E.164 for tel: links (Google Business listing).
  phoneDisplay: '+92 51 2342284',
  phoneE164: '+92512342284',
  whatsappDisplay: '+92 300 000 0000',
  whatsappNumber: '923000000000', // digits only, used by wa.me
  email: 'info@profile.com.pk', // TODO
  // Non-breaking hyphens keep '45-Fayyaz' and 'Fazal-e-Haq' each on one line.
  addressLine: '45‑Fayyaz Plaza, Fazal‑e‑Haq Road, Blue Area',
  addressCity: 'Islamabad, Pakistan',
  // TODO: confirm the opening time and working days; the listing shows only the 5 pm close.
  hours: 'Open until 5:00 pm',
  // What the map searches for: the office building by name.
  mapQuery: 'Fayyaz Plaza, Fazal-e-Haq Road, Blue Area, Islamabad, Pakistan',
}

export const SOCIAL = [
  // TODO: social links from client
  { id: 'facebook', label: 'Facebook', href: 'https://facebook.com' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com' },
  { id: 'youtube', label: 'YouTube', href: 'https://youtube.com' },
]

// side: which half of the bar a link sits in, either side of the logo.
export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'Who we are', to: '/about', side: 'l' },
  { label: 'What we do', to: '/products', dropdown: true, side: 'l' },
  { label: 'How we do', to: '/our-work', side: 'l' },
  { label: 'Meet the team', to: '/team', side: 'r' },
  { label: 'Gallery', to: '/gallery', side: 'r' },
  { label: 'Blog', to: '/blog', side: 'r' },
  { label: 'Contact', to: '/contact', side: 'r' },
]

export const STATS = [
  // TODO: replace with real figures (brief §9.1 III, open item 3)
  { value: 1988, label: 'Serving Islamabad and Rawalpindi since', plain: true },
  { value: 35, suffix: '+', label: 'Years of print, craft and delivery' },
  { value: 5, label: 'Specialist divisions under one roof' },
  { value: 2, label: 'Cities served, from one studio' },
]

/** Sectors shown beside UNDP in the "Trusted by" strip until logos are approved. */
/**
 * Clients, for the home page's two logo rows (Home.jsx, Ticker; the first
 * half drifts in the top row, the rest in the bottom row). To show a logo,
 * put the file in public/images/clients/ and set src, e.g.
 * src: '/images/clients/undp.svg'. Until then the name is set in type.
 * TODO: real client list and approved logo files from the client.
 */
export const CLIENT_STRIP = [
  { name: 'UNDP', logo: true, src: '' },
  { name: 'Development sector', src: '' },
  { name: 'Banking & finance', src: '' },
  { name: 'Telecom', src: '' },
  { name: 'Education', src: '' },
  { name: 'Public institutions', src: '' },
]

export const TESTIMONIAL = {
  // TODO: real testimonial (1–3 from client)
  quote:
    'Profile has been the one call we make when something needs to look right and arrive on time. Print, events or a full office fit-out, it is the same team and the same care.',
  name: 'Programme lead',
  org: 'Development-sector client',
}

export const PROCESS = [
  { n: '01', title: 'Consult', text: 'A free conversation to understand what you need and your budget.' },
  { n: '02', title: 'Design', text: 'Concepts and proofs from our in-house designers.' },
  { n: '03', title: 'Deliver', text: 'Printed, built or delivered by our own teams.' },
  { n: '04', title: 'Support', text: 'We stay with you after delivery, for the longer run.' },
]

export const VALUES = [
  { title: 'Consultancy first', text: 'We listen and advise before we design or quote. The right answer is sometimes the smaller job.' },
  { title: 'Checked twice', text: 'Old-school craft: every proof, measurement and delivery note is checked by two pairs of eyes.' },
  { title: 'Smart design', text: 'Modern thinking on every brief, big or small, from a business card to a head office.' },
  { title: 'For the longer run', text: 'Relationships that last decades, not one job. Many of our first clients still call us.' },
]

/*
 * About page statements. MOCK COPY (client to supply): mission, vision and the
 * founder's letter are placeholders written in Profile's voice.
 */
export const MISSION = {
  statement: 'To be the one trusted name our clients call, and to deliver every job, large or small, as if it carried our own.',
  detail: 'We bring printing, places, merchandise, facilities and events under one roof so that our clients deal with one team, one standard and one promise.',
}

export const VISION = {
  statement: 'To be Islamabad’s most trusted partner for the brands and institutions that shape the capital, for the next generation and the one after.',
  detail: 'Growing division by division, without ever losing the attention to detail that built our name in 1988.',
}

export const FOUNDER_LETTER = {
  salutation: 'Dear reader,',
  paragraphs: [
    'When we opened our first press in 1988, we had one machine, a handful of clients and a simple rule: check everything twice, and deliver when we said we would.',
    'Thirty-odd years later the machines have changed and the work has grown into five divisions. The rule has not. Every job that leaves Profile still carries our name, and we still treat it that way.',
    'Thank you for considering us. We would be glad to be your one call.',
  ],
  signoff: 'With gratitude,',
  name: 'The Founder', // TODO: founder name and title
  role: 'Founder, Profile',
}

/** About timeline (brief §9.3). TODO: client to confirm the year of each chapter. */
export const TIMELINE = [
  {
    year: '1988',
    title: 'Profile opens its first press',
    text: 'A single press in Islamabad, a handful of loyal clients and a simple promise: work that is checked twice and delivered when we said it would be.',
    image: 'press-bw',
    plate: 'Archive photo, 1988',
  },
  {
    year: null,
    title: 'Design and publishing added',
    text: 'Clients asked us to design what we printed. An in-house studio followed, then books, reports and publications for institutions across the capital.',
    image: 'pantone',
    plate: 'Archive photo',
  },
  {
    year: null,
    title: 'Architecture and interiors division',
    text: 'The same eye for detail moved from paper to places: offices, showrooms and homes, designed and built by our own teams.',
    image: 'drafting',
    plate: 'Archive photo',
  },
  {
    year: null,
    title: 'Facility management, merchandise and events',
    text: 'Long-standing clients trusted us with more: keeping their buildings running, branding their gifts and staging their biggest days.',
    image: 'team',
    plate: 'Archive photo',
  },
  {
    year: 'Today',
    title: 'One parent company, five divisions',
    text: 'A one-stop partner for the brands and institutions of Islamabad, with the next generation carrying the work forward.',
    image: 'handshake',
    plate: 'The team today',
  },
]

/** Lead "source" options for the contact form (brief §9.7). */
export const HEARD_FROM = ['Google', 'Instagram', 'Facebook', 'LinkedIn', 'A referral', 'Existing client', 'Other']

/* Meet the team: the organogram, by role. TODO: names and photographs from
   the client; until then each role shows "Name to be confirmed". */
export const TEAM = {
  lead: { role: 'Chief Executive', note: 'Leads the parent company and its five divisions' },
  office: [
    { role: 'Operations', note: 'Planning, purchasing and delivery across divisions' },
    { role: 'Client service', note: 'Your one point of contact, from brief to handover' },
    { role: 'Finance and administration', note: 'Quotes, billing and contracts' },
  ],
  // One head per division, in the site's division order (data/divisions.js).
  divisionRole: (d) => `Head of ${d.label}`,
}
