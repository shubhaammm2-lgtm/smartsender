import { EyeOff, PauseCircle, SlidersHorizontal } from 'lucide-react'
import { approval } from '@/lib/content'
import { ApprovalDemo } from './approval-demo'
import { SectionHeading } from './section-heading'

const icons = [EyeOff, SlidersHorizontal, PauseCircle]

export function ApprovalSection() {
  return (
    <section id="safety" aria-labelledby="approval-title" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading id="approval-title" eyebrow={approval.eyebrow} title={approval.title} intro={approval.copy} />
            <ul className="mt-10 grid gap-5">
              {approval.points.map((p, i) => {
                const Icon = icons[i]
                return (
                  <li key={p.title} className="flex gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-white/10 bg-surface text-lime">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[15px] font-medium text-foreground">{p.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.copy}</p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
          <ApprovalDemo />
        </div>
      </div>
    </section>
  )
}
