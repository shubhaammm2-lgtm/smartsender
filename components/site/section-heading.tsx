import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-lime',
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-lime shadow-[0_0_10px_var(--lime)]" />
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  id,
  className,
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  align?: 'left' | 'center'
  id?: string
  className?: string
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && <Eyebrow className={align === 'center' ? 'justify-center' : ''}>{eyebrow}</Eyebrow>}
      <h2 id={id} className="text-display mt-4 text-balance text-4xl text-foreground sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      {intro && (
        <p className="mt-5 text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">{intro}</p>
      )}
    </div>
  )
}
