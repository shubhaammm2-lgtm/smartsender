import { ArrowRight } from 'lucide-react'
import { announcement } from '@/lib/content'

export function AnnouncementBar() {
  return (
    <div className="sheen border-b border-white/[0.06] bg-surface">
      <a
        href="#pricing"
        className="relative mx-auto flex min-h-9 max-w-[1320px] items-center justify-center gap-2 px-5 py-2 text-center text-[12.5px] text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">New</span>
        <span>{announcement}</span>
        <ArrowRight aria-hidden="true" className="hidden size-3.5 sm:block" />
      </a>
    </div>
  )
}
