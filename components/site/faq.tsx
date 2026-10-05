'use client'

import { Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useId, useState } from 'react'
import { faqs } from '@/lib/content'
import { CONTACT_HREF, CONTACT_EMAIL } from '@/lib/site-config'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  const baseId = useId()

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <SectionHeading id="faq-title" eyebrow="FAQ" title="Straight answers." />
          <p className="mt-5 text-sm text-muted-foreground">
            Something else?{' '}
            <a href={CONTACT_HREF} className="text-foreground underline decoration-lime/50 underline-offset-4 hover:decoration-lime">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
        <ul className="border-t border-white/[0.08]">
          {faqs.map((f, i) => {
            const isOpen = open === i
            const btnId = `${baseId}-q-${i}`
            const panelId = `${baseId}-a-${i}`
            return (
              <li key={f.q} className="border-b border-white/[0.08]">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium text-foreground transition-colors hover:text-lime sm:text-lg"
                  >
                    {f.q}
                    <Plus
                      aria-hidden="true"
                      className={cn(
                        'size-4 shrink-0 text-muted-foreground transition-transform duration-300',
                        isOpen && 'rotate-45 text-lime',
                      )}
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.2, 0.7, 0.1, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 text-pretty leading-relaxed text-muted-foreground">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
