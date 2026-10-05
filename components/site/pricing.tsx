import { Check, Info } from 'lucide-react'
import { ctas, pricing } from '@/lib/content'
import { BOOKING_HREF, EVALUATION_HREF, TERMS_URL } from '@/lib/site-config'
import { Button } from './button'
import { SectionHeading } from './section-heading'

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="relative isolate overflow-hidden border-t border-white/[0.06] py-24 sm:py-32">
      <div aria-hidden="true" className="absolute left-1/2 top-1/3 -z-10 h-[600px] w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(183_255_60/0.08),transparent)]" />
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading id="pricing-title" eyebrow={pricing.eyebrow} title={pricing.title} align="center" />

        <div className="mx-auto mt-14 max-w-4xl">
          <div className="relative rounded-3xl bg-gradient-to-b from-lime/40 via-white/10 to-white/[0.04] p-px shadow-[0_40px_120px_-40px_rgb(183_255_60/0.25)]">
            <div className="grid overflow-hidden rounded-[calc(1.5rem-1px)] bg-surface md:grid-cols-[1fr_1.1fr]">
              <div className="flex flex-col border-b border-white/[0.07] p-8 sm:p-10 md:border-b-0 md:border-r">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-lime">{pricing.label}</p>
                <p className="mt-6 flex items-baseline gap-3">
                  <span className="text-display text-6xl text-foreground sm:text-7xl">{pricing.price}</span>
                </p>
                <p className="mt-2 text-sm text-muted-foreground">{pricing.suffix}</p>
                <div className="mt-10 flex flex-col gap-3">
                  <Button href={EVALUATION_HREF} size="lg" arrow>
                    {ctas.evaluate}
                  </Button>
                  <Button href={BOOKING_HREF} variant="secondary" size="lg">
                    {ctas.book}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">No card required · Guided setup included</p>
                </div>
                <div className="mt-auto pt-10">
                  <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                    <Info className="size-3.5" aria-hidden="true" /> Before you buy
                  </p>
                  <ul className="mt-3 space-y-1.5">
                    {pricing.notes.map((n) => (
                      <li key={n} className="text-[13px] leading-relaxed text-muted-foreground">
                        {n === 'Licence terms apply' ? (
                          <a href={TERMS_URL} className="underline decoration-white/25 underline-offset-4 hover:text-foreground">
                            {n}
                          </a>
                        ) : (
                          n
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="p-8 sm:p-10">
                <p className="text-sm font-medium text-foreground">Everything included</p>
                <ul className="mt-6 space-y-3.5">
                  {pricing.includes.map((i) => (
                    <li key={i} className="flex items-start gap-3 text-[15px] text-foreground">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime/15">
                        <Check className="size-3 text-lime" aria-hidden="true" />
                      </span>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
