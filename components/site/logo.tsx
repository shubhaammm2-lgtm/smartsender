import { cn } from '@/lib/utils'

export const LOGO_PATH = 'M9 23c0-4 3-7 7-7h.5L23 9.5'
export const LOGO_ARROW = 'M17.5 9.5H23V15'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn('size-7', className)}>
      <rect x="0.5" y="0.5" width="31" height="31" rx="8" fill="#0D100D" stroke="rgb(255 255 255 / 0.12)" />
      <path d={LOGO_PATH} stroke="var(--lime)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d={LOGO_ARROW} stroke="var(--lime)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="23" r="2.4" fill="var(--lime)" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-tight text-foreground">SmartSender</span>
    </span>
  )
}
