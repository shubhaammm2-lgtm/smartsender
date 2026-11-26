'use client'

import { useEffect } from 'react'
import { SITE_URL } from '@/lib/site-config'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SmartSender',
  operatingSystem: 'Windows',
  applicationCategory: 'BusinessApplication',
  url: SITE_URL,
  description:
    'A one-time-licence Windows application for human-controlled Gmail outreach with multi-step sequences, reply detection, and approval before sending.',
  offers: { '@type': 'Offer', price: '13999', priceCurrency: 'INR' },
}

const NAV = [
  { label: 'Product', href: '#product' },
  { label: 'How it works', href: '#how' },
  { label: 'Safety', href: '#safety' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

const FEATURES = [
  {
    n: '01',
    title: 'Multi-step sequences',
    body: 'Build a 3, 5 or 7-touch follow-up once. SmartSender runs the cadence and never forgets the second email.',
  },
  {
    n: '02',
    title: 'Reply detection',
    body: 'The moment a prospect replies, that sequence stops. Nobody gets chased after they have answered.',
  },
  {
    n: '03',
    title: 'Approval gate',
    body: 'Every message waits behind a human yes. Nothing leaves your outbox without your click.',
  },
  {
    n: '04',
    title: 'Runs on your machine',
    body: 'No cloud dashboard, no shared inbox, no server holding your prospect list. It runs locally on Windows.',
  },
  {
    n: '05',
    title: 'Priority queue',
    body: 'Today view ranks who is warmest — replies first, then due follow-ups, then cold restarts.',
  },
  {
    n: '06',
    title: 'Pause all',
    body: 'One switch stops every sequence instantly. Meetings, holidays and bad days are all allowed.',
  },
]

const STEPS = [
  {
    big: '01',
    title: 'Import your list',
    body: 'Bring contacts in from a CSV or paste them in. Choose how many touches and how far apart they land.',
  },
  {
    big: '02',
    title: 'Approve each send',
    body: 'SmartSender drafts the next email in the sequence. You read it, edit it if you like, then approve.',
  },
  {
    big: '03',
    title: 'Let it remember',
    body: 'Follow-ups happen on schedule, replies stop the thread, and the queue is ready for you each morning.',
  },
]

const STATS = [
  { value: '13,999', unit: '₹', label: 'One-time licence, no monthly fee' },
  { value: '0', unit: '', label: 'Subscriptions, per-seat or per-email charges' },
  { value: '100', unit: '%', label: 'Of sends pass through your approval' },
  { value: '1', unit: '', label: 'Windows machine, nothing in the cloud' },
]

const PLANS = [
  {
    tier: 'Early adopter',
    price: '₹13,999',
    per: 'one-time',
    desc: 'Full licence, guided setup included. For the first 100 teams.',
    items: [
      'Lifetime licence for one Windows machine',
      'Guided setup call with the founder',
      'All current sequences and features',
      'Priority email support',
    ],
    go: 'Book a walkthrough',
    featured: true,
    badge: 'Opening offer',
  },
  {
    tier: 'Team',
    price: '₹34,999',
    per: 'one-time',
    desc: 'Five machines, one shared sequence library.',
    items: [
      'Five Windows seats',
      'Shared sequence templates',
      'Onboarding for the whole team',
      'Priority support',
    ],
    go: 'Talk to us',
  },
  {
    tier: 'Custom',
    price: 'Let’s talk',
    per: '',
    desc: 'For agencies and larger sales floors.',
    items: [
      'Ten or more seats',
      'Custom sequence design',
      'Private onboarding',
      'Direct line to engineering',
    ],
    go: 'Request a quote',
  },
]

const FAQ = [
  {
    q: 'Does this send from my own Gmail account?',
    a: 'Yes. SmartSender works with your existing Gmail, so replies land in the inbox you already read — no new address to monitor.',
  },
  {
    q: 'Is it really a one-time payment?',
    a: 'Yes. ₹13,999 buys the licence. There is no monthly subscription, no per-email charge and no per-seat upgrade trap.',
  },
  {
    q: 'What happens if I miss a day?',
    a: 'Nothing breaks. Sequences wait for you. Pause all stops everything, and the queue picks up exactly where you left it.',
  },
  {
    q: 'Can I send without reading each email?',
    a: 'You can, but the approval gate is the default for a reason. Most users leave it on — it is what keeps replies human.',
  },
]

export default function HomePage() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-rv]'))

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <style>{css}</style>

      <div className="ss-grain" aria-hidden="true" />
      <div className="ss-rules" aria-hidden="true" />

      <header className="ss-head">
        <div className="ss-wrap">
          <nav className="ss-nav">
            <a className="ss-brand" href="#top" aria-label="SmartSender home">
              <span className="ss-mark">S</span>
              <span>SmartSender</span>
            </a>

            <div className="ss-links">
              {NAV.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
            </div>

            <a className="ss-cta-sm" href="#contact">
              Book a walkthrough
              <Arrow />
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ── HERO ── */}
        <section className="ss-hero">
          <div className="ss-wrap">
            <div className="ss-hero-grid">
              <div>
                <div className="ss-chip" data-rv>
                  <span className="ss-dot" />
                  <span className="ss-mono">Local-first Gmail outreach</span>
                </div>

                <h1 className="ss-display" data-rv>
                  Follow up
                  <br />
                  <span className="ss-dim">consistently.</span>
                  <br />
                  <em>Stay human.</em>
                </h1>

                <p className="ss-lede" data-rv>
                  SmartSender runs multi-step Gmail outreach from your own Windows machine — follows up on
                  schedule, stops the moment someone replies, and keeps every message behind a human yes.
                </p>

                <div className="ss-actions" data-rv>
                  <a className="ss-btn ss-btn-primary" href="#contact">
                    Book a walkthrough
                    <Arrow />
                  </a>
                  <a className="ss-btn ss-btn-ghost" href="#how">
                    See how it works
                    <Arrow />
                  </a>
                </div>

                <div className="ss-micro" data-rv>
                  <span>One-time licence</span>
                  <i />
                  <span>Local execution</span>
                  <i />
                  <span>Human approval</span>
                  <i />
                  <span>No subscription</span>
                </div>
              </div>

              {/* drifting mail + orbit */}
              <div className="ss-visual" data-rv>
                <div className="ss-orbit" aria-hidden="true">
                  <svg viewBox="0 0 500 500" role="presentation">
                    <circle className="ss-ring ss-ring-faint" cx="250" cy="250" r="200" />
                    <circle className="ss-ring ss-ring-dash" cx="250" cy="250" r="176" />
                    <ellipse
                      className="ss-ring"
                      cx="250"
                      cy="250"
                      rx="184"
                      ry="126"
                      transform="rotate(-26 250 250)"
                    />
                    <ellipse
                      className="ss-ring"
                      cx="250"
                      cy="250"
                      rx="170"
                      ry="72"
                      transform="rotate(34 250 250)"
                      strokeDasharray="2 6"
                    />
                    <circle className="ss-ring ss-ring-dash2" cx="250" cy="250" r="146" />

                    <g stroke="rgba(19,20,15,.26)" strokeWidth=".7" fill="none">
                      <path d="M250 176 L250 76" />
                      <path d="M312 208 L390 154" />
                      <path d="M326 286 L444 300" />
                      <path d="M288 324 L346 406" />
                      <path d="M204 322 L156 400" />
                      <path d="M186 286 L74 270" />
                      <path d="M194 220 L132 148" />
                    </g>

                    <g className="ss-node">
                      <circle className="ss-pulse" cx="250" cy="76" r="4.5" />
                      <circle cx="250" cy="76" r="6" />
                      <text x="250" y="58" textAnchor="middle">01</text>
                      <text className="name" x="250" y="94" textAnchor="middle">Sequence</text>
                    </g>
                    <g className="ss-node">
                      <circle className="ss-pulse" cx="390" cy="154" r="4.5" />
                      <circle cx="390" cy="154" r="6" />
                      <text x="404" y="146">02</text>
                      <text className="name" x="404" y="166">Reply detection</text>
                    </g>
                    <g className="ss-node">
                      <circle className="ss-pulse" cx="444" cy="300" r="4.5" />
                      <circle cx="444" cy="300" r="6" />
                      <text x="458" y="292">03</text>
                      <text className="name" x="458" y="312">Approval gate</text>
                    </g>
                    <g className="ss-node">
                      <circle className="ss-pulse" cx="346" cy="406" r="4.5" />
                      <circle cx="346" cy="406" r="6" />
                      <text x="360" y="400">04</text>
                      <text className="name" x="360" y="420">Local run</text>
                    </g>
                    <g className="ss-node">
                      <circle className="ss-pulse" cx="156" cy="400" r="4.5" />
                      <circle cx="156" cy="400" r="6" />
                      <text x="142" y="394" textAnchor="end">05</text>
                      <text className="name" x="142" y="414" textAnchor="end">Follow-ups</text>
                    </g>
                    <g className="ss-node">
                      <circle className="ss-pulse" cx="74" cy="270" r="4.5" />
                      <circle cx="74" cy="270" r="6" />
                      <text x="60" y="262" textAnchor="end">06</text>
                      <text className="name" x="60" y="282" textAnchor="end">Pause all</text>
                    </g>
                    <g className="ss-node">
                      <circle className="ss-pulse" cx="132" cy="148" r="4.5" />
                      <circle cx="132" cy="148" r="6" />
                      <text x="118" y="140" textAnchor="end">07</text>
                      <text className="name" x="118" y="160" textAnchor="end">Your Gmail</text>
                    </g>
                  </svg>
                  <span className="ss-orbit-note ss-mono">[ 07 moving parts · 0 servers ]</span>
                </div>

                <div className="ss-mail">
                  <svg viewBox="0 0 500 500" role="img" aria-label="A mail envelope drifting across the page">
                    <defs>
                      <linearGradient id="ssMail" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#EEECE4" />
                      </linearGradient>
                      <filter id="ssShadow" x="-30%" y="-30%" width="160%" height="160%">
                        <feGaussianBlur in="SourceAlpha" stdDeviation="10" />
                        <feOffset dx="0" dy="16" result="b" />
                        <feComponentTransfer>
                          <feFuncA type="linear" slope=".16" />
                        </feComponentTransfer>
                        <feMerge>
                          <feMergeNode />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* body */}
                    <path
                      d="M96 176 L250 268 L404 176 L250 84 Z"
                      fill="url(#ssMail)"
                      stroke="#131410"
                      strokeWidth="1.3"
                      filter="url(#ssShadow)"
                    />
                    {/* fold */}
                    <path d="M96 176 L250 268 L404 176" fill="none" stroke="#131410" strokeWidth="1" opacity=".45" />
                    <path d="M250 84 L250 268" fill="none" stroke="#131410" strokeWidth=".9" opacity=".3" />
                    {/* lower flaps */}
                    <path d="M250 268 L96 356" fill="none" stroke="#131410" strokeWidth="1" opacity=".38" />
                    <path d="M250 268 L404 356" fill="none" stroke="#131410" strokeWidth="1" opacity=".38" />
                    {/* letter peeking */}
                    <path d="M122 282 L250 322 L378 282" fill="none" stroke="rgba(88,120,20,.45)" strokeWidth="1.2" />
                    <rect x="132" y="206" width="30" height="18" rx="2" fill="var(--ss-accent)" />
                    <circle cx="250" cy="322" r="4.5" fill="var(--ss-accent)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── MARQUEE ── */}
        <div className="ss-strip" aria-hidden="true">
          <div className="ss-strip-inner">
            {[0, 1].map((k) => (
              <div key={k} className="ss-strip-set">
                <span>Multi-step sequences</span>
                <span>Reply detection</span>
                <span>Human approval gate</span>
                <span>Runs on Windows</span>
                <span>No monthly fee</span>
                <span>Priority queue</span>
                <span>Pause all</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── PRODUCT ── */}
        <section className="ss-sec" id="product">
          <div className="ss-wrap">
            <div className="ss-head-grid">
              <div className="ss-num" data-rv>
                <span className="ss-mono">01</span>
                <span className="ss-rule" />
                <span className="ss-mono">Product</span>
              </div>
              <div>
                <h2 className="ss-statement" data-rv>
                  Built for the part everyone else <em>skips.</em>
                </h2>
                <p className="ss-sub" data-rv>
                  Tools promise volume. The thing that actually wins deals is the third follow-up sent six
                  days later — written like a person, landing in a real inbox. That is the whole product.
                </p>
              </div>
            </div>

            <div className="ss-grid">
              {FEATURES.map((f, i) => (
                <article key={f.n} className="ss-feat" data-rv style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="ss-feat-n">{f.n}</span>
                  <span className="ss-feat-arrow">
                    <Arrow />
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW ── */}
        <section className="ss-sec ss-sec-alt" id="how">
          <div className="ss-wrap">
            <div className="ss-head-grid">
              <div className="ss-num" data-rv>
                <span className="ss-mono">02</span>
                <span className="ss-rule" />
                <span className="ss-mono">How it works</span>
              </div>
              <div>
                <h2 className="ss-statement" data-rv>
                  Live in an afternoon. <em>Not a quarter.</em>
                </h2>
              </div>
            </div>

            <div className="ss-steps">
              {STEPS.map((s, i) => (
                <div key={s.big} className="ss-step" data-rv style={{ transitionDelay: `${i * 60}ms` }}>
                  <span className="ss-step-big">{s.big}</span>
                  <h4>{s.title}</h4>
                  <p>{s.body}</p>
                </div>
              ))}
            </div>

            <div className="ss-stats">
              {STATS.map((s, i) => (
                <div key={s.label} className="ss-stat" data-rv style={{ transitionDelay: `${i * 50}ms` }}>
                  <div className="ss-stat-v">
                    {s.unit && s.unit !== '₹' ? <i>{s.unit}</i> : null}
                    {s.unit === '₹' ? <i>{s.unit}</i> : null}
                    <span>{s.value}</span>
                  </div>
                  <div className="ss-stat-k">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SAFETY ── */}
        <section className="ss-sec" id="safety">
          <div className="ss-wrap">
            <div className="ss-head-grid">
              <div className="ss-num" data-rv>
                <span className="ss-mono">03</span>
                <span className="ss-rule" />
                <span className="ss-mono">Safety</span>
              </div>
              <div>
                <h2 className="ss-statement" data-rv>
                  Nothing sends that you have not <em>read.</em>
                </h2>
                <p className="ss-sub" data-rv>
                  Your contacts never leave your laptop. There is no shared server to breach, no dashboard
                  login to forget, and no way for a sequence to run while you are asleep.
                </p>
              </div>
            </div>

            <div className="ss-safety">
              <div className="ss-safety-item" data-rv>
                <h4>Approval before every send</h4>
                <p>
                  Each draft waits in the queue. You read it, edit the line that sounds wrong, and approve it.
                  Skip a day and the queue simply waits for you.
                </p>
              </div>
              <div className="ss-safety-item" data-rv>
                <h4>Your data stays local</h4>
                <p>
                  Contacts, drafts and history live in a local database on your Windows machine. Nothing is
                  uploaded to a third-party CRM to be sold, synced or subpoenaed.
                </p>
              </div>
              <div className="ss-safety-item" data-rv>
                <h4>Replies stop everything</h4>
                <p>
                  The instant someone replies, that sequence ends. No one gets a cheerful “just bumping this
                  to the top of your inbox” after they already answered.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── PRICING ── */}
        <section className="ss-sec ss-sec-alt" id="pricing">
          <div className="ss-wrap">
            <div className="ss-head-grid">
              <div className="ss-num" data-rv>
                <span className="ss-mono">04</span>
                <span className="ss-rule" />
                <span className="ss-mono">Pricing</span>
              </div>
              <div>
                <h2 className="ss-statement" data-rv>
                  Pay once. <em>Own it.</em>
                </h2>
                <p className="ss-sub" data-rv>
                  No per-email pricing games, no annual renewal email, no “contact sales” wall to see a
                  number. Here is the number.
                </p>
              </div>
            </div>

            <div className="ss-plans">
              {PLANS.map((p, i) => (
                <div
                  key={p.tier}
                  className={`ss-plan${p.featured ? ' is-featured' : ''}`}
                  data-rv
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="ss-plan-top">
                    <h4>{p.tier}</h4>
                    {p.badge && <span className="ss-badge">{p.badge}</span>}
                  </div>
                  <div className="ss-price">
                    <b>{p.price}</b>
                    {p.per && <span>{p.per}</span>}
                  </div>
                  <p className="ss-plan-desc">{p.desc}</p>
                  <ul>
                    {p.items.map((it) => (
                      <li key={it}>
                        <Check />
                        {it}
                      </li>
                    ))}
                  </ul>
                  <a className="ss-plan-go" href="#contact">
                    {p.go}
                    <Arrow />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="ss-sec" id="faq">
          <div className="ss-wrap">
            <div className="ss-head-grid">
              <div className="ss-num" data-rv>
                <span className="ss-mono">05</span>
                <span className="ss-rule" />
                <span className="ss-mono">Questions</span>
              </div>
              <div>
                <h2 className="ss-statement" data-rv>
                  The things people ask <em>before buying.</em>
                </h2>
              </div>
            </div>

            <div className="ss-faq">
              {FAQ.map((f, i) => (
                <details key={f.q} className="ss-faq-item" data-rv style={{ transitionDelay: `${i * 40}ms` }}>
                  <summary>
                    <span>{f.q}</span>
                    <span className="ss-faq-plus" aria-hidden="true" />
                  </summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACT ── */}
        <section className="ss-band" id="contact">
          <div className="ss-wrap">
            <h2 data-rv>
              Show us the follow-up
              <br />
              <em>you keep forgetting.</em>
            </h2>
            <p className="ss-band-lede" data-rv>
              Book twenty minutes. We will build one real sequence together in your own Gmail, with your own
              list — and you can decide afterwards whether the licence is worth it.
            </p>
            <div className="ss-band-row">
              <div className="ss-contact" data-rv>
                <span className="ss-mono">Direct line</span>
                <a href="mailto:hello@smartsender.co.in">hello@smartsender.co.in</a>
              </div>
              <a className="ss-btn ss-btn-invert" href="mailto:hello@smartsender.co.in?subject=Walkthrough%20request" data-rv>
                Book a walkthrough
                <Arrow />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="ss-foot">
        <div className="ss-wrap">
          <div className="ss-foot-top">
            <div className="ss-foot-brand">
              <a className="ss-brand" href="#top">
                <span className="ss-mark">S</span>
                <span>SmartSender</span>
              </a>
              <p>
                A one-time-licence Windows app for human-controlled Gmail outreach. Sequences that follow up,
                replies that stop them, and an approval gate before every send.
              </p>
            </div>

            <div className="ss-foot-cols">
              <div className="ss-foot-col">
                <h5>Product</h5>
                <a href="#product">Sequences</a>
                <a href="#product">Reply detection</a>
                <a href="#safety">Approval gate</a>
                <a href="#product">Local execution</a>
              </div>
              <div className="ss-foot-col">
                <h5>Company</h5>
                <a href="#how">How it works</a>
                <a href="#pricing">Pricing</a>
                <a href="#faq">FAQ</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="ss-foot-col">
                <h5>Legal</h5>
                <a href="/privacy">Privacy</a>
                <a href="/terms">Terms</a>
              </div>
            </div>
          </div>

          <div className="ss-foot-bottom">
            <span className="ss-mono">© 2026 SmartSender — smartsender.co.in</span>
            <span className="ss-mono">Built for Windows · Runs locally</span>
          </div>
        </div>
      </footer>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}

function Arrow() {
  return (
    <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M2 8h11M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Check() {
  return (
    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8.5l3.5 3.5L13 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const css = `
:root{
  --ss-ink:#131410;
  --ss-paper:#F7F5EF;
  --ss-paper2:#EFECE3;
  --ss-line:rgba(19,20,15,.13);
  --ss-line-strong:rgba(19,20,15,.3);
  --ss-muted:#6F6B60;
  --ss-accent:#7FA31C;
  --ss-ease:cubic-bezier(.16,1,.3,1);
  --ss-pad:clamp(20px,4vw,64px);
}
.ss-grain{
  position:fixed;inset:0;z-index:60;pointer-events:none;opacity:.03;mix-blend-mode:multiply;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='240' height='240' filter='url(%23n)'/%3E%3C/svg%3E");
}
.ss-rules{
  position:fixed;inset:0;z-index:0;pointer-events:none;opacity:.55;
  background-image:repeating-linear-gradient(90deg,var(--ss-line) 0 1px,transparent 1px 25%);
}
.ss-wrap{max-width:1440px;margin:0 auto;padding:0 var(--ss-pad);position:relative;z-index:1}
.ss-mono{font-family:var(--font-geist-mono),ui-monospace,monospace;font-size:10.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--ss-muted)}

/* nav */
.ss-head{
  position:sticky;top:0;z-index:50;border-bottom:1px solid var(--ss-line);
  background:rgba(247,245,239,.86);backdrop-filter:blur(14px) saturate(140%);
}
.ss-nav{display:flex;align-items:center;justify-content:space-between;height:74px}
.ss-brand{display:flex;align-items:center;gap:11px;color:var(--ss-ink);text-decoration:none}
.ss-mark{
  width:33px;height:33px;border-radius:50%;background:var(--ss-ink);color:var(--ss-paper);
  display:grid;place-items:center;font-size:17px;line-height:1;transform:rotate(-8deg);
  transition:transform .7s var(--ss-ease);
}
.ss-brand:hover .ss-mark{transform:rotate(0) scale(1.06)}
.ss-brand>span:last-child{font-size:17px;font-weight:500;letter-spacing:-.02em}
.ss-links{display:flex;align-items:center;gap:34px}
.ss-links a{font-size:14px;color:#3C3933;position:relative;padding:4px 0;text-decoration:none}
.ss-links a::after{content:"";position:absolute;left:0;bottom:0;height:1px;width:0;background:var(--ss-ink);transition:width .5s var(--ss-ease)}
.ss-links a:hover::after{width:100%}
.ss-cta-sm{
  display:inline-flex;align-items:center;gap:9px;background:var(--ss-ink);color:var(--ss-paper);
  padding:12px 20px;border-radius:100px;font-size:13.5px;font-weight:500;text-decoration:none;
  transition:transform .45s var(--ss-ease),box-shadow .45s var(--ss-ease);
}
.ss-cta-sm:hover{transform:translateY(-2px);box-shadow:0 12px 28px -14px rgba(19,20,15,.65)}
.ss-cta-sm svg{transition:transform .45s var(--ss-ease)}
.ss-cta-sm:hover svg{transform:translateX(3px)}

/* hero */
.ss-hero{padding:clamp(48px,7vw,96px) 0 clamp(36px,5vw,64px)}
.ss-hero-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:clamp(28px,4vw,64px);align-items:center}
.ss-chip{
  display:inline-flex;align-items:center;gap:12px;border:1px solid var(--ss-line-strong);
  border-radius:100px;padding:9px 17px;margin-bottom:clamp(24px,3vw,34px);background:rgba(255,255,255,.5);
}
.ss-dot{width:6px;height:6px;border-radius:50%;background:var(--ss-accent);box-shadow:0 0 0 3px rgba(127,163,28,.18)}
.ss-chip .ss-mono{font-size:10px;color:#3C3933}
.ss-display{
  font-size:clamp(2.9rem,6.4vw,6.1rem);line-height:.92;letter-spacing:-.045em;font-weight:500;color:var(--ss-ink);
}
.ss-display em{font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:400;letter-spacing:-.02em}
.ss-dim{color:#A9A598}
.ss-lede{margin-top:clamp(22px,2.4vw,30px);font-size:clamp(1rem,1.28vw,1.12rem);line-height:1.7;color:#4B473F;max-width:42ch}
.ss-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:clamp(26px,3vw,38px)}
.ss-btn{
  display:inline-flex;align-items:center;gap:11px;padding:16px 26px;border-radius:100px;
  font-size:14.5px;font-weight:500;border:1px solid transparent;text-decoration:none;
  transition:all .5s var(--ss-ease);cursor:pointer;
}
.ss-btn-primary{background:var(--ss-ink);color:var(--ss-paper)}
.ss-btn-primary:hover{transform:translateY(-2px);box-shadow:0 18px 36px -18px rgba(19,20,15,.7)}
.ss-btn-ghost{border-color:var(--ss-line-strong);color:var(--ss-ink);background:transparent}
.ss-btn-ghost:hover{background:var(--ss-ink);color:var(--ss-paper);border-color:var(--ss-ink)}
.ss-btn svg{transition:transform .5s var(--ss-ease)}
.ss-btn:hover svg{transform:translateX(4px)}
.ss-micro{margin-top:clamp(32px,4vw,52px);display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center}
.ss-micro span{font-family:var(--font-geist-mono),monospace;font-size:9.5px;letter-spacing:.13em;text-transform:uppercase;color:var(--ss-muted)}
.ss-micro i{width:3px;height:3px;border-radius:50%;background:var(--ss-line-strong);display:inline-block}

/* visual */
.ss-visual{position:relative;aspect-ratio:1/1;width:100%;max-width:540px;margin-inline:auto}
.ss-orbit{position:absolute;inset:0;z-index:1}
.ss-orbit svg{width:100%;height:100%;overflow:visible}
.ss-ring{fill:none;stroke:var(--ss-line-strong);stroke-width:.7}
.ss-ring-faint{stroke:rgba(19,20,15,.08)}
.ss-ring-dash{stroke-dasharray:3 5;animation:ss-spin 90s linear infinite;transform-origin:250px 250px}
.ss-ring-dash2{stroke-dasharray:1.5 7;animation:ss-spin 140s linear infinite reverse;transform-origin:250px 250px}
@keyframes ss-spin{to{transform:rotate(360deg)}}
.ss-node circle{fill:var(--ss-paper);stroke:var(--ss-ink);stroke-width:1.1}
.ss-node text{font-family:var(--font-geist-mono),monospace;font-size:8px;letter-spacing:.1em;fill:var(--ss-muted)}
.ss-node text.name{font-family:var(--font-geist-sans),sans-serif;font-size:11px;letter-spacing:-.01em;fill:var(--ss-ink);font-weight:500}
.ss-pulse{fill:var(--ss-accent);animation:ss-pulse 3.4s ease-in-out infinite}
@keyframes ss-pulse{0%,100%{opacity:.25;r:4.5}50%{opacity:0;r:12}}
.ss-orbit-note{position:absolute;left:50%;transform:translateX(-50%);bottom:-4px;font-size:9px;color:#8E8A7E;white-space:nowrap}

.ss-mail{position:absolute;inset:0;z-index:2;display:flex;align-items:center;justify-content:center;pointer-events:none}
.ss-mail svg{width:100%;height:100%;overflow:visible;animation:ss-drift 11s ease-in-out infinite;will-change:transform}
@keyframes ss-drift{
  0%,100%{transform:translate(-3%,0) rotate(-1.6deg)}
  25%{transform:translate(1%,-2%) rotate(-.4deg)}
  50%{transform:translate(4%,1%) rotate(.9deg)}
  75%{transform:translate(1.5%,-1%) rotate(0deg)}
}

/* marquee */
.ss-strip{border-block:1px solid var(--ss-line);background:var(--ss-paper2);overflow:hidden;position:relative;z-index:1}
.ss-strip-inner{display:flex;width:max-content;animation:ss-slide 44s linear infinite}
.ss-strip:hover .ss-strip-inner{animation-play-state:paused}
@keyframes ss-slide{to{transform:translateX(-50%)}}
.ss-strip-set{display:flex}
.ss-strip-set span{
  display:inline-flex;align-items:center;gap:22px;padding:14px 0 14px 22px;white-space:nowrap;
  font-family:var(--font-geist-mono),monospace;font-size:10px;letter-spacing:.17em;text-transform:uppercase;color:#55514A;
}
.ss-strip-set span::after{content:"";width:3px;height:3px;border-radius:50%;background:var(--ss-line-strong)}

/* sections */
.ss-sec{padding:clamp(68px,9vw,124px) 0;position:relative;z-index:1}
.ss-sec-alt{background:var(--ss-paper2);border-block:1px solid var(--ss-line)}
.ss-head-grid{display:grid;grid-template-columns:230px 1fr;gap:clamp(22px,4vw,68px);align-items:start;margin-bottom:clamp(36px,5vw,68px)}
.ss-num{display:flex;align-items:center;gap:11px;padding-top:9px}
.ss-rule{height:1px;flex:1;background:var(--ss-line-strong);max-width:62px}
.ss-statement{font-size:clamp(1.85rem,3.6vw,3.25rem);line-height:1.06;letter-spacing:-.035em;font-weight:500;color:var(--ss-ink);max-width:23ch}
.ss-statement em{font-family:Georgia,serif;font-style:italic;font-weight:400}
.ss-sub{margin-top:18px;color:var(--ss-muted);max-width:54ch;font-size:15px;line-height:1.75}

/* feature grid */
.ss-grid{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--ss-line-strong)}
.ss-feat{
  padding:clamp(24px,2.6vw,38px) clamp(18px,2vw,30px);
  border-bottom:1px solid var(--ss-line);border-right:1px solid var(--ss-line);
  position:relative;transition:background .55s var(--ss-ease);
}
.ss-grid .ss-feat:nth-child(3n){border-right:none}
.ss-feat:hover{background:rgba(19,20,15,.035)}
.ss-feat-n{font-family:var(--font-geist-mono),monospace;font-size:10px;color:#9C978D;letter-spacing:.1em}
.ss-feat-arrow{position:absolute;top:clamp(24px,2.6vw,38px);right:clamp(18px,2vw,30px);opacity:0;transform:translate(-6px,6px);transition:all .55s var(--ss-ease);color:var(--ss-ink)}
.ss-feat:hover .ss-feat-arrow{opacity:1;transform:none}
.ss-feat h3{font-size:clamp(1.15rem,1.5vw,1.42rem);font-weight:500;letter-spacing:-.025em;margin:clamp(26px,3.6vw,50px) 0 10px;color:var(--ss-ink)}
.ss-feat p{font-size:14.3px;color:#55514A;line-height:1.7;max-width:36ch}

/* steps */
.ss-steps{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(16px,2.2vw,28px)}
.ss-step{
  border:1px solid var(--ss-line);border-radius:2px;padding:clamp(24px,2.6vw,36px);
  background:linear-gradient(180deg,rgba(255,255,255,.6),transparent);
  transition:border-color .5s var(--ss-ease),transform .5s var(--ss-ease);
}
.ss-step:hover{border-color:var(--ss-line-strong);transform:translateY(-3px)}
.ss-step-big{display:block;font-family:Georgia,serif;font-size:clamp(3rem,5vw,4.4rem);line-height:.78;color:#B9B4A8;margin-bottom:22px}
.ss-step h4{font-size:1.1rem;font-weight:500;letter-spacing:-.02em;margin-bottom:9px;color:var(--ss-ink)}
.ss-step p{font-size:14px;color:#55514A;line-height:1.72}

/* stats */
.ss-stats{display:grid;grid-template-columns:repeat(4,1fr);border-top:1px solid var(--ss-line-strong);margin-top:clamp(40px,5vw,70px)}
.ss-stat{padding:clamp(28px,3.4vw,44px) clamp(16px,2vw,30px);border-right:1px solid var(--ss-line)}
.ss-stat:last-child{border-right:none}
.ss-stat-v{display:flex;align-items:baseline;gap:2px;font-size:clamp(2rem,3.5vw,3rem);font-weight:500;letter-spacing:-.04em;line-height:1;color:var(--ss-ink)}
.ss-stat-v i{font-family:Georgia,serif;font-style:italic;font-size:.58em;color:var(--ss-muted)}
.ss-stat-k{margin-top:13px;font-family:var(--font-geist-mono),monospace;font-size:9.5px;letter-spacing:.12em;text-transform:uppercase;color:var(--ss-muted);line-height:1.65}

/* safety */
.ss-safety{display:grid;grid-template-columns:repeat(3,1fr);border-top:1px solid var(--ss-line-strong)}
.ss-safety-item{padding:clamp(24px,2.6vw,38px) clamp(18px,2vw,32px);border-right:1px solid var(--ss-line);border-bottom:1px solid var(--ss-line)}
.ss-safety-item:last-child{border-right:none}
.ss-safety-item h4{font-size:1.06rem;font-weight:500;letter-spacing:-.02em;margin-bottom:10px;color:var(--ss-ink)}
.ss-safety-item p{font-size:14px;color:#55514A;line-height:1.72;max-width:38ch}

/* pricing */
.ss-plans{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(14px,1.9vw,22px)}
.ss-plan{
  border:1px solid var(--ss-line);border-radius:2px;padding:clamp(26px,3vw,40px);
  display:flex;flex-direction:column;background:var(--ss-paper);
  transition:border-color .5s var(--ss-ease),box-shadow .5s var(--ss-ease),transform .5s var(--ss-ease);
}
.ss-plan:hover{border-color:var(--ss-line-strong);box-shadow:0 26px 60px -42px rgba(19,20,15,.42);transform:translateY(-4px)}
.ss-plan.is-featured{background:var(--ss-ink);border-color:var(--ss-ink);color:var(--ss-paper)}
.ss-plan-top{display:flex;justify-content:space-between;align-items:center;gap:10px}
.ss-plan-top h4{font-size:1.2rem;font-weight:500;letter-spacing:-.02em;color:inherit}
.ss-badge{font-family:var(--font-geist-mono),monospace;font-size:9px;letter-spacing:.12em;text-transform:uppercase;border:1px solid rgba(247,245,239,.32);padding:4px 10px;border-radius:100px}
.ss-price{display:flex;align-items:baseline;gap:6px;margin:26px 0 8px}
.ss-price b{font-size:clamp(2rem,3vw,2.7rem);font-weight:500;letter-spacing:-.04em;line-height:1;color:inherit}
.ss-price span{font-size:12.5px;opacity:.6}
.ss-plan-desc{font-size:13.5px;line-height:1.65;color:#5B574F;margin-bottom:26px;min-height:46px}
.ss-plan.is-featured .ss-plan-desc{color:rgba(247,245,239,.7)}
.ss-plan ul{list-style:none;display:flex;flex-direction:column;gap:11px;margin:0 0 30px;padding:0;flex:1}
.ss-plan li{display:flex;gap:9px;font-size:13.7px;line-height:1.52;color:#46423C}
.ss-plan.is-featured li{color:rgba(247,245,239,.88)}
.ss-plan li svg{flex:0 0 auto;margin-top:3px;opacity:.55}
.ss-plan-go{
  display:flex;align-items:center;justify-content:space-between;gap:12px;text-decoration:none;color:inherit;
  border-top:1px solid var(--ss-line);padding-top:20px;font-size:13.6px;font-weight:500;
}
.ss-plan.is-featured .ss-plan-go{border-color:rgba(247,245,239,.2)}
.ss-plan-go svg{transition:transform .45s var(--ss-ease)}
.ss-plan:hover .ss-plan-go svg{transform:translateX(4px)}

/* faq */
.ss-faq{border-top:1px solid var(--ss-line-strong)}
.ss-faq-item{border-bottom:1px solid var(--ss-line)}
.ss-faq-item summary{
  display:flex;align-items:center;justify-content:space-between;gap:24px;cursor:pointer;
  padding:clamp(20px,2.4vw,28px) 0;font-size:clamp(1rem,1.3vw,1.15rem);font-weight:500;letter-spacing:-.02em;
  color:var(--ss-ink);list-style:none;
}
.ss-faq-item summary::-webkit-details-marker{display:none}
.ss-faq-plus{position:relative;width:14px;height:14px;flex:0 0 auto}
.ss-faq-plus::before,.ss-faq-plus::after{content:"";position:absolute;background:var(--ss-ink);transition:transform .45s var(--ss-ease)}
.ss-faq-plus::before{left:0;top:6.5px;width:14px;height:1px}
.ss-faq-plus::after{top:0;left:6.5px;height:14px;width:1px}
.ss-faq-item[open] .ss-faq-plus::after{transform:rotate(90deg);opacity:0}
.ss-faq-item p{margin:0 0 clamp(20px,2.4vw,28px);font-size:14.6px;line-height:1.75;color:#55514A;max-width:66ch}

/* band */
.ss-band{background:var(--ss-ink);color:var(--ss-paper);position:relative;overflow:hidden;z-index:1}
.ss-band::before{content:"";position:absolute;inset:0;pointer-events:none;background-image:repeating-linear-gradient(90deg,rgba(247,245,239,.06) 0 1px,transparent 1px 25%)}
.ss-band .ss-wrap{padding-block:clamp(64px,9vw,118px);position:relative;z-index:1}
.ss-band h2{font-size:clamp(2.1rem,4.8vw,4.4rem);line-height:.98;letter-spacing:-.042em;font-weight:500;max-width:20ch}
.ss-band h2 em{font-family:Georgia,serif;font-style:italic;font-weight:400;color:#C7C2B4}
.ss-band-lede{margin-top:clamp(22px,3vw,30px);font-size:clamp(1rem,1.2vw,1.1rem);line-height:1.7;color:rgba(247,245,239,.7);max-width:46ch}
.ss-band-row{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:34px;margin-top:clamp(34px,5vw,58px)}
.ss-contact{display:flex;flex-direction:column;gap:9px}
.ss-contact .ss-mono{color:rgba(247,245,239,.45)}
.ss-contact a{font-size:clamp(1.1rem,1.9vw,1.5rem);letter-spacing:-.02em;color:inherit;text-decoration:none;border-bottom:1px solid rgba(247,245,239,.22);padding-bottom:4px;transition:border-color .4s var(--ss-ease)}
.ss-contact a:hover{border-color:var(--ss-paper)}
.ss-btn-invert{background:var(--ss-paper);color:var(--ss-ink)}
.ss-btn-invert:hover{transform:translateY(-2px);box-shadow:0 20px 44px -22px rgba(247,245,239,.55)}

/* footer */
.ss-foot{padding:clamp(40px,5vw,66px) 0 34px;position:relative;z-index:1}
.ss-foot-top{display:flex;flex-wrap:wrap;justify-content:space-between;gap:34px;padding-bottom:clamp(30px,4vw,50px);border-bottom:1px solid var(--ss-line)}
.ss-foot-brand{max-width:300px}
.ss-foot-brand p{font-size:13.4px;color:#6F6B60;margin-top:14px;line-height:1.68}
.ss-foot-cols{display:flex;flex-wrap:wrap;gap:clamp(30px,6vw,92px)}
.ss-foot-col h5{font-family:var(--font-geist-mono),monospace;font-size:9.5px;letter-spacing:.15em;text-transform:uppercase;color:#8E8A7E;margin:0 0 16px;font-weight:400}
.ss-foot-col a{display:block;font-size:13.8px;color:#46423C;margin-bottom:11px;text-decoration:none;width:fit-content;position:relative}
.ss-foot-col a::after{content:"";position:absolute;left:0;bottom:-1px;height:1px;width:0;background:var(--ss-ink);transition:width .45s var(--ss-ease)}
.ss-foot-col a:hover::after{width:100%}
.ss-foot-bottom{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;padding-top:26px}
.ss-foot-bottom .ss-mono{font-size:9.5px;color:#8E8A7E}

/* reveal */
[data-rv]{opacity:0;transform:translateY(22px);transition:opacity .9s var(--ss-ease),transform .9s var(--ss-ease)}
[data-rv].is-in{opacity:1;transform:none}

@media (prefers-reduced-motion:reduce){
  *{animation:none!important;transition-duration:.001ms!important}
  [data-rv]{opacity:1;transform:none}
}

/* responsive */
@media(max-width:1120px){
  .ss-hero-grid{grid-template-columns:1fr}
  .ss-visual{max-width:470px}
  .ss-head-grid{grid-template-columns:1fr;gap:14px}
  .ss-num{padding-top:0}
  .ss-grid{grid-template-columns:repeat(2,1fr)}
  .ss-grid .ss-feat:nth-child(3n){border-right:1px solid var(--ss-line)}
  .ss-grid .ss-feat:nth-child(2n){border-right:none}
  .ss-steps,.ss-plans,.ss-safety{grid-template-columns:1fr}
  .ss-safety-item{border-right:none}
  .ss-stats{grid-template-columns:repeat(2,1fr)}
  .ss-stat:nth-child(2){border-right:none}
  .ss-stat:nth-child(-n+2){border-bottom:1px solid var(--ss-line)}
}
@media(max-width:780px){
  .ss-links{display:none}
  .ss-grid{grid-template-columns:1fr}
  .ss-grid .ss-feat{border-right:none!important}
  .ss-orbit-note{display:none}
  .ss-micro{gap:8px 16px}
}
`
