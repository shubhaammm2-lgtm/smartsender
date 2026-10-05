'use client'

import { AnimatePresence, motion, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { loop } from '@/lib/content'
import { cn } from '@/lib/utils'
import { ProductWindow } from './product-window'
import { SectionHeading } from './section-heading'
import { StageVisual } from './stage-visual'

function StageBlock({
  index,
  stage,
  active,
  onActive,
}: {
  index: number
  stage: (typeof loop.stages)[number]
  active: boolean
  onActive: (i: number) => void
}) {
  const ref = useRef<HTMLLIElement>(null)
  const inView = useInView(ref, { margin: '-48% 0px -48% 0px' })
  const seen = useInView(ref, { once: true, margin: '-15% 0px' })

  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  return (
    <li ref={ref} className="lg:flex lg:min-h-[62vh] lg:items-center">
      <div
        className={cn(
          'w-full rounded-2xl border p-6 transition-colors duration-500 sm:p-8 lg:border-transparent lg:bg-transparent lg:p-0',
          'border-white/[0.07] bg-surface',
        )}
      >
        <div className="flex items-center gap-4">
          <span
            className={cn(
              'grid size-10 shrink-0 place-items-center rounded-full border font-mono text-sm transition-all duration-500',
              active
                ? 'border-lime/50 bg-lime/10 text-lime shadow-[0_0_24px_-4px_rgb(183_255_60/0.5)]'
                : 'border-white/10 text-muted-foreground',
            )}
          >
            0{index + 1}
          </span>
          <h3
            className={cn(
              'text-display text-3xl transition-colors duration-500 sm:text-4xl',
              active ? 'text-foreground' : 'text-foreground lg:text-foreground/45',
            )}
          >
            {stage.label}
          </h3>
        </div>
        <p
          className={cn(
            'mt-4 max-w-md text-pretty text-base leading-relaxed transition-colors duration-500 sm:text-lg lg:pl-14',
            'text-muted-foreground',
          )}
        >
          {stage.copy}
        </p>
        <div aria-hidden="true" className="mt-6 min-h-[230px] rounded-xl border border-white/[0.07] bg-surface-2 p-4 lg:hidden">
          {seen && <StageVisual stage={stage.key} />}
        </div>
      </div>
    </li>
  )
}

export function HowItWorks() {
  const [active, setActive] = useState(0)
  const stage = loop.stages[active]

  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading id="how-title" eyebrow={loop.eyebrow} title={loop.title} intro={loop.intro} />

        <div className="mt-14 grid gap-10 lg:mt-6 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          <ol className="flex flex-col gap-4 lg:gap-0 lg:py-[12vh]">
            {loop.stages.map((s, i) => (
              <StageBlock key={s.key} index={i} stage={s} active={active === i} onActive={setActive} />
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-210px)]">
              <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(183_255_60/0.08),transparent)]" />
              <ProductWindow title={`SmartSender — ${stage.label}`} label={`Illustration of the ${stage.label} stage`}>
                <div className="flex h-[380px]">
                  <div className="flex w-14 shrink-0 flex-col items-center gap-2 border-r border-white/[0.06] bg-[#0b0d0b] py-4">
                    {loop.stages.map((s, i) => (
                      <span
                        key={s.key}
                        className={cn(
                          'grid size-8 place-items-center rounded-md font-mono text-[11px] transition-colors duration-300',
                          i === active ? 'bg-lime/15 text-lime' : i < active ? 'text-foreground/60' : 'text-muted-foreground/50',
                        )}
                      >
                        0{i + 1}
                      </span>
                    ))}
                  </div>
                  <div className="relative flex-1 overflow-hidden p-6">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={stage.key}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                      >
                        <StageVisual stage={stage.key} />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </ProductWindow>
              <div className="mt-5 flex gap-1.5" aria-hidden="true">
                {loop.stages.map((s, i) => (
                  <span
                    key={s.key}
                    className={cn('h-1 flex-1 rounded-full transition-colors duration-500', i <= active ? 'bg-lime' : 'bg-white/10')}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
