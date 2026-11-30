/**
 * Single source of truth for every piece of copy and data on the home page.
 * Text comes from the live squadmindglobal.com (typos fixed) and the client's demo.
 * Anything marked `TODO(assets)` is waiting for the real image/logo files.
 */

export const company = {
  name: 'SquadMind Global',
  legal: 'SquadMind Global Ltd',
  tagline: 'Ordinary to Extraordinary',
  founded: 2020,
  address: ['House 191, Road 1, Wing B3', 'Mohakhali New DOHS, Dhaka 1206, Bangladesh'],
  phones: [
    { label: '+88 01678 136798', href: 'tel:+8801678136798' },
    { label: '+88 01844 610631', href: 'tel:+8801844610631' },
  ],
  emails: ['info@squadmindglobal.com', 'marketing@squadmindglobal.com'],
  // TODO: confirm the exact social URLs with the client
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/smglbd' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/squadmindglobal' },
  ],
  mapQuery: 'Squadmind HQ, House 191, Road 1, Wing B3, Mohakhali New DOHS, Dhaka 1206',
}

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'The build', href: '#build' },
  { label: 'Work', href: '#work' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  eyebrow: 'Events · Exhibitions · Marketing — Dhaka, since 2020',
  rotating: [
    'trade shows',
    'product launches',
    'country pavilions',
    'brand films',
    'roadshows',
    'award nights',
    'press moments',
  ],
  lede: 'A full-scale event, exhibition and marketing agency working across Asia, Africa and the Middle East. One team of specialists for the stand, the stage, the film and the press — you deal with one point of contact.',
  stats: [
    { value: 300, suffix: '+', label: 'Projects' },
    { value: 100, suffix: '+', label: 'Brands' },
    { value: 12, suffix: '+', label: 'Countries' },
    { value: 8, suffix: '', label: 'Specialist teams' },
  ],
}

export const clientNames = [
  'Royal Thai Embassy Dhaka',
  'DITP Thailand',
  'BMCCI',
  'ICCB Dhaka',
  'Pan Pacific Sonargaon',
  'Cosmetica Dhaka',
  'Thai Trade Center Dhaka',
]

export const about = {
  eyebrow: 'About SquadMind',
  title: ['Built around people who ', 'do the work.'],
  body: 'Every division is led by a SquadLeader — a specialist who does that work every day. That is how a company founded in 2020 now delivers events, exhibitions, campaigns and films for brands across three continents.',
  vision:
    'Innovation and solutions that redefine our clients’ success.',
  mission:
    'Excellence through specialized services, each led by a dedicated SquadLeader.',
  reasons: [
    {
      title: 'Expertise in every sector',
      body: 'From trade shows and diplomatic events to consumer launches and corporate gifting, our teams have worked across industries and know what each audience expects.',
    },
    {
      title: 'Client-centric approach',
      body: 'You get one brief, one point of contact and one invoice. We start from the result you need and work backwards to the plan.',
    },
    {
      title: 'Innovative and strategic solutions',
      body: 'We combine strategy with fresh ideas — interactive formats, smart floor planning and storytelling — so your event does more than fill a room.',
    },
    {
      title: 'Comprehensive services under one roof',
      body: 'Event management, exhibitions, production, interiors, gifts and PR sit in the same company, so the stand, the stage and the story all line up.',
    },
    {
      title: 'Proven track record',
      body: 'More than 300 projects delivered for over 100 brands across 12+ countries.',
    },
    {
      title: 'Commitment to excellence',
      body: 'Quality and client satisfaction decide how we plan, who we hire and how we treat the crews who deliver — from the first site visit to the last truck out.',
    },
  ],
}

export type ServiceIcon =
  | 'calendar'
  | 'building'
  | 'megaphone'
  | 'briefcase'
  | 'video'
  | 'sofa'
  | 'gift'
  | 'newspaper'

export const services: {
  title: string
  short: string
  body: string
  tags: string[]
  icon: ServiceIcon
}[] = [
  {
    title: 'Event Management',
    short: 'Event',
    icon: 'calendar',
    body: 'Conferences, launches, award nights and public events, run end to end from venue to teardown.',
    tags: ['Conferences', 'Launches', 'Award nights'],
  },
  {
    title: 'Exhibition Organizing & Management',
    short: 'Exhibitions',
    icon: 'building',
    body: 'Trade shows and country pavilions: floor plans, stand design, fabrication, exhibitor sales and visitor flow.',
    tags: ['Floor planning', 'Stand build', 'Pavilions'],
  },
  {
    title: 'Interactive Marketing Campaigns',
    short: 'Campaigns',
    icon: 'megaphone',
    body: 'Activations, roadshows and experiential programmes that put a brand in people’s hands.',
    tags: ['Activations', 'Roadshows', 'Sampling'],
  },
  {
    title: 'Business Consultancy',
    short: 'Consultancy',
    icon: 'briefcase',
    body: 'Market entry, partnerships and go-to-market planning for brands coming into Bangladesh.',
    tags: ['Market entry', 'B2B matching', 'Partnerships'],
  },
  {
    title: 'Video Commercial & Documentary Production',
    short: 'Video',
    icon: 'video',
    body: 'Commercials, brand films, documentaries and event coverage, shot by the same team that runs the floor.',
    tags: ['TVC', 'Brand films', 'Documentary'],
  },
  {
    title: 'Interior Design & Décor',
    short: 'Interiors',
    icon: 'sofa',
    body: 'Retail, office and event environments, from concept render to the last light fitting.',
    tags: ['Retail', 'Corporate', 'Event décor'],
  },
  {
    title: 'Gift & Goodie Production',
    short: 'Gifts',
    icon: 'gift',
    body: 'Branded merchandise and corporate gifting, sourced, packed and delivered on schedule — with an in-house fabric and leather facility.',
    tags: ['Merch', 'Gift boxes', 'Fabric & leather'],
  },
  {
    title: 'Public Relations Management',
    short: 'PR',
    icon: 'newspaper',
    body: 'Media relations, launch coverage and reputation work that carries the event past the event.',
    tags: ['Media', 'Launch PR', 'Reputation'],
  },
]

