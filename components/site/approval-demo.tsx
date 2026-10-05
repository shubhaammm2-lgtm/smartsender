'use client'

import { AlertTriangle, Check, CheckCheck, Pencil, RotateCcw, SkipForward } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useCallback, useRef, useState, type KeyboardEvent } from 'react'
import { cn } from '@/lib/utils'
import { ProductWindow } from './product-window'

type Draft = {
  id: string
  name: string
  role: string
  company: string
  step: string
  lastTouch: string
  subject: string
  body: string
  flags: { ok: boolean; label: string }[]
}

const DRAFTS: Draft[] = [
  {
    id: 'd1',
    name: 'Ananya Rao',
    role: 'Head of Partnerships',
    company: 'Northfield Studio',
    step: 'Step 2 of 3 · Follow-up',
    lastTouch: 'Initial email sent 2 days ago · no reply',
    subject: 'Re: Partnership idea for Northfield Studio',
    body: 'Hi Ananya,\n\nFollowing up on my note from Monday. Would a 15-minute call next week be useful to see if a co-marketing pilot makes sense for Northfield Studio?\n\nBest,\nRahul',
    flags: [
      { ok: true, label: 'Merge fields resolved' },
      { ok: true, label: 'No prior reply' },
      { ok: true, label: 'Within daily cap' },
    ],
  },
  {
    id: 'd2',
    name: 'Dev Malhotra',
    role: 'Founder',
    company: 'Corvid Analytics',
    step: 'Step 1 of 3 · Initial email',
    lastTouch: 'New contact · imported today',
    subject: 'Quick idea for Corvid Analytics',
    body: 'Hi Dev,\n\nI noticed {company} recently expanded its team. I had one idea that might be relevant — open to a short call?\n\nBest,\nRahul',
    flags: [
      { ok: false, label: 'Unresolved merge field: {company}' },
      { ok: true, label: 'No prior reply' },
      { ok: true, label: 'Within daily cap' },
    ],
  },
  {
    id: 'd3',
    name: 'Sara Iqbal',
    role: 'Talent Lead',
    company: 'Halden & Co.',
    step: 'Step 3 of 3 · Final follow-up',
    lastTouch: 'Two emails sent · no reply',
    subject: 'Closing the loop',
    body: 'Hi Sara,\n\nI will close the loop here so I do not clutter your inbox. If hiring support becomes a priority later this year, I would be glad to help.\n\nBest,\nRahul',
    flags: [
      { ok: true, label: 'Merge fields resolved' },
      { ok: true, label: 'No prior reply' },
      { ok: true, label: 'Within daily cap' },
    ],
  },
]

type Decision = 'approved' | 'skipped'

