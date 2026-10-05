import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { isExternal } from '@/lib/site-config'
import { cn } from '@/lib/utils'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime'

const variants: Record<Variant, string> = {
  primary:
    'bg-lime text-primary-foreground shadow-[0_0_0_1px_rgb(183_255_60/0.4),0_8px_30px_-8px_rgb(183_255_60/0.45)] hover:-translate-y-px hover:bg-[#c6ff63] hover:shadow-[0_0_0_1px_rgb(183_255_60/0.6),0_12px_40px_-8px_rgb(183_255_60/0.6)]',
  secondary:
    'border border-white/12 bg-white/[0.03] text-foreground backdrop-blur-sm hover:-translate-y-px hover:border-white/25 hover:bg-white/[0.07]',
  ghost: 'text-muted-foreground hover:text-foreground',
}

const sizes: Record<Size, string> = {
  sm: 'h-9 px-4 text-[13px]',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-[15px]',
}

export function Button({
  href,
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  className,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  size?: Size
  arrow?: boolean
  className?: string
}) {
  const external = isExternal(href)
  return (
    <a
      href={href}
      className={cn(base, variants[variant], sizes[size], className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
        />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
