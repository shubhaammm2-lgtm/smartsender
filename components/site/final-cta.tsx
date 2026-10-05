'use client'

import { motion } from 'motion/react'
import { ctas, finalCta } from '@/lib/content'
import { BOOKING_HREF, CONTACT_HREF, EVALUATION_HREF } from '@/lib/site-config'
import { Button } from './button'
import { LOGO_ARROW, LOGO_PATH } from './logo'

const ease = [0.65, 0, 0.35, 1] as const

export function FinalCta() {
  return (
    <section aria-labelledby="final-title" className="relative isolate overflow-hidden border-t border-white/[0.06] py-28 sm:py-40">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent_75%)]" />
        <div className="absolute left-1/2 top-[30%] h-[520px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(183_255_60/0.12),transparent)]" />
        <svg className="absolute inset-x-0 top-[18%] mx-auto h-40 w-full max-w-[1320px]" viewBox="0 0 1200 160" preserveAspectRatio="none" fill="none">
          <motion.path
            d="M0 140 C 200 140, 300 40, 480 60 S 560 90, 600 80"
            stroke="rgb(183 255 60 / 0.4)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease }}
          />
          <motion.path
            d="M1200 20 C 1000 20, 900 120, 720 100 S 640 70, 600 80"
            stroke="rgb(60 207 142 / 0.35)"
            strokeWidth="1"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease }}
          />
        </svg>
      </div>

      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-8">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className="size-16 sm:size-20">
          <motion.rect
            x="0.5"
            y="0.5"
            width="31"
            height="31"
            rx="8"
            fill="#0D100D"
            stroke="rgb(255 255 255 / 0.14)"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 1.4 }}
            style={{ transformOrigin: 'center' }}
          />
          <motion.path
            d={LOGO_PATH}
            stroke="var(--lime)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 1.6, ease }}
          />
          <motion.path
            d={LOGO_ARROW}
            stroke="var(--lime)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 2.3, ease }}
          />
          <motion.circle
            cx="9"
            cy="23"
            r="2.4"
            fill="var(--lime)"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.5 }}
            style={{ transformOrigin: '9px 23px' }}
          />
        </svg>

        <h2 id="final-title" className="text-display mt-10 text-balance text-5xl text-foreground sm:text-6xl lg:text-7xl">
          {finalCta.title}
        </h2>
        <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{finalCta.copy}</p>
        <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
          <Button href={BOOKING_HREF} size="lg" arrow>
            {ctas.book}
          </Button>
          <Button href={EVALUATION_HREF} variant="secondary" size="lg">
            {ctas.evaluate}
          </Button>
        </div>
        <p className="mt-8 font-mono text-[12px] text-muted-foreground">{finalCta.trust}</p>
        <div className="mt-10 max-w-2xl rounded-2xl border border-white/10 bg-surface/80 px-6 py-5">
          <p className="font-medium text-foreground">{finalCta.founderTitle}</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{finalCta.founderCopy}</p>
          <a
            href={CONTACT_HREF}
            className="mt-4 inline-flex rounded-md text-sm font-medium text-lime underline decoration-lime/35 underline-offset-4 hover:decoration-lime"
          >
            Contact Shubham
          </a>
        </div>
      </div>
    </section>
  )
}
