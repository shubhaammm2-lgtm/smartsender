'use client'

import {
  Activity,
  BarChart3,
  Check,
  CheckCircle2,
  Clock3,
  Inbox,
  LayoutDashboard,
  ListChecks,
  MailPlus,
  MousePointer2,
  Pause,
  Play,
  Reply,
  Send,
  Settings,
  Megaphone,
  OctagonX,
} from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { ProductWindow } from './product-window'

const STEPS = [
  'Contact entered queue',
  'Personalised draft ready',
  'Approved by you',
  'Scheduled within daily limit',
  'Reply received',
  'Remaining follow-ups stopped',
  'Reply detected — sequence stopped',
] as const

const STEP_MS = 1700

const sidebar = [
  { label: 'Today', icon: LayoutDashboard },
  { label: 'Approval Queue', icon: ListChecks },
  { label: 'Replies', icon: Inbox },
  { label: 'Campaigns', icon: Megaphone },
  { label: 'Activity', icon: Activity },
  { label: 'Analytics', icon: BarChart3 },
  { label: 'Settings', icon: Settings },
]

function activeNav(step: number) {
  if (step === 0) return 'Today'
  if (step <= 2) return 'Approval Queue'
  if (step === 3) return 'Activity'
  return 'Replies'
}

export function HeroMockup() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(true)

  useEffect(() => {
    if (reduce) {
      setPlaying(false)
      setStep(STEPS.length - 1)
    }
  }, [reduce])

  const [tabVisible, setTabVisible] = useState(true)
  useEffect(() => {
    const sync = () => setTabVisible(!document.hidden)
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  useEffect(() => {
    if (!playing || !tabVisible) return
    const id = window.setTimeout(
      () => setStep((s) => (s + 1) % STEPS.length),
      step === STEPS.length - 1 ? STEP_MS * 1.6 : STEP_MS,
    )
    return () => window.clearTimeout(id)
  }, [playing, step, tabVisible])

  const awaiting = step === 1 ? 5 : 4
  const replies = step >= 4 ? 4 : 3
  const due = step >= 5 ? 11 : 12
  const nav = activeNav(step)

  return (
    <div>
      <ProductWindow label="Illustrative SmartSender interface showing a contact moving from queue, to draft, to human approval, to scheduled, then a reply arriving and follow-ups stopping.">
        <div className="flex h-[440px] sm:h-[460px]">
          <aside className="hidden w-44 shrink-0 flex-col gap-0.5 border-r border-white/[0.06] bg-[#0b0d0b] p-2.5 md:flex">
            {sidebar.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className={cn(
                  'relative flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[12.5px] transition-colors duration-500',
                  nav === label ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {nav === label && (
                  <motion.span
                    layoutId="hero-nav"
                    className="absolute inset-0 rounded-md bg-white/[0.06] ring-1 ring-white/[0.06]"
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
                <Icon className="relative size-3.5" />
                <span className="relative">{label}</span>
                {label === 'Approval Queue' && (
                  <span className="relative ml-auto font-mono text-[10px] text-lime">{awaiting}</span>
                )}
              </div>
            ))}
            <div className="mt-auto rounded-md border border-white/[0.06] p-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Today&apos;s cap</p>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                <motion.div
                  className="h-full bg-lime"
                  animate={{ width: step >= 3 ? '38%' : '34%' }}
                  transition={{ duration: 0.6 }}
                />
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-muted-foreground">{step >= 3 ? 19 : 17} / 50 sent</p>
            </div>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3">
              <div className="min-w-0">
                <p className="text-[13px] font-medium text-foreground">Today</p>
                <p className="truncate text-[11.5px] text-muted-foreground">Partnerships · 3-step sequence</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald/30 bg-emerald/10 px-2.5 py-1 font-mono text-[10.5px] text-emerald">
                  <span className="size-1.5 rounded-full bg-emerald" />
                  Running
                </span>
                <span className="hidden items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-foreground sm:inline-flex">
                  <Pause className="size-3" />
                  Pause All
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 px-4 pt-3">
              <Stat label="Due follow-ups" value={due} />
              <Stat label="Replies" value={replies} highlight={step >= 4} />
              <Stat label="Awaiting approval" value={awaiting} highlight={step === 1} />
            </div>

            <div className="grid min-h-0 flex-1 gap-3 p-4 md:grid-cols-[0.9fr_1.1fr]">
              <Journey step={step} />
              <div className="relative min-h-0 overflow-hidden rounded-lg border border-white/[0.07] bg-surface-2">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={detailKey(step)}
                    initial={{ opacity: 0, y: 10, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: [0.2, 0.7, 0.1, 1] }}
                    className="h-full p-3.5"
                  >
                    <Detail step={step} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div
              className={cn(
                'flex items-center gap-2 border-t px-4 py-2.5 font-mono text-[11px] transition-colors duration-500',
                step === STEPS.length - 1
                  ? 'border-lime/25 bg-lime/[0.07] text-lime'
                  : 'border-white/[0.06] text-muted-foreground',
              )}
            >
              <span
                className={cn(
                  'size-1.5 rounded-full',
                  step === STEPS.length - 1 ? 'bg-lime' : 'bg-muted-foreground/60',
                )}
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={step}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="truncate"
                >
                  {STEPS[step]}
                </motion.span>
              </AnimatePresence>
              <span className="ml-auto hidden shrink-0 sm:inline">local · this PC</span>
            </div>
          </div>
        </div>
      </ProductWindow>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" role="group" aria-label="Workflow steps">
          {STEPS.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                setStep(i)
                setPlaying(false)
              }}
              aria-label={`Show step ${i + 1}: ${label}`}
              aria-pressed={step === i}
              className="group grid h-6 place-items-center px-0.5"
            >
              <span
                className={cn(
                  'block h-1 rounded-full transition-all duration-300',
                  step === i ? 'w-6 bg-lime' : 'w-2.5 bg-white/20 group-hover:bg-white/40',
                )}
              />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11.5px] text-muted-foreground">Illustrative interface</span>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause workflow animation' : 'Play workflow animation'}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-white/10 px-3 text-[12px] text-foreground transition-colors hover:border-white/25"
          >
            {playing ? <Pause className="size-3" aria-hidden="true" /> : <Play className="size-3" aria-hidden="true" />}
            {playing ? 'Pause' : 'Play'}
          </button>
        </div>
      </div>
    </div>
  )
}

function detailKey(step: number) {
  if (step <= 0) return 'queue'
  if (step <= 2) return 'draft'
  if (step === 3) return 'scheduled'
  return 'reply'
}

function Stat({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) {
  return (
    <div
      className={cn(
        'rounded-lg border px-3 py-2 transition-colors duration-500',
        highlight ? 'border-lime/30 bg-lime/[0.06]' : 'border-white/[0.07] bg-surface-2',
      )}
    >
      <p className="text-[10.5px] leading-tight text-muted-foreground">{label}</p>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.p
          key={value}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -8, opacity: 0 }}
          className="font-mono text-lg font-medium text-foreground"
        >
          {value}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

function Journey({ step }: { step: number }) {
  const items = [
    { label: 'Step 1 · Initial email', state: step >= 3 ? 'scheduled' : step >= 2 ? 'approved' : step >= 1 ? 'draft' : 'queued' },
    { label: 'Step 2 · Follow-up', state: step >= 5 ? 'stopped' : 'waiting' },
    { label: 'Step 3 · Final follow-up', state: step >= 5 ? 'stopped' : 'waiting' },
  ]
  return (
    <div className="hidden min-h-0 flex-col rounded-lg border border-white/[0.07] bg-surface-2 p-3 md:flex">
      <motion.div
        initial={false}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-2.5 rounded-md border border-white/[0.07] bg-background/60 p-2.5"
      >
        <span className="grid size-7 place-items-center rounded-full bg-emerald/15 font-mono text-[11px] text-emerald">AR</span>
        <div className="min-w-0">
          <p className="truncate text-[12px] text-foreground">Ananya Rao</p>
          <p className="truncate text-[10.5px] text-muted-foreground">Head of Partnerships</p>
        </div>
        <span
          className={cn(
            'ml-auto rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase transition-colors',
            step >= 4 ? 'bg-lime/15 text-lime' : 'bg-white/[0.06] text-muted-foreground',
          )}
        >
          {step >= 4 ? 'Replied' : 'Active'}
        </span>
      </motion.div>

      <ol className="relative mt-3 flex flex-col gap-2.5 pl-4">
        <span aria-hidden="true" className="absolute bottom-2 left-[5px] top-2 w-px bg-white/10" />
        {items.map((it) => (
          <li key={it.label} className="relative">
            <span
              aria-hidden="true"
              className={cn(
                'absolute -left-4 top-1.5 size-[11px] rounded-full border-2 border-surface-2 transition-colors duration-500',
                it.state === 'stopped'
                  ? 'bg-destructive/70'
                  : it.state === 'waiting'
                    ? 'bg-white/20'
                    : 'bg-lime',
              )}
            />
            <p className={cn('text-[11.5px]', it.state === 'stopped' ? 'text-muted-foreground line-through' : 'text-foreground')}>
              {it.label}
            </p>
            <p
              className={cn(
                'font-mono text-[10px] uppercase tracking-wide transition-colors',
                it.state === 'stopped' ? 'text-destructive' : it.state === 'waiting' ? 'text-muted-foreground' : 'text-lime',
              )}
            >
              {it.state}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Merge({ children }: { children: string }) {
  return <span className="rounded bg-lime/12 px-1 text-lime">{children}</span>
}

function Detail({ step }: { step: number }) {
  if (step === 0) {
    return (
      <div className="flex h-full flex-col">
        <PanelLabel icon={MailPlus}>Queue</PanelLabel>
        <div className="mt-3 space-y-2">
          {['Ananya Rao', 'Dev Malhotra', 'Sara Iqbal'].map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 }}
              className={cn(
                'flex items-center justify-between rounded-md border px-2.5 py-2 text-[12px]',
                i === 0 ? 'border-lime/30 bg-lime/[0.05] text-foreground' : 'border-white/[0.06] text-muted-foreground',
              )}
            >
              {name}
              <span className="font-mono text-[10px]">{i === 0 ? 'new' : 'queued'}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-auto text-[11px] text-muted-foreground">Imported from partners.csv</p>
      </div>
    )
  }
  if (step <= 2) {
    const approved = step === 2
    return (
      <div className="relative flex h-full flex-col">
        <PanelLabel icon={ListChecks}>Draft · awaiting approval</PanelLabel>
        <p className="mt-3 text-[11px] text-muted-foreground">Subject</p>
        <p className="text-[12.5px] text-foreground">
          Partnership idea for <Merge>Northfield Studio</Merge>
        </p>
        <p className="mt-2.5 text-[12px] leading-relaxed text-foreground/85">
          Hi <Merge>Ananya</Merge>, as <Merge>Head of Partnerships</Merge> you are probably weighing a few
          co-marketing ideas this quarter. Would a short call next week be useful?
        </p>
        <div className="mt-auto flex items-center gap-2 pt-3">
          <motion.span
            animate={approved ? { scale: [1, 0.94, 1] } : { scale: 1 }}
            transition={{ duration: 0.35, delay: 0.45 }}
            className={cn(
              'inline-flex h-7 items-center gap-1.5 rounded-md px-3 text-[11.5px] font-medium transition-colors duration-300',
              approved ? 'bg-lime text-primary-foreground' : 'bg-lime/90 text-primary-foreground',
            )}
          >
            {approved ? <Check className="size-3" /> : null}
            {approved ? 'Approved' : 'Approve'}
            <kbd className="ml-1 font-mono text-[9.5px] opacity-70">A</kbd>
          </motion.span>
          <span className="inline-flex h-7 items-center rounded-md border border-white/10 px-2.5 text-[11.5px] text-foreground">
            Edit
          </span>
          <span className="inline-flex h-7 items-center rounded-md border border-white/10 px-2.5 text-[11.5px] text-muted-foreground">
            Skip
          </span>
        </div>
        {approved && (
          <motion.span
            initial={{ x: 140, y: 40, opacity: 0 }}
            animate={{ x: 52, y: -6, opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="pointer-events-none absolute bottom-1 left-0 text-foreground"
          >
            <MousePointer2 className="size-4 fill-foreground" />
          </motion.span>
        )}
      </div>
    )
  }
  if (step === 3) {
    return (
      <div className="flex h-full flex-col">
        <PanelLabel icon={Clock3}>Scheduled</PanelLabel>
        <div className="mt-3 rounded-md border border-white/[0.07] bg-background/50 p-3">
          <div className="flex items-center justify-between text-[12px]">
            <span className="text-foreground">To Ananya Rao</span>
            <span className="font-mono text-[10.5px] text-lime">10:42</span>
          </div>
          <p className="mt-1 text-[11px] text-muted-foreground">Inside sending hours · randomised delay applied</p>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/[0.06]">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.4, ease: 'easeInOut' }}
              className="h-full bg-lime"
            />
          </div>
        </div>
        <p className="mt-auto inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Send className="size-3" /> Sent from your Gmail account
        </p>
      </div>
    )
  }
  return (
    <div className="flex h-full flex-col">
      <PanelLabel icon={Reply}>Replies</PanelLabel>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-3 rounded-md border border-lime/25 bg-lime/[0.05] p-3"
      >
        <div className="flex items-center justify-between gap-2 text-[12px]">
          <span className="truncate text-foreground">Re: Partnership idea</span>
          <span className="shrink-0 rounded bg-emerald/15 px-1.5 py-0.5 font-mono text-[9.5px] uppercase text-emerald">
            Interested
          </span>
        </div>
        <p className="mt-1.5 text-[11.5px] leading-relaxed text-foreground/80">
          Thanks — yes, Tuesday works. Could you share a short outline first?
        </p>
        <p className="mt-2 font-mono text-[9.5px] uppercase tracking-wide text-muted-foreground">AI-assisted label · review</p>
      </motion.div>
      <AnimatePresence>
        {step >= 5 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2.5 flex items-center gap-2 rounded-md border border-white/[0.07] px-3 py-2 text-[11.5px] text-foreground"
          >
            <OctagonX className="size-3.5 text-destructive" />2 follow-ups stopped
          </motion.div>
        )}
      </AnimatePresence>
      {step >= 6 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-auto inline-flex items-center gap-1.5 text-[11px] text-lime"
        >
          <CheckCircle2 className="size-3.5" /> Conversation handed back to you
        </motion.p>
      )}
    </div>
  )
}

function PanelLabel({ icon: Icon, children }: { icon: typeof Inbox; children: string }) {
  return (
    <p className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
      <Icon className="size-3" />
      {children}
    </p>
  )
}