export const build = {
  eyebrow: 'Day 0 → Day 1',
  title: ['Empty hall to ', 'full floor', ' overnight.'],
  body: 'Press play or scrub the timeline to watch the hall go up, and drag to turn it. Every booth is marked, framed, branded and lit in the hours before the doors open.',
  caption: 'Grand Ballroom · Top Thai Brands 2026 · 50 standard + 8 custom booths',
  note: 'Illustrative layout',
}

export const cases = [
  {
    kind: 'Trade exhibition',
    date: 'Jul 2026',
    discipline: 'Event management',
    title: 'Top Thai Brands 2026',
    body: 'Three days at the Grand Ballroom, Pan Pacific Sonargaon, for the Office of Commercial Affairs, Royal Thai Embassy Dhaka. Booths, branding, daily Muay Thai and Thai dance, and a film crew on all three days.',
    numbers: [
      { value: '58', label: 'Booths built' },
      { value: '73', label: 'Matched B2B meetings' },
      { value: '$2.69M+', label: 'Reported deal value' },
      { value: '4.23/5', label: 'Buyer satisfaction' },
    ],
  },
  {
    kind: 'Own show',
    date: 'Sep 2026',
    discipline: 'Organizer',
    title: 'Cosmetica Dhaka 2026',
    body: 'The second edition of Bangladesh’s international cosmetics, personal care and hygiene expo, organized by SquadMind in Hall 4, ICCB, with BMCCI as Associated Partner.',
    numbers: [
      { value: '100+', label: 'Stalls' },
      { value: '16', label: 'Exhibiting countries' },
      { value: '3', label: 'Show days' },
      { value: '2nd', label: 'Edition' },
    ],
  },
]

/** TODO(assets): drop the real portfolio photos in src/assets/gallery and set `src`. */
export const gallery: { alt: string; src?: string }[] = [
  { alt: 'Conference plenary' },
  { alt: 'Exhibition floor' },
  { alt: 'Award night stage' },
  { alt: 'Brand activation' },
  { alt: 'Product launch' },
  { alt: 'Country pavilion' },
  { alt: 'On-set film shoot' },
  { alt: 'Gala dinner' },
]

/** TODO(assets): original site shows ~90 client logos and 5 sister-concern logos. */
export const sisterConcerns: { name: string; logo?: string }[] = [
  { name: 'Sister concern 01' },
  { name: 'Sister concern 02' },
  { name: 'Sister concern 03' },
  { name: 'Sister concern 04' },
  { name: 'Sister concern 05' },
]

export const roi = {
  eyebrow: 'Our measure',
  lines: ['R.O.I.', 'Return on Intention.'],
  story: [
    'We started in 2020, in the middle of the pandemic, when the events industry was losing jobs every week. Creating work for people felt more useful than waiting for things to improve.',
    'That is where our measure comes from. It still decides which projects we take on and how we treat the crews who deliver them, from the first site visit to the last truck out.',
  ],
}

export const brief = {
  eyebrow: 'Start a brief',
  title: ['What are you ', 'planning?'],
  body: 'Two minutes. We read every brief and reply within one working day with the team that fits.',
  types: ['Event', 'Exhibition', 'Campaign', 'Film', 'PR', 'Not sure'],
  cities: ['Dhaka', 'Chattogram', 'Elsewhere in Bangladesh', 'Outside Bangladesh'],
  timings: ['Within 1 month', '1–3 months', '3–6 months', 'Later in 2027', 'Not sure yet'],
  audience: [50, 100, 250, 500, 1000, 2500, 5000, 10000, 20000],
}

/* ------------------------------------------------------------------
   Exhibition hall plan for the 3D "build" scene.
   Coordinates live in the demo's 1000 × 560 plan space.
------------------------------------------------------------------- */
export type Plot = { x: number; y: number; w: number; h: number; label?: string }

const standardRows = [70, 150, 300, 380, 460]
export const standardBooths: Plot[] = standardRows.flatMap((y) =>
  Array.from({ length: 10 }, (_, col) => ({
    x: col < 5 ? 60 + col * 58 : 640 + (col - 5) * 58,
    y,
    w: 52,
    h: 52,
  })),
)

export const customBooths: Plot[] = [
  { x: 370, y: 70, w: 250, h: 110, label: 'DITP' },
  { x: 370, y: 200, w: 120, h: 80, label: 'EMBASSY' },
  { x: 500, y: 200, w: 120, h: 80, label: 'TOURISM' },
  { x: 370, y: 300, w: 250, h: 70, label: 'THAI SELECT' },
  { x: 370, y: 390, w: 80, h: 70, label: 'STAGE' },
  { x: 455, y: 390, w: 80, h: 70, label: 'B2B' },
  { x: 540, y: 390, w: 80, h: 70, label: 'LOUNGE' },
  { x: 60, y: 225, w: 280, h: 50, label: 'FEATURE' },
]
