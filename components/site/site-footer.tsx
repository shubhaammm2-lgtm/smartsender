import { footer, nav } from '@/lib/content'
import { CONTACT_EMAIL, CONTACT_HREF, LINKEDIN_URL, PRIVACY_URL, TERMS_URL } from '@/lib/site-config'
import { Logo } from './logo'

export function SiteFooter({ homeHref = '' }: { homeHref?: string }) {
  const company = [
    { label: 'Privacy Policy', href: PRIVACY_URL },
    { label: 'Terms', href: TERMS_URL },
    { label: 'Contact', href: CONTACT_HREF },
    ...(LINKEDIN_URL ? [{ label: 'LinkedIn', href: LINKEDIN_URL }] : []),
  ]
  return (
    <footer className="border-t border-white/[0.06] bg-surface/40">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href={`${homeHref}#top`} aria-label="SmartSender home" className="inline-block rounded-md">
            <Logo />
          </a>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">{footer.tagline}</p>
          <a href={CONTACT_HREF} className="mt-4 inline-block font-mono text-[12.5px] text-foreground hover:text-lime">
            {CONTACT_EMAIL}
          </a>
        </div>
        <nav aria-label="Footer — product">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Product</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={`${homeHref}${n.href}`} className="text-sm text-foreground/85 hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer — company">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">Company</p>
          <ul className="mt-4 space-y-2.5">
            {company.map((n) => (
              <li key={n.label}>
                <a
                  href={n.href}
                  className="text-sm text-foreground/85 hover:text-foreground"
                  {...(n.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-6 text-[12px] text-muted-foreground sm:flex-row sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} SmartSender. All rights reserved.</p>
          <p>Windows is a trademark of Microsoft. Gmail is a trademark of Google LLC. SmartSender is not affiliated with either.</p>
        </div>
      </div>
    </footer>
  )
}
