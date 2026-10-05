/**
 * All marketing copy for the SmartSender site.
 * Edit text here — components only handle layout and behaviour.
 */

export const nav = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Safety', href: '#safety' },
  { label: 'Compare', href: '#compare' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
] as const

export const ctas = {
  book: 'Book a walkthrough',
  evaluate: 'Request an evaluation',
  seeHow: 'See how it works',
}

export const announcement = 'Early-adopter licence — ₹13,999 one-time · Guided setup included'

export const hero = {
  eyebrow: 'Local-first Gmail outreach for lean teams',
  headlineLines: [
    { text: 'Follow up consistently.', highlight: '' },
    { text: 'Stay human at every send.', highlight: 'Stay human' },
  ],
  copy: 'SmartSender runs multi-step Gmail outreach from your Windows computer, prioritises follow-ups, detects replies, and keeps every message behind a human approval gate.',
  trust: ['One-time licence', 'Local execution', 'Human approval', 'No monthly subscription'],
  badge: 'Built for Windows',
}

export const problems = {
  items: [
    { n: '01', title: 'Spreadsheets remember contacts—not follow-ups.' },
    { n: '02', title: 'Manual reminders break as outreach grows.' },
    { n: '03', title: 'Subscription tools add cost before they add value.' },
  ],
  resolution: 'SmartSender keeps the process moving without removing your judgement.',
}

export const loop = {
  eyebrow: 'How it works',
  title: 'From CSV to reply\u2011safe sequences.',
  intro: 'Six stages. One loop. Every step stays visible and under your control.',
  stages: [
    { key: 'import', label: 'Import', copy: 'Import contacts from a validated CSV.' },
    { key: 'segment', label: 'Segment', copy: 'Organise contacts by campaign, role, company, or outreach goal.' },
    { key: 'sequence', label: 'Sequence', copy: 'Create personalised multi-step sequences with merge fields.' },
    { key: 'review', label: 'Review', copy: 'Inspect and edit every draft before approval.' },
    { key: 'send', label: 'Send', copy: 'SmartSender sends inside your chosen daily limits and schedule.' },
    { key: 'stop', label: 'Stop on reply', copy: 'When a reply is detected, remaining follow-ups stop automatically.' },
  ],
} as const

export const approval = {
  eyebrow: 'Human approval',
  title: 'Automation that still asks permission.',
  copy: 'Every outgoing draft stays in the Approval Queue until a person reviews it. Edit, approve, skip, or bulk-approve clean drafts while keeping questionable messages visible.',
  points: [
    { title: 'No silent sending', copy: 'Nothing leaves the Approval Queue without a person approving it.' },
    { title: 'Draft-level control', copy: 'Edit, approve, or skip each message individually.' },
    { title: 'Pause everything instantly', copy: 'One Pause All control stops sending across the app.' },
  ],
}

export const replySafe = {
  eyebrow: 'Reply-safe automation',
  title: 'The sequence ends when the conversation starts.',
  copy: 'SmartSender detects replies and prevents the next scheduled follow-up from being sent. Unsubscribes and bounces are also suppressed.',
  steps: [
    { day: 'Day 0', label: 'Initial email', state: 'sent' },
    { day: 'Day 2', label: 'Follow-up', state: 'sent' },
    { day: 'Day 3', label: 'Reply received', state: 'reply' },
    { day: 'Day 5', label: 'Final follow-up', state: 'stopped' },
  ],
} as const

export const localFirst = {
  eyebrow: 'Local-first privacy',
  title: 'Your outreach stays on your computer.',
  copy: 'SmartSender runs locally on your Windows machine. There is no SmartSender cloud server storing your contacts, drafts, or outreach history.',
  facts: [
    'Runs locally',
    'No SmartSender cloud server',
    'Gmail sent from your account',
    'Local JSON storage',
    'Computer must remain awake while sending',
  ],
}

export const features = {
  eyebrow: 'Product',
  title: 'Everything a disciplined outreach routine needs.',
  intro: 'Focused tools for running Gmail sequences day to day — nothing built for maximum volume.',
  items: [
    { key: 'campaign', title: 'Campaign builder', copy: 'Build multi-step outreach sequences using first name, company, and job-title merge fields.' },
    { key: 'priority', title: 'Follow-up prioritisation', copy: 'Due follow-ups are handled before new outreach.' },
    { key: 'controls', title: 'Daily controls', copy: 'Set daily caps, sending hours, and randomized delays.' },
    { key: 'classify', title: 'Reply classification', copy: 'AI-assisted labels for interested, question, not now, wrong person, out of office, unsubscribe, and bounce.', ai: true },
    { key: 'drafting', title: 'AI-assisted drafting', copy: 'Generate suggested sequences and reply drafts while retaining human review.', ai: true },
    { key: 'accounts', title: 'Multi-account support', copy: 'Connect more than one Gmail account.' },
    { key: 'contacts', title: 'Contact management', copy: 'Track active, replied, suppressed, bounced, unsubscribed, and completed contacts.' },
    { key: 'analytics', title: 'Analytics', copy: 'Review campaign activity and outreach outcomes.' },
    { key: 'pause', title: 'Pause All', copy: 'Stop sending immediately from anywhere in the application.' },
    { key: 'dark', title: 'Dark mode', copy: 'A focused interface for daily outreach operations.' },
  ],
} as const

