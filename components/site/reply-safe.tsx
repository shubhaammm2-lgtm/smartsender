'use client'

import { Ban, Check, CircleSlash, MailX, Reply } from 'lucide-react'
import { motion, useInView } from 'motion/react'
import { useRef } from 'react'
import { replySafe } from '@/lib/content'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const ease = [0.2, 0.7, 0.1, 1] as const

export function ReplySafe() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })

  return (
    <section aria-labelledby="reply-title" className="relative overflow-hidden border-t border-white/[0.06] bg-surface/40 py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading id="reply-title" eyebrow={replySafe.eyebrow} title={replySafe.title} intro={replySafe.copy} />

        <div ref={ref} className="relative mt-16">
          {/* Track */}
          <div aria-hidden="true" className="absolute left-[19px] top-0 h-full w-px bg-white/10 md:left-0 md:top-[19px] md:h-px md:w-full" />
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ scaleY: inView ? 0.7 : 0 }}
            transition={{ duration: 2.2, ease }}
            className="absolute left-[19px] top-0 h-full w-px origin-top bg-lime md:hidden"
          />
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ scaleX: inView ? 0.54 : 0 }}
            transition={{ duration: 2.2, ease }}
            className="absolute left-0 top-[19px] hidden h-px w-full origin-left bg-gradient-to-r from-emerald to-lime md:block"
          />

          <ol className="relative grid gap-8 md:grid-cols-4 md:gap-6">
            {replySafe.steps.map((s, i) => {
              const delay = 0.35 + i * 0.5
              const stopped = s.state === 'stopped'
              const reply = s.state === 'reply'
              return (
                <motion.li
                  key={s.day}
                  initial={false}
                  animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.55, y: 8 }}
                  transition={{ duration: 0.5, delay, ease }}
                  className="relative flex gap-5 md:flex-col md:gap-6"
                >
                  <span
                    className={cn(
                      'relative z-10 grid size-10 shrink-0 place-items-center rounded-full border bg-background',
                      reply && 'border-lime/60 text-lime shadow-[0_0_30px_-4px_rgb(183_255_60/0.6)]',
                      stopped && 'border-destructive/50 text-destructive',
                      !reply && !stopped && 'border-white/15 text-foreground',
                    )}
                  >
                    {reply ? <Reply className="size-4" aria-hidden="true" /> : stopped ? <CircleSlash className="size-4" aria-hidden="true" /> : <Check className="size-4" aria-hidden="true" />}
                  </span>
                  <div
                    className={cn(
                      'flex-1 rounded-xl border p-5',
                      reply ? 'border-lime/25 bg-lime/[0.05]' : 'border-white/[0.07] bg-surface',
                    )}
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{s.day}</p>
                    <p className={cn('mt-2 text-lg font-medium', stopped ? 'text-muted-foreground line-through decoration-destructive/60' : 'text-foreground')}>
                      {s.label}
                    </p>
                    <motion.p
                      initial={false}
                      animate={inView ? { opacity: 1 } : { opacity: 0 }}
                      transition={{ delay: stopped ? delay + 0.4 : delay }}
                      className={cn(
                        'mt-3 inline-flex rounded px-2 py-0.5 font-mono text-[10.5px] uppercase',
                        reply && 'bg-lime/15 text-lime',
                        stopped && 'bg-destructive/15 text-destructive',
                        !reply && !stopped && 'bg-white/[0.06] text-muted-foreground',
                      )}
                    >
                      {reply ? 'Detected' : stopped ? 'Stopped' : 'Sent'}
                    </motion.p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:max-w-2xl">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-surface px-4 py-3">
            <Ban className="size-4 text-lime" aria-hidden="true" />
            <p className="text-sm text-foreground">Unsubscribes suppressed</p>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-surface px-4 py-3">
            <MailX className="size-4 text-lime" aria-hidden="true" />
            <p className="text-sm text-foreground">Bounces suppressed</p>
          </div>
        </div>
      </div>
    </section>
  )
}
