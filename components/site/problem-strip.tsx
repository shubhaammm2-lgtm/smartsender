'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { problems } from '@/lib/content'
import { cn } from '@/lib/utils'
import { LogoMark } from './logo'

export function ProblemStrip() {
  const ref = useRef<HTMLElement>(null)
  // Keep this section compact. The first release used a 300vh horizontal
  // scroller, which delayed the product story and pricing too much.
  const pinned = false
  const trackRef = useRef<HTMLOListElement>(null)
  const [distance, setDistance] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -distance])

  useEffect(() => {
    if (!pinned) return
    const measure = () => {
      const el = trackRef.current
      if (!el) return
      const last = el.lastElementChild as HTMLElement | null
      const padLeft = parseFloat(getComputedStyle(el).paddingLeft)
      setDistance(last ? last.offsetLeft - padLeft : 0)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [pinned])
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1])

  return (
    <section
      ref={ref}
      aria-label="Why follow-ups slip"
      className={cn('relative border-y border-white/[0.06] bg-surface/40', pinned && 'h-[190vh]')}
    >
      <div className={cn(pinned && 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden')}>
        <div className="mx-auto w-full max-w-[1320px] px-5 pt-20 sm:px-8 lg:pt-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Why follow-ups slip
          </p>
        </div>

        <motion.ol
          ref={trackRef}
          style={pinned ? { x } : undefined}
          className={cn(
            'mt-8',
            pinned
              ? 'flex w-max gap-[6vw] pl-[max(2rem,calc((100vw_-_1320px)/2_+_2rem))] pr-[8vw]'
              : 'mx-auto grid max-w-[1320px] gap-4 px-5 pb-20 sm:px-8 md:grid-cols-2',
          )}
        >
          {problems.items.map((p) => (
            <li
              key={p.n}
              className={cn(
                'relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.07] bg-surface p-7 sm:p-10',
                pinned ? 'h-[52vh] w-[60vw] max-w-[860px]' : 'min-h-56',
              )}
            >
              <span className="font-mono text-sm text-muted-foreground">{p.n}</span>
              <p className="text-display max-w-[18ch] text-balance text-3xl text-foreground sm:text-4xl lg:text-6xl">
                {p.title}
              </p>
              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 size-48 rounded-full bg-[radial-gradient(closest-side,rgb(255_107_94/0.08),transparent)]"
              />
            </li>
          ))}
          <li
            className={cn(
              'relative flex flex-col justify-between overflow-hidden rounded-2xl border border-lime/25 bg-[linear-gradient(140deg,rgb(183_255_60/0.12),rgb(13_16_13)_55%)] p-7 sm:p-10',
              pinned ? 'h-[52vh] w-[60vw] max-w-[860px]' : 'min-h-56',
            )}
          >
            <LogoMark className="size-9" />
            <p className="text-display max-w-[20ch] text-balance text-3xl text-foreground sm:text-4xl lg:text-6xl">
              {problems.resolution}
            </p>
          </li>
        </motion.ol>

        {pinned && (
          <div className="mx-auto mt-10 w-full max-w-[1320px] px-8">
            <div className="h-px w-full bg-white/10">
              <motion.div className="h-px origin-left bg-lime" style={{ scaleX: bar }} />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
