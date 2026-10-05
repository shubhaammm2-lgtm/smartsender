import { ArrowLeft, Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { Logo } from './logo'
import { SiteFooter } from './site-footer'

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="border-b border-white/[0.06]">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-5 sm:px-8">
          <a href="/" aria-label="SmartSender home" className="rounded-md">
            <Logo />
          </a>
          <a href="/" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to site
          </a>
        </div>
      </header>
      <main id="main" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <h1 className="text-display text-4xl text-foreground sm:text-5xl">{title}</h1>
        <div
          role="note"
          className="mt-8 flex gap-3 rounded-xl border border-white/10 bg-surface p-4 text-sm leading-relaxed text-foreground/85"
        >
          <Info className="mt-0.5 size-4 shrink-0 text-lime" aria-hidden="true" />
          <p>
            These terms are provided for product transparency and should be reviewed for your specific circumstances
            before purchase.
          </p>
        </div>
        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-muted-foreground [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-medium [&_h2]:text-foreground [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
          {children}
        </div>
      </main>
      <SiteFooter homeHref="/" />
    </>
  )
}
