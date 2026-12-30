export const EMAIL = 'cntien@email.sc.edu'
export const GITHUB = 'https://github.com/chautienn'
export const LINKEDIN = 'https://www.linkedin.com/in/chautienn/'
export const EMAIL_MAILTO = `mailto:${EMAIL}`
export const RESUME_REQUEST_MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('Resume request')}&body=${encodeURIComponent(
  'Hi Chau,\n\nCould you please send me your resume? Thank you!',
)}`

export type Motif = 'fan' | 'blueprint' | 'magnetic'

export type Project = {
  slug: string
  title: string
  shortTitle: string
  subtitle: string
  category: string
  year: string
  summary: string
  disclosure?: string
  role: string
  roleHighlights?: string[]
  timeline: string
  repoUrl?: string
  links?: { label: string; url: string }[]
  image: string
  ribbon?: string
  tech: string[]
  fullStack: { group: string; items: string[] }[]
  motif: Motif
  bloom: { petal: string; center: string }
  notes: { eyebrow?: string; title: string; body: string; stat?: { value: number; suffix?: string; label: string } }[]
  files: { label: string; title: string; body: string; points: string[] }[]
}

export const projects: Project[] = [
  {
    slug: 'lowcountry-orphan-relief',
    title: 'Lowcountry Orphan Relief',
    shortTitle: 'Lowcountry Orphan Relief',
    subtitle: 'Nonprofit Inventory Dashboard',
    category: ' Client Full-Stack Web App',
    year: '2026',
    summary:
      'A live inventory dashboard that helps a children’s nonprofit track donated clothing, supplies, and essentials, so volunteers can see what is on the shelf and what kids need next.',
    disclosure:
      'All data shown in this case study is demo data created for portfolio presentation; no confidential nonprofit information is disclosed.',
    role: 'Front-end developer & designer',
    roleHighlights: [
      'Built the summary calculation function for inventory totals.',
      'Integrated filters, summary cards, and the inventory table into the dashboard.',
      'Added dashboard API endpoints and TanStack Query data fetching.',
      'Added Google authentication for an allowlisted staff list.',
      'Built a tested sync for Jotform submissions to keep inventory current.',
    ],
    timeline: 'Ongoing · Live in production',
    repoUrl: 'https://github.com/ktp-usc/lowcountry-orphan-relief',
    image: '/images/lor-preview.png',
    ribbon: 'Live Platform',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    fullStack: [
      { group: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { group: 'Data', items: ['PostgreSQL', 'Row-level permissions', 'Server actions'] },
      { group: 'Delivery', items: ['Vercel', 'GitHub', 'Admin handoff docs'] },
    ],
    motif: 'fan',
    bloom: { petal: 'var(--lilac)', center: 'var(--gold)' },
    notes: [
      {
        eyebrow: 'Before:',
        title: 'Scattered spreadsheets',
        body: 'Lowcountry Orphan Relief (LOR) tracked donations across disconnected spreadsheets and manual pivot tables. With records and four JotForms living in separate places, staff had no single place to check stock.',
      },
      {
        eyebrow: 'Solution:',
        title: 'One source of truth',
        body: 'The dashboard automatically pulls every inventory count and donation value into one shared, always-current view for the team.',
      },
      {
        eyebrow: 'Handoff:',
        title: 'Built to last',
        body: 'We shaped permissions and privacy rules with the team. Role-based access protects sensitive records while keeping daily updates simple.',
      },
    ],
    files: [
      {
        label: 'File 01',
        title: 'Discovery & Current Bottlenecks',
        body: 'Before designing the platform, we audited how Lowcountry Orphan Relief tracked incoming and outgoing donations across scattered spreadsheets, manual pivot tables, and four separate JotForms. Gathering records from multiple places and calculating counts and donation values by hand slowed down daily operations and created room for duplicate or outdated numbers.',
        points: ['Mapped existing workflows across manual spreadsheets, pivot tables, two inventory JotForms, and two referral JotForms', 'Pinpointed where manual data entry and hand-built formulas introduced duplicate records and inconsistent item categories', 'Partnered with LOR staff to align reporting needs for daily stock checks, leadership planning, and fundraising', 'Identified the need for clear reconciliation checkpoints to compare ongoing logs against annual physical inventory counts'],
      },
      {
        label: 'File 02',
        title: 'Dashboard Architecture',
        body: 'We built a centralized analytics dashboard that merges their existing data streams into a single, automated reporting workflow. By standardizing form submissions and pairing them with IRS valuation references, the system replaces manual spreadsheet math with live charts, stock summaries, and transparent valuation estimates.',
        points: ['Consolidated two inventory JotForms, two referral JotForms, IRS valuation references, and annual physical counts into one pipeline', 'Automated incoming and outgoing stock tracking alongside IRS-based monetary value estimates for donated goods', 'Built live charts, summary tables, and trend views so staff can monitor stock levels and generate fundraising reports quickly', 'Added validation rules, valuation disclaimers, and discrepancy flags to support accurate annual physical count reconciliation'],
      },
      {
        label: 'File 03',
        title: 'Security, Admin Controls & Handoff',
        body: 'Since donation and referral forms contain sensitive details about children, families, support agencies, and donors, we built strict privacy boundaries and role-based permissions into the platform. Direct collaboration with Lowcountry Orphan Relief ensured authorized admins could safely edit inventory and valuation records while keeping everyday operations simple to maintain after handoff.',
        points: ['Stripped sensitive child, family, donor, and agency identifiers from general inventory views so only essential stock metrics are exposed', 'Configured role-based permissions separating read-only summary views for leadership from protected admin editing controls', 'Built safe admin editing workflows so designated staff can reconcile physical counts, adjust categories, and update IRS valuation references without touching code', 'Partnered directly with LOR to confirm access tiers, refresh schedules, and walkthrough documentation for a smooth, self-serve handoff'],
      },
    ],
  },
  {
    slug: 'toolstone',
    title: 'Toolstone',
    shortTitle: 'Toolstone',
    subtitle: 'Open-Source Agent Skills',
    category: 'Developer Tool',
    year: '2026',
    summary:
      'An award-winning open-source skill library for Chert—a platform giving AI agents their own FaceTime and iMessage lines—that lets anyone build, verify, and safely add live abilities like tutoring, deep research, and QR scam protection, brought to life by my team of four in 36 hours at EmoryHacks 2026.',
    role: 'Full-stack developer',
    timeline: 'EmoryHacks 2026 · Weekend build',
    repoUrl: 'https://github.com/jzps333/HackEmory-2026',
    links: [
      { label: 'Toolstone Console', url: 'https://hackemory-community-demo-faaa2xtdd-start-958a.vercel.app/overview' },
      { label: 'ScanSafe App', url: 'https://hackemory-app-demo-ql0oelcc4-start-958a.vercel.app' },
      { label: 'Devpost Demo', url: 'https://devpost.com/software/scansafe' },
    ],
    image: '/images/toolstone-preview.png',
    ribbon: 'Best Use of Chert — 1st Place',
    tech: ['Chert', 'TypeScript', 'React', 'Node.js'],
    fullStack: [
      { group: 'Core', items: ['Chert', 'Node.js', 'TypeScript'] },
      { group: 'Interface', items: ['React', 'Tailwind CSS', 'Vite'] },
      { group: 'Demo', items: ['Live prototype', 'GitHub', 'Pitch deck'] },
    ],
    motif: 'blueprint',
    bloom: { petal: 'var(--burgundy)', center: 'var(--gold)' },
    notes: [
      { title: 'Margin note: the itch', body: 'Every team at the hackathon lost time hunting for context. That frustration became our problem statement.' },
      { title: 'Margin note: why Chert', body: 'Chert gave us the backbone to structure tool knowledge instead of just storing it.' },
      { title: 'Margin note: demo first', body: 'We scoped relentlessly so the live demo worked end to end in front of the judges.' },
    ],
    files: [
      {
        label: 'File 01',
        title: 'The Hackathon Problem',
        body: 'Developers constantly juggle scattered docs, snippets, and rigid commands, while every Chert agent starts from zero on FaceTime. Through nonstop check-ins and feedback pivots with the Chert sponsor, we built one open-source library where agents pick up live call skills by meaning—and anyone can safely share new ones.',
        points: ['One unified library: Replaced scattered docs and rigid commands with reusable skills triggered naturally by what you mean', 'Constant sponsor feedback: Checked in with the Chert sponsor all weekend to pitch, test ideas, and sharpen the product', 'Zero-setup & safe: Self-hosted browser Coder workspaces with SHA-256 verification and strict tool allowlists for every skill'],
      },
      {
        label: 'File 02',
        title: 'Core Stack & Integrations',
        body: 'We bridged LiveKit Agents and Gemini Live to Chert’s FaceTime line on Vultr, backed by Tiger Data memory and four Typesense collections for meaning-based discovery. Every skill—from handwritten math tutoring to QR scam sandboxing—runs with strict spend caps and spoken consent gates.',
        points: ['Chert & Live Video: Built a 720×1280 Python renderer for live handwriting and graphs, plus retry logic for busy FaceTime lines', 'Typesense Search: Indexed skills, owner-filtered research reports, and geo-pinned QR scam alerts with automatic fallback', 'Security & Infra: Isolated ScanSafe in throwaway Vultr Docker browsers and kept API keys and Solana payments local via a helper app'],
      },
      {
        label: 'File 03',
        title: 'Live Prototype & Judging Demo',
        body: 'Across 36 hours at EmoryHacks, our team of four divided backend, security, search, and console UI work—solving Gemini Live\'s 2-minute camera cutoff, automating busy phone-line retries, and capturing server-side frames since iPhones block FaceTime recording. By judging time, our nonstop feedback loop with Chert carried us through three separate pitch and Q&A rounds.',
        points: ['Round 1 — Security Track: Walked judges through our SHA-256 fingerprint lock, fenced data prompts, and ScanSafe Docker sandbox', 'Round 2 — Chert Sponsor Demo: Showed how his feedback shaped the final build through live tutoring, 30-paper research, and console switching', 'Round 3 — Final Q&A & Award: Fielded deep technical questions on latency and prompt safety before taking home Best Use of Chert'],
      },
    ],
  },
  {
    slug: 'palmettohacks',
    title: 'Roamwell',
    shortTitle: 'Roamwell',
    subtitle: 'Autobudget Tracker',
    category: 'Fintech App',
    year: '2026',
    summary:
      'Powered by the Gemini API, this 24-hour hackathon project tailors daily itineraries around a user’s personality tags and past preferences while calculating total trip costs upfront. It automatically accounts for food, lodging, transportation, and packing gaps so nothing catches a traveler’s wallet by surprise.',
    disclosure:
      'Looking back at that sprint, I saw how much smoother trips become when software handles the math upfront. For a second version, I would lean into how people actually travel together—adding automatic group bill splitting, shared savings streaks, and friendly budget challenges to keep everyone on track.',
    role: 'Front-end developer & designer',
    timeline: 'PalmettoHacks · 36 hours',
    image: '/images/palmetto-preview.png',
    ribbon: 'My First Hackathon',
    tech: ['React', 'JavaScript', 'Node.js', 'Charts'],
    fullStack: [
      { group: 'Frontend', items: ['React', 'JavaScript', 'CSS'] },
      { group: 'Backend', items: ['Node.js', 'Express', 'REST API'] },
      { group: 'Insights', items: ['Auto-categorization rules', 'Chart visualizations'] },
    ],
    motif: 'magnetic',
    bloom: { petal: 'var(--foreground)', center: 'var(--gold)' },
    notes: [
      { title: 'Zero-effort planning', body: 'Instead of logging every coffee, the app uses personality tags and memory to map out and budget your entire day upfront.', stat: { value: 0, label: 'manual logs' } },
      { title: 'Hours on the clock', body: 'Everything from user flow mapping to a working Gemini API demo had to fit inside a single weekend.', stat: { value: 24, label: 'hours to build' } },
      { title: 'Auto-mapped expenses', body: 'Food, lodging, transportation, and even hotel packing gaps—calculated together so nothing catches your budget off guard.', stat: { value: 4, label: 'trip pillars' } },
    ],
    files: [
      {
        label: 'File 01',
        title: 'Personalized Expense Mapping',
        body: 'Most budget apps only track past receipts. We used personality tags and memory to build itineraries, calculate costs upfront, and let users set a custom safety buffer.',
        points: ['Matched destinations and daily schedules to user personality tags', 'Accounted for food, lodging, transit, and hotel packing gaps', 'Added a custom safety buffer so users can choose their emergency cushion'],
      },
      {
        label: 'File 02',
        title: 'Gemini-Powered Planning & Sorting',
        body: 'Preferences and spending flow through the Gemini API to generate a tailored itinerary alongside a live, glanceable budget breakdown.',
        points: ['Memory-aware recommendations tailored to each user\'s style', 'Automatic expense categorization via the Gemini API', 'Dynamic budget totals adjusted around the user\'s chosen savings buffer'],
      },
      {
        label: 'File 03',
        title: 'Social Travel & Next Steps',
        body: 'Shipping this in 24 hours taught me how to scope under pressure—and sparked ideas for making travel budgeting more collaborative and social.',
        points: ['Group trip splitting: Untangle shared Airbnbs, group dinners, and rideshares automatically', 'Social accountability: Add friend savings streaks and shared trip budget challenges', 'Team takeaways: Delegated tasks early and cut scope without losing the core story'],
      },
    ],
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug)
  return projects[(i + 1) % projects.length]
}

export type Skill = { name: string; usedIn: string[] }

export const innerSkills: Skill[] = [
  { name: 'Python', usedIn: ['CSCE coursework', 'Data scripts'] },
  { name: 'Java', usedIn: ['Object-oriented programming coursework'] },
  { name: 'JavaScript', usedIn: ['PalmettoHacks', 'Freelance websites'] },
  { name: 'TypeScript', usedIn: ['Lowcountry Orphan Relief', 'Toolstone'] },
  { name: 'C++', usedIn: ['CSCE data structures coursework'] },
  { name: 'React', usedIn: ['Toolstone', 'PalmettoHacks'] },
  { name: 'Next.js', usedIn: ['Lowcountry Orphan Relief', 'This portfolio'] },
]

export const outerSkills: Skill[] = [
  { name: 'PostgreSQL', usedIn: ['Lowcountry Orphan Relief'] },
  { name: 'Node.js', usedIn: ['Toolstone', 'PalmettoHacks'] },
  { name: 'Chert', usedIn: ['Toolstone — Best Use of Chert'] },
  { name: 'Tailwind CSS', usedIn: ['Lowcountry Orphan Relief', 'Toolstone'] },
  { name: 'Git', usedIn: ['Every project', 'Team hackathons'] },
  { name: 'Figma', usedIn: ['Dashboard wireframes', 'Client sites'] },
  { name: 'AI APIs', usedIn: ['Hackathon prototypes'] },
  { name: 'Vercel', usedIn: ['Lowcountry Orphan Relief', 'This portfolio'] },
  { name: 'SQL', usedIn: ['Database coursework', 'Inventory reporting'] },
]

export const roles = [
  {
    org: 'Networking Certification Club',
    role: 'Director of Outreach',
    status: 'Current',
    body: 'Growing the club’s reach across campus and connecting students with certification resources and industry events.',
  },
  {
    org: 'Kappa Theta Pi',
    role: 'Gamma Class Member',
    status: 'Current',
    body: 'Part of USC’s professional technology fraternity, building alongside peers through projects, workshops, and mentorship.',
  },
  {
    org: 'AAUW',
    role: 'Incoming Project Manager',
    status: 'Upcoming',
    body: 'Stepping into project management to turn team ideas into organized plans that everyone can contribute to.',
  },
]

export type Milestone = {
  id: string
  date: string
  label: string
  title: string
  body: string
  image: string
}

export const milestones: Milestone[] = [
  {
    id: 'joined-ktp',
    date: 'September 2026',
    label: 'Joined KTP',
    title: 'Joined Kappa Theta Pi',
    body: 'Accepting a bid to Kappa Theta Pi at USC kicked off a 10-week journey of technical and professional growth, taking me from collaborating with new teammates and learning fresh technologies at hackathons to shipping real-world tools for nonprofits and personal projects that made a genuine impact.',
    image: '/images/journey-joined-ktp.png',
  },
  {
    id: 'palmettohacks',
    date: 'October 2026',
    label: 'PalmettoHacks',
    title: 'PalmettoHacks',
    body: 'Even though my team didn’t place at my first hackathon, building a Gemini-powered budget tracker taught me how a great team workflow comes together—combining user flow and experience mapping with delegating tasks, helping teammates get set up, troubleshooting blockers, and pitching clearly under a ticking clock.',
    image: '/images/journey-palmettohacks.png',
  },
  {
    id: 'emoryhacks',
    date: 'November 2026',
    label: 'EmoryHacks',
    title: 'Best Use of Chert award at EmoryHacks',
    body: 'Toolstone won Best Use of Chert at EmoryHacks—my first 36-hour sprint—shaped by constant check-ins and pivots with the Chert sponsor until the idea locked in!',
    image: '/images/journey-chert.jpg',
  },
  {
    id: 'lor',
    date: 'November 2026',
    label: 'Lowcountry Orphan Relief',
    title: 'Shipping for a nonprofit',
    body: 'Launched a live inventory dashboard for Lowcountry Orphan Relief so volunteers can see exactly what kids need.',
    image: '/images/journey-nonprofit.png',
  },
  {
    id: 'initiation-ktp',
    date: 'November 2026',
    label: 'Initiated into KTP',
    title: 'Initiated into KTP',
    body: 'Getting officially initiated into Kappa Theta Pi meant joining a community of builders where learning felt collaborative—and where there was no limit to what we could create together.',
    image: '/images/journey-initiation.png',
  },
  {
    id: 'aauw',
    date: 'Up next',
    label: 'AAUW',
    title: 'Incoming Project Manager',
    body: 'Next chapter: leading a project for the American Association of University Women and serving as Director of Outreach for USC’s Networking Certification Club.',
    image: '/images/journey-aauw.png',
  },
]