export function ApprovalDemo() {
  const [drafts, setDrafts] = useState(DRAFTS)
  const [index, setIndex] = useState(0)
  const [editing, setEditing] = useState(false)
  const [decisions, setDecisions] = useState<Record<string, Decision>>({})
  const [announce, setAnnounce] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const current = drafts[index]
  const pending = drafts.filter((d) => !decisions[d.id])
  const isClean = (d: Draft) => d.flags.every((f) => f.ok)
  const done = pending.length === 0

  const nextPending = useCallback(
    (after: Record<string, Decision>) => {
      const i = drafts.findIndex((d) => !after[d.id])
      return i === -1 ? index : i
    },
    [drafts, index],
  )

  const decide = useCallback(
    (decision: Decision) => {
      if (!current || decisions[current.id]) return
      if (decision === 'approved' && !isClean(current)) {
        setAnnounce(`${current.name}: resolve the flagged issue before approving.`)
        return
      }
      const after = { ...decisions, [current.id]: decision }
      setDecisions(after)
      setEditing(false)
      setAnnounce(`${current.name} ${decision}.`)
      setIndex(nextPending(after))
    },
    [current, decisions, nextPending],
  )

  const toggleEdit = () => {
    if (!current || decisions[current.id]) return
    setEditing((e) => {
      if (!e) requestAnimationFrame(() => textareaRef.current?.focus())
      return !e
    })
  }

  const bulkApprove = () => {
    const after = { ...decisions }
    let count = 0
    drafts.forEach((d) => {
      if (!after[d.id] && isClean(d)) {
        after[d.id] = 'approved'
        count++
      }
    })
    setDecisions(after)
    setEditing(false)
    setIndex(nextPending(after))
    setAnnounce(`${count} clean drafts approved. Flagged drafts remain in the queue.`)
  }

  const updateBody = (body: string) => {
    setDrafts((ds) =>
      ds.map((d) => {
        if (d.id !== current.id) return d
        const unresolved = /\{[a-z_]+\}/i.test(body)
        return {
          ...d,
          body,
          flags: d.flags.map((f, i) =>
            i === 0 ? { ok: !unresolved, label: unresolved ? 'Unresolved merge field' : 'Merge fields resolved' } : f,
          ),
        }
      }),
    )
  }

  const reset = () => {
    setDrafts(DRAFTS)
    setDecisions({})
    setIndex(0)
    setEditing(false)
    setAnnounce('Demo reset.')
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLTextAreaElement) {
      if (e.key === 'Escape') setEditing(false)
      return
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return
    const k = e.key.toLowerCase()
    if (k === 'a') {
      e.preventDefault()
      decide('approved')
    } else if (k === 'e') {
      e.preventDefault()
      toggleEdit()
    } else if (k === 's') {
      e.preventDefault()
      decide('skipped')
    }
  }

  const decision = current ? decisions[current.id] : undefined

  return (
    <div onKeyDown={onKeyDown}>
      <ProductWindow title="SmartSender — Approval Queue">
        <div className="flex flex-col md:h-[460px] md:flex-row">
          <div className="border-b border-white/[0.06] bg-[#0b0d0b] md:w-[42%] md:border-b-0 md:border-r">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-3">
              <p className="text-[13px] font-medium text-foreground">
                Approval Queue <span className="ml-1 font-mono text-[11px] text-lime">{pending.length}</span>
              </p>
              <button
                type="button"
                onClick={bulkApprove}
                disabled={!pending.some(isClean)}
                className="inline-flex h-7 items-center gap-1.5 rounded-md border border-white/10 px-2.5 text-[11.5px] text-foreground transition-colors hover:border-lime/40 disabled:opacity-40"
              >
                <CheckCheck className="size-3.5" aria-hidden="true" />
                Approve clean
              </button>
            </div>
            <ul className="p-2" aria-label="Drafts">
              {drafts.map((d, i) => {
                const dec = decisions[d.id]
                return (
                  <li key={d.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIndex(i)
                        setEditing(false)
                      }}
                      aria-current={i === index ? 'true' : undefined}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                        i === index ? 'bg-white/[0.06] ring-1 ring-white/10' : 'hover:bg-white/[0.03]',
                      )}
                    >
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald/15 font-mono text-[11px] text-emerald">
                        {d.name
                          .split(' ')
                          .map((p) => p[0])
                          .join('')}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[12.5px] text-foreground">{d.name}</span>
                        <span className="block truncate text-[11px] text-muted-foreground">{d.step}</span>
                      </span>
                      <span
                        className={cn(
                          'shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] uppercase',
                          dec === 'approved'
                            ? 'bg-lime/15 text-lime'
                            : dec === 'skipped'
                              ? 'bg-white/[0.06] text-muted-foreground'
                              : isClean(d)
                                ? 'bg-white/[0.06] text-foreground'
                                : 'bg-amber-300/10 text-amber-300',
                        )}
                      >
                        {dec ?? (isClean(d) ? 'clean' : 'flagged')}
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
            {current && (
              <div className="mx-4 mb-4 rounded-lg border border-white/[0.06] p-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Contact context</p>
                <p className="mt-2 text-[12.5px] text-foreground">
                  {current.role} · {current.company}
                </p>
                <p className="mt-1 text-[11.5px] text-muted-foreground">{current.lastTouch}</p>
              </div>
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current?.id}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
                className="flex flex-1 flex-col"
              >
                <p className="text-[11px] text-muted-foreground">To {current.name}</p>
                <p className="mt-1 text-[14px] font-medium text-foreground">
                  {current.subject.split(/(\{[a-z_]+\})/g).map((p, i) =>
                    p.startsWith('{') ? (
                      <span key={i} className="rounded bg-amber-300/15 px-1 font-mono text-[12px] text-amber-300">
                        {p}
                      </span>
                    ) : (
                      <span key={i}>{p}</span>
                    ),
                  )}
                </p>
                <label htmlFor="approval-body" className="sr-only">
                  Email body for {current.name}
                </label>
                {editing ? (
                  <textarea
                    id="approval-body"
                    ref={textareaRef}
                    value={current.body}
                    onChange={(e) => updateBody(e.target.value)}
                    rows={8}
                    className="mt-3 min-h-40 flex-1 resize-none rounded-lg border border-lime/30 bg-background/60 p-3 text-[13px] leading-relaxed text-foreground outline-none focus-visible:ring-2 focus-visible:ring-lime/40"
                  />
                ) : (
                  <p className="mt-3 min-h-40 flex-1 whitespace-pre-line rounded-lg border border-white/[0.06] bg-background/30 p-3 text-[13px] leading-relaxed text-foreground/90">
                    {current.body}
                  </p>
                )}
                <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5" aria-label="Quality checks">
                  {current.flags.map((f) => (
                    <li key={f.label} className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                      {f.ok ? (
                        <Check className="size-3.5 text-lime" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="size-3.5 text-amber-300" aria-hidden="true" />
                      )}
                      <span className={f.ok ? '' : 'text-amber-300'}>{f.label}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
              {done ? (
                <>
                  <p className="text-[12.5px] text-foreground">Queue clear. Nothing was sent without a decision.</p>
                  <button
                    type="button"
                    onClick={reset}
                    className="ml-auto inline-flex h-9 items-center gap-1.5 rounded-md border border-white/10 px-3 text-[12.5px] text-foreground hover:border-white/25"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" /> Reset demo
                  </button>
                </>
              ) : (
                <>
                  <ActionButton
                    onClick={() => decide('approved')}
                    disabled={Boolean(decision) || !isClean(current)}
                    primary
                    kbd="A"
                    icon={Check}
                  >
                    Approve
                  </ActionButton>
                  <ActionButton onClick={toggleEdit} disabled={Boolean(decision)} kbd="E" icon={Pencil} pressed={editing}>
                    {editing ? 'Done' : 'Edit'}
                  </ActionButton>
                  <ActionButton onClick={() => decide('skipped')} disabled={Boolean(decision)} kbd="S" icon={SkipForward}>
                    Skip
                  </ActionButton>
                  {decision && (
                    <span className="ml-auto font-mono text-[11px] uppercase text-lime">{decision}</span>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </ProductWindow>
      <p className="mt-3 text-[12px] text-muted-foreground">
        Interactive demo — focus inside the window and use <kbd className="font-mono text-foreground">A</kbd>,{' '}
        <kbd className="font-mono text-foreground">E</kbd>, <kbd className="font-mono text-foreground">S</kbd>. Nothing is
        sent.
      </p>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
    </div>
  )
}

function ActionButton({
  children,
  onClick,
  disabled,
  primary,
  kbd,
  icon: Icon,
  pressed,
}: {
  children: string
  onClick: () => void
  disabled?: boolean
  primary?: boolean
  kbd: string
  icon: typeof Check
  pressed?: boolean
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-pressed={pressed}
      aria-keyshortcuts={kbd}
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-md px-3 text-[12.5px] font-medium transition-[transform,background-color,border-color] active:scale-[0.97] disabled:opacity-40',
        primary
          ? 'bg-lime text-primary-foreground hover:bg-[#c6ff63]'
          : 'border border-white/10 text-foreground hover:border-white/25',
      )}
    >
      <Icon className="size-3.5" aria-hidden="true" />
      {children}
      <kbd
        className={cn(
          'ml-1 rounded border px-1 font-mono text-[10px]',
          primary ? 'border-black/20 text-primary-foreground/70' : 'border-white/15 text-muted-foreground',
        )}
      >
        {kbd}
      </kbd>
    </button>
  )
}
