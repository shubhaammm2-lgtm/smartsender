import { Minus, Square, X } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { LogoMark } from './logo'

/** Windows-style desktop app frame used for every SmartSender interface mockup. */
export function ProductWindow({
  title = 'SmartSender',
  children,
  className,
  label,
}: {
  title?: string
  children: ReactNode
  className?: string
  label?: string
}) {
  return (
    <div
      role={label ? 'img' : undefined}
      aria-label={label}
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/10 bg-surface shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9),0_0_0_1px_rgb(255_255_255/0.02)_inset]',
        className,
      )}
    >
      <div className="flex h-9 items-center justify-between border-b border-white/[0.07] bg-[#0a0c0a] pl-3">
        <div className="flex items-center gap-2">
          <LogoMark className="size-4" />
          <span className="text-[12px] text-muted-foreground">{title}</span>
        </div>
        <div className="flex h-full text-muted-foreground" aria-hidden="true">
          <span className="grid w-11 place-items-center">
            <Minus className="size-3.5" />
          </span>
          <span className="grid w-11 place-items-center">
            <Square className="size-3" />
          </span>
          <span className="grid w-11 place-items-center">
            <X className="size-3.5" />
          </span>
        </div>
      </div>
      <div aria-hidden={label ? 'true' : undefined}>{children}</div>
    </div>
  )
}
