'use client'

import { AlertTriangle, Check, CircleSlash, FileSpreadsheet, Reply } from 'lucide-react'
import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

const ease = [0.2, 0.7, 0.1, 1] as const
const item = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay: 0.08 * i, ease },
})

function Label({ children }: { children: string }) {
  return <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">{children}</p>
}

export function StageVisual({ stage }: { stage: string }) {
  switch (stage) {
    case 'import':
      return (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Import · partners.csv</Label>
            <FileSpreadsheet className="size-4 text-lime" aria-hidden="true" />
          </div>
          <div className="overflow-hidden rounded-lg border border-white/[0.07]">
            <div className="grid grid-cols-[1.1fr_1fr_auto] gap-3 border-b border-white/[0.07] bg-white/[0.03] px-3 py-2 font-mono text-[10.5px] text-muted-foreground">
              <span>email</span>
              <span>company</span>
              <span>check</span>
            </div>
            {[
              ['ananya@northfield.example', 'Northfield', 'ok'],
              ['dev@corvid.example', 'Corvid', 'ok'],
              ['sara@@halden.example', 'Halden', 'invalid'],
              ['li@marlow.example', 'Marlow', 'ok'],
            ].map(([e, c, s], i) => (
              <motion.div
                key={e}
                {...item(i)}
                className="grid grid-cols-[1.1fr_1fr_auto] items-center gap-3 border-b border-white/[0.05] px-3 py-2 text-[12px] last:border-0"
              >
                <span className="truncate text-foreground">{e}</span>
                <span className="truncate text-muted-foreground">{c}</span>
                {s === 'ok' ? (
                  <Check className="size-3.5 text-lime" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="size-3.5 text-amber-300" aria-hidden="true" />
                )}
              </motion.div>
            ))}
          </div>
          <p className="text-[12px] text-muted-foreground">3 valid · 1 flagged for correction</p>
        </div>
      )
    case 'segment':
      return (
        <div className="space-y-3">
          <Label>Segments</Label>
          {[
            { name: 'Partnerships · Heads of', count: 24, w: '70%' },
            { name: 'Agencies · Founders', count: 16, w: '46%' },
            { name: 'Hiring managers', count: 9, w: '28%' },
          ].map((s, i) => (
            <motion.div key={s.name} {...item(i)} className="rounded-lg border border-white/[0.07] bg-background/40 p-3">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-foreground">{s.name}</span>
                <span className="font-mono text-[11px] text-muted-foreground">{s.count}</span>
              </div>
              <div className="mt-2.5 h-1 rounded-full bg-white/[0.06]">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: s.w }}
                  transition={{ duration: 0.8, delay: 0.15 + i * 0.1, ease }}
                  className="h-full rounded-full bg-lime/80"
                />
              </div>
            </motion.div>
          ))}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {['role', 'company', 'campaign', 'goal'].map((t) => (
              <span key={t} className="rounded-full border border-white/10 px-2.5 py-0.5 font-mono text-[10.5px] text-muted-foreground">
                {t}
              </span>
            ))}
          </div>
        </div>
      )
    case 'sequence':
      return (
        <div className="space-y-2">
          <Label>Sequence · 3 steps</Label>
          {[
            { d: 'Day 0', t: 'Hi {first_name}, quick idea for {company}' },
            { d: '+2 days', t: 'Following up, {first_name}' },
            { d: '+3 days', t: 'Last note for the {job_title} team' },
          ].map((s, i) => (
            <motion.div key={s.d} {...item(i)} className="relative rounded-lg border border-white/[0.07] bg-background/40 p-3 pl-10">
              <span className="absolute left-3 top-3 grid size-5 place-items-center rounded-full bg-lime/15 font-mono text-[10px] text-lime">
                {i + 1}
              </span>
              <p className="font-mono text-[10.5px] text-muted-foreground">{s.d}</p>
              <p className="mt-0.5 text-[12.5px] text-foreground">
                {s.t.split(/(\{[a-z_]+\})/g).map((part, j) =>
                  part.startsWith('{') ? (
                    <span key={j} className="rounded bg-lime/12 px-1 font-mono text-[11px] text-lime">
                      {part}
                    </span>
                  ) : (
                    <span key={j}>{part}</span>
                  ),
                )}
              </p>
            </motion.div>
          ))}
        </div>
      )
    case 'review':
      return (
        <div className="space-y-3">
          <Label>Review draft</Label>
          <motion.div {...item(0)} className="rounded-lg border border-white/[0.07] bg-background/40 p-3.5">
            <p className="text-[12.5px] leading-relaxed text-foreground/90">
              Hi Ananya, as Head of Partnerships at Northfield you are probably weighing a few co-marketing ideas
              this quarter
              <motion.span
                aria-hidden="true"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-lime"
              />
            </p>
          </motion.div>
          <div className="space-y-1.5">
            {[
              { ok: true, t: 'Merge fields resolved' },
              { ok: true, t: 'No unsubscribed recipient' },
              { ok: false, t: 'Subject longer than usual' },
            ].map((f, i) => (
              <motion.p key={f.t} {...item(i + 1)} className="flex items-center gap-2 text-[12px] text-muted-foreground">
                {f.ok ? (
                  <Check className="size-3.5 text-lime" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="size-3.5 text-amber-300" aria-hidden="true" />
                )}
                {f.t}
              </motion.p>
            ))}
          </div>
        </div>
      )
    case 'send':
      return (
        <div className="space-y-4">
          <Label>Sending window</Label>
          <div className="relative h-14 rounded-lg border border-white/[0.07] bg-background/40">
            <div className="absolute inset-y-2 left-[25%] right-[30%] rounded-md bg-lime/[0.08] ring-1 ring-lime/25" />
            {[30, 38, 47, 55, 63].map((left, i) => (
              <motion.span
                key={left}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.3 }}
                className="absolute bottom-3 top-3 w-0.5 origin-bottom rounded bg-lime"
                style={{ left: `${left}%` }}
              />
            ))}
            <span className="absolute bottom-1 left-[25%] font-mono text-[9.5px] text-muted-foreground">09:00</span>
            <span className="absolute bottom-1 right-[30%] translate-x-full pl-1 font-mono text-[9.5px] text-muted-foreground">17:00</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              ['Daily cap', '50'],
              ['Delay', '2–6 min'],
              ['Priority', 'Follow-ups'],
            ].map(([k, v], i) => (
              <motion.div key={k} {...item(i)} className="rounded-lg border border-white/[0.07] bg-background/40 p-2.5">
                <p className="text-[10.5px] text-muted-foreground">{k}</p>
                <p className="mt-0.5 font-mono text-[12px] text-foreground">{v}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )
    default:
      return (
        <div className="space-y-2">
          <Label>Contact · Ananya Rao</Label>
          {[
            { d: 'Day 0', t: 'Initial email', s: 'sent' },
            { d: 'Day 3', t: 'Reply received', s: 'reply' },
            { d: 'Day 5', t: 'Final follow-up', s: 'stopped' },
          ].map((s, i) => (
            <motion.div
              key={s.d}
              {...item(i)}
              className={cn(
                'flex items-center gap-3 rounded-lg border p-3',
                s.s === 'reply' ? 'border-lime/30 bg-lime/[0.06]' : 'border-white/[0.07] bg-background/40',
              )}
            >
              {s.s === 'sent' && <Check className="size-4 text-muted-foreground" aria-hidden="true" />}
              {s.s === 'reply' && <Reply className="size-4 text-lime" aria-hidden="true" />}
              {s.s === 'stopped' && <CircleSlash className="size-4 text-destructive" aria-hidden="true" />}
              <div className="min-w-0 flex-1">
                <p className={cn('text-[12.5px]', s.s === 'stopped' ? 'text-muted-foreground line-through' : 'text-foreground')}>
                  {s.t}
                </p>
                <p className="font-mono text-[10.5px] text-muted-foreground">{s.d}</p>
              </div>
              <span
                className={cn(
                  'font-mono text-[10px] uppercase',
                  s.s === 'reply' ? 'text-lime' : s.s === 'stopped' ? 'text-destructive' : 'text-muted-foreground',
                )}
              >
                {s.s}
              </span>
            </motion.div>
          ))}
        </div>
      )
  }
}