export const audiences = {
  eyebrow: 'Built for',
  title: 'Designed for teams that cannot afford to lose the follow-up.',
  items: [
    { key: 'founders', title: 'Founders', copy: 'Maintain consistent prospect and partnership follow-ups without hiring an SDR.' },
    { key: 'consultants', title: 'Independent consultants', copy: 'Run disciplined business-development outreach without adding another monthly tool.' },
    { key: 'agencies', title: 'Small agencies', copy: 'Keep prospecting campaigns organised while preserving review and control.' },
    { key: 'recruiters', title: 'Recruiters', copy: 'Manage candidate and client follow-ups without emailing people who already replied.' },
    { key: 'sales', title: 'Lean B2B sales teams', copy: 'Prioritise due follow-ups and maintain sensible sending limits.' },
  ],
} as const

export type CellValue = { v: 'yes' | 'no' | 'partial' | 'text'; label: string }

export const comparison = {
  eyebrow: 'Honest comparison',
  title: 'Built for control—not maximum volume.',
  columns: ['SmartSender', 'Manual Gmail + spreadsheets', 'Typical subscription outreach tools'],
  rows: [
    { label: 'Multi-step follow-ups', cells: [{ v: 'yes', label: 'Yes' }, { v: 'partial', label: 'Manual' }, { v: 'yes', label: 'Usually' }] },
    { label: 'Automatic reply detection', cells: [{ v: 'yes', label: 'Yes' }, { v: 'no', label: 'No' }, { v: 'yes', label: 'Usually' }] },
    { label: 'Human approval gate', cells: [{ v: 'yes', label: 'Yes' }, { v: 'yes', label: 'Every email is manual' }, { v: 'partial', label: 'Varies' }] },
    { label: 'Local execution', cells: [{ v: 'yes', label: 'Yes' }, { v: 'yes', label: 'Yes' }, { v: 'no', label: 'Cloud-based' }] },
    { label: 'Monthly subscription', cells: [{ v: 'text', label: 'No monthly subscription' }, { v: 'text', label: 'None beyond existing tools' }, { v: 'text', label: 'Typically monthly' }] },
    { label: 'Works while the computer is off', cells: [{ v: 'no', label: 'No' }, { v: 'no', label: 'No' }, { v: 'yes', label: 'Usually' }] },
    { label: 'Built-in lead database', cells: [{ v: 'no', label: 'No' }, { v: 'no', label: 'No' }, { v: 'partial', label: 'Varies' }] },
    { label: 'CRM sync', cells: [{ v: 'no', label: 'No' }, { v: 'no', label: 'No' }, { v: 'partial', label: 'Varies' }] },
    { label: 'Windows support', cells: [{ v: 'yes', label: 'Yes' }, { v: 'yes', label: 'Yes' }, { v: 'partial', label: 'Via browser' }] },
  ] as { label: string; cells: CellValue[] }[],
  note: 'SmartSender is intentionally designed for controlled outreach by lean teams. It is not a high-volume cloud sending platform.',
}

export const pricing = {
  eyebrow: 'Pricing',
  title: 'One licence. No monthly SmartSender bill.',
  label: 'Early adopter',
  price: '₹13,999',
  suffix: 'One-time licence',
  includes: [
    'Guided setup',
    'Seven-day evaluation before activation',
    'Six months of bug fixes and email support',
    'One free device transfer',
    'Multi-step campaigns',
    'Reply detection',
    'Human approval queue',
    'AI-assisted features',
    'No recurring SmartSender subscription',
  ],
  notes: [
    'Windows only',
    'Gmail App Password required',
    'Computer must be on and awake while sending',
    'Gmail or infrastructure charges, if any, are not included',
    'Licence terms apply',
  ],
}

export const demo = {
  eyebrow: 'Walkthrough',
  title: 'See the workflow before you install.',
  comingSoon: 'Live product walkthrough available',
  comingSoonSub: 'Book a short session to see campaign setup, draft approval, reply detection, and follow-up controls in action.',
}

export const faqs = [
  { q: 'What is SmartSender?', a: 'SmartSender is a Windows application that helps small teams run structured Gmail outreach and follow-up sequences while keeping drafts behind a human approval step.' },
  { q: 'Is SmartSender a cloud platform?', a: 'No. The application runs locally on the user’s Windows computer. SmartSender does not require its own cloud server to operate.' },
  { q: 'Does my computer need to stay on?', a: 'Yes. Because sending runs locally, the computer must remain on, awake, and connected to the internet during the sending window.' },
  { q: 'Does it stop after someone replies?', a: 'Yes. SmartSender detects replies and stops remaining follow-ups for that contact.' },
  { q: 'Can I review emails before they are sent?', a: 'Yes. Drafts are placed in an Approval Queue for review, editing, approval, or skipping.' },
  { q: 'Does it find leads?', a: 'No. SmartSender does not include a lead database or lead-sourcing service. Contacts are imported through CSV.' },
  { q: 'Does it work on Mac?', a: 'The current release is Windows only.' },
  { q: 'Is there a monthly fee?', a: 'No SmartSender subscription. The early-adopter licence is ₹13,999 one-time. Third-party services you choose to use — or any future optional services — may have their own costs.' },
  { q: 'Is AI required?', a: 'No. The core outreach workflow — sequences, approval, sending, and reply detection — works without relying on AI. AI-assisted features can help classify replies and suggest draft content, always subject to your review.' },
  { q: 'What support is included?', a: 'Guided setup, six months of bug fixes and email support, and one free device transfer are included with the early-adopter licence.' },
]

export const finalCta = {
  title: 'Make every follow-up intentional.',
  copy: 'See how SmartSender fits your current Gmail outreach process in a short, practical walkthrough.',
  trust: '₹13,999 one-time · Windows · Guided setup included',
  founderTitle: 'Built and supported by Shubham',
  founderCopy:
    'SmartSender is independent software for lean teams. Setup and support are handled directly—not passed through a large support queue.',
}

export const footer = {
  tagline: 'Independent software built for controlled Gmail outreach.',
}
