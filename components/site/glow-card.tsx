'use client'

import type { PointerEvent, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** Card with a soft lime glow that follows the pointer (fine pointers only, purely decorative). */
export function GlowCard({ children, className }: { children: ReactNode; className?: string }) {
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`)
  }
  return (
    <div
      onPointerMove={onMove}
      className={cn(
        'group/glow relative overflow-hidden rounded-2xl border border-white/[0.07] bg-surface transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/[0.14] motion-reduce:hover:translate-y-0',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/glow:opacity-100"
        style={{
          background:
            'radial-gradient(360px circle at var(--gx, 50%) var(--gy, 0%), rgb(183 255 60 / 0.09), transparent 60%)',
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  )
}
