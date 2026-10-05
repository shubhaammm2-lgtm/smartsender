import { Briefcase, Building2, Rocket, UserSearch, TrendingUp } from 'lucide-react'
import { audiences } from '@/lib/content'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

const icons = { founders: Rocket, consultants: Briefcase, agencies: Building2, recruiters: UserSearch, sales: TrendingUp }

export function BuiltFor() {
  return (
    <section aria-labelledby="audience-title" className="relative border-t border-white/[0.06] bg-surface/40 py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading id="audience-title" eyebrow={audiences.eyebrow} title={audiences.title} />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-5">
          {audiences.items.map((a, i) => {
            const Icon = icons[a.key]
            return (
              <li
                key={a.key}
                className={cn(
                  'group flex flex-col bg-background p-6 transition-colors duration-300 hover:bg-surface sm:p-7',
                  i === audiences.items.length - 1 && 'sm:col-span-2 lg:col-span-1',
                )}
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-5 text-muted-foreground transition-colors group-hover:text-lime" aria-hidden="true" />
                  <span className="font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mt-10 text-lg font-medium tracking-tight text-foreground">{a.title}</h3>
                <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{a.copy}</p>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
