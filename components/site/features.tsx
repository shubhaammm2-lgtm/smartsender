import {
  BarChart3,
  CalendarClock,
  ListOrdered,
  Moon,
  PauseOctagon,
  Sparkles,
  Tags,
  Users,
  UserRound,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import type { ReactNode } from 'react'
import { features } from '@/lib/content'
import { cn } from '@/lib/utils'
import { GlowCard } from './glow-card'
import { SectionHeading } from './section-heading'

type Key = (typeof features.items)[number]['key']

const meta: Record<Key, { icon: LucideIcon; span: string; visual?: () => ReactNode }> = {
  campaign: { icon: Workflow, span: 'lg:col-span-4', visual: CampaignVisual },
  priority: { icon: ListOrdered, span: 'lg:col-span-2', visual: PriorityVisual },
  classify: { icon: Tags, span: 'lg:col-span-3', visual: ClassifyVisual },
  controls: { icon: CalendarClock, span: 'lg:col-span-3', visual: ControlsVisual },
  drafting: { icon: Sparkles, span: 'lg:col-span-2' },
  accounts: { icon: Users, span: 'lg:col-span-2', visual: AccountsVisual },
  pause: { icon: PauseOctagon, span: 'lg:col-span-2', visual: PauseVisual },
  contacts: { icon: UserRound, span: 'lg:col-span-2', visual: ContactsVisual },
  analytics: { icon: BarChart3, span: 'lg:col-span-2', visual: AnalyticsVisual },
  dark: { icon: Moon, span: 'lg:col-span-2' },
}

export function Features() {
  return (
    <section id="product" aria-labelledby="features-title" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading id="features-title" eyebrow={features.eyebrow} title={features.title} intro={features.intro} />
        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {features.items.map((f) => {
            const { icon: Icon, span, visual: Visual } = meta[f.key]
            const ai = 'ai' in f && f.ai
            return (
              <li key={f.key} className={cn('min-w-0', span, f.key === 'campaign' && 'sm:col-span-2')}>
                <GlowCard className="flex h-full flex-col">
                  <div className="flex h-full flex-col p-6">
                    <div className="flex items-center justify-between">
                      <span className="grid size-9 place-items-center rounded-lg border border-white/10 bg-background/50 text-lime">
                        <Icon className="size-4" aria-hidden="true" />
                      </span>
                      {ai && (
                        <span className="rounded-full border border-emerald/30 bg-emerald/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald">
                          AI-assisted
                        </span>
                      )}
                    </div>
                    <h3 className="mt-5 text-lg font-medium tracking-tight text-foreground">{f.title}</h3>
                    <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">{f.copy}</p>
                    {Visual && (
                      <div aria-hidden="true" className="mt-6 flex-1">
                        <Visual />
                      </div>
                    )}
                  </div>
                </GlowCard>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

const chip = 'rounded-md border border-white/[0.08] bg-background/50 px-2 py-1 font-mono text-[10.5px]'

function CampaignVisual() {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      {['Day 0', '+2d', '+3d'].map((d, i) => (
        <div key={d} className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
          <div className="min-w-0 flex-1 rounded-lg border border-white/[0.08] bg-background/50 p-3">
            <p className="font-mono text-[10px] text-muted-foreground">{d}</p>
            <p className="mt-1 truncate text-[12px] text-foreground">
              Hi <span className="text-lime">{'{first_name}'}</span>
              {i === 0 ? ' at ' : ' — '}
              <span className="text-lime">{i === 2 ? '{job_title}' : '{company}'}</span>
            </p>
          </div>
          {i < 2 && <span className="ml-4 h-3 w-px shrink-0 bg-lime/50 sm:ml-0 sm:h-px sm:w-4" />}
        </div>
      ))}
    </div>
  )
}

function PriorityVisual() {
  return (
    <ol className="space-y-1.5 text-[12px]">
      {[
        ['1', 'Due follow-ups', 'text-lime'],
        ['2', 'New outreach', 'text-muted-foreground'],
      ].map(([n, l, c]) => (
        <li key={n} className="flex items-center gap-2 rounded-md border border-white/[0.06] px-2.5 py-1.5">
          <span className={cn('font-mono text-[10.5px]', c)}>{n}</span>
          <span className="text-foreground">{l}</span>
        </li>
      ))}
    </ol>
  )
}

function ClassifyVisual() {
  const labels = ['interested', 'question', 'not now', 'wrong person', 'out of office', 'unsubscribe', 'bounce']
  return (
    <div className="flex flex-wrap gap-1.5">
      {labels.map((l, i) => (
        <span key={l} className={cn(chip, i === 0 ? 'border-lime/30 text-lime' : 'text-muted-foreground')}>
          {l}
        </span>
      ))}
    </div>
  )
}

function ControlsVisual() {
  return (
    <div className="space-y-3">
      {[
        ['Daily cap', '62%'],
        ['Sending hours', '45%'],
        ['Random delay', '30%'],
      ].map(([l, w]) => (
        <div key={l} className="flex items-center gap-3">
          <span className="w-24 shrink-0 text-[11.5px] text-muted-foreground">{l}</span>
          <span className="relative h-1 flex-1 rounded-full bg-white/[0.08]">
            <span className="absolute inset-y-0 left-0 rounded-full bg-lime/70" style={{ width: w }} />
            <span className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-lime bg-background" style={{ left: w }} />
          </span>
        </div>
      ))}
    </div>
  )
}

function AccountsVisual() {
  return (
    <div className="flex -space-x-2">
      {['A', 'B', 'C'].map((l) => (
        <span key={l} className="grid size-8 place-items-center rounded-full border-2 border-surface bg-surface-2 font-mono text-[11px] text-foreground">
          {l}
        </span>
      ))}
      <span className="grid size-8 place-items-center rounded-full border-2 border-dashed border-white/15 font-mono text-[12px] text-muted-foreground">
        +
      </span>
    </div>
  )
}

function PauseVisual() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/50 py-1 pl-1 pr-3 text-[12px] text-foreground">
      <span className="relative h-5 w-9 rounded-full bg-lime/80">
        <span className="absolute right-0.5 top-0.5 size-4 rounded-full bg-background" />
      </span>
      Pause All
    </span>
  )
}

function ContactsVisual() {
  return (
    <div className="flex flex-wrap gap-1.5">
      {['active', 'replied', 'suppressed', 'bounced', 'unsubscribed', 'completed'].map((s) => (
        <span key={s} className={cn(chip, 'text-muted-foreground')}>
          {s}
        </span>
      ))}
    </div>
  )
}

function AnalyticsVisual() {
  return (
    <div className="flex h-14 items-end gap-1.5">
      {[40, 65, 50, 80, 55, 70, 45].map((h, i) => (
        <span key={i} className={cn('flex-1 rounded-sm', i === 3 ? 'bg-lime/80' : 'bg-white/[0.1]')} style={{ height: `${h}%` }} />
      ))}
    </div>
  )
}
