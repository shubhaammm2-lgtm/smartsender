import { Check, Minus, X } from 'lucide-react'
import { comparison, type CellValue } from '@/lib/content'
import { cn } from '@/lib/utils'
import { SectionHeading } from './section-heading'

function Cell({ cell, primary }: { cell: CellValue; primary?: boolean }) {
  const Icon = cell.v === 'yes' ? Check : cell.v === 'no' ? X : cell.v === 'partial' ? Minus : null
  return (
    <span className={cn('inline-flex items-center gap-2 text-sm', primary ? 'text-foreground' : 'text-muted-foreground')}>
      {Icon && (
        <Icon
          aria-hidden="true"
          className={cn(
            'size-4 shrink-0',
            cell.v === 'yes' && (primary ? 'text-lime' : 'text-foreground'),
            cell.v === 'no' && 'text-muted-foreground',
            cell.v === 'partial' && 'text-muted-foreground',
          )}
        />
      )}
      {cell.label}
    </span>
  )
}

export function Comparison() {
  return (
    <section id="compare" aria-labelledby="compare-title" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading id="compare-title" eyebrow={comparison.eyebrow} title={comparison.title} />

        <div className="mt-14 space-y-4 md:hidden">
          {comparison.rows.map((row) => (
            <article key={row.label} className="rounded-2xl border border-white/10 bg-surface p-5">
              <h3 className="text-base font-medium text-foreground">{row.label}</h3>
              <dl className="mt-4 space-y-3">
                {comparison.columns.map((column, index) => (
                  <div
                    key={column}
                    className={cn(
                      'grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-xl px-3 py-2.5',
                      index === 0 ? 'border border-lime/20 bg-lime/[0.06]' : 'bg-surface-2',
                    )}
                  >
                    <dt className={cn('text-xs leading-relaxed', index === 0 ? 'text-foreground' : 'text-muted-foreground')}>
                      {column}
                    </dt>
                    <dd>
                      <Cell cell={row.cells[index]} primary={index === 0} />
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-14 hidden overflow-x-auto rounded-2xl border border-white/[0.07] md:block">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">Comparison of SmartSender with manual Gmail and typical subscription outreach tools</caption>
            <thead>
              <tr className="border-b border-white/[0.07]">
                <th scope="col" className="w-[28%] p-5 font-mono text-[11px] font-normal uppercase tracking-[0.14em] text-muted-foreground">
                  Capability
                </th>
                {comparison.columns.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={cn(
                      'p-5 text-sm font-medium',
                      i === 0 ? 'bg-lime/[0.05] text-foreground' : 'text-muted-foreground',
                    )}
                  >
                    {i === 0 ? (
                      <span className="inline-flex items-center gap-2">
                        <span className="size-1.5 rounded-full bg-lime" aria-hidden="true" />
                        {c}
                      </span>
                    ) : (
                      c
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((r) => (
                <tr key={r.label} className="border-b border-white/[0.05] transition-colors last:border-0 hover:bg-white/[0.02]">
                  <th scope="row" className="p-5 text-sm font-normal text-foreground">
                    {r.label}
                  </th>
                  {r.cells.map((cell, i) => (
                    <td key={i} className={cn('p-5', i === 0 && 'bg-lime/[0.05]')}>
                      <Cell cell={cell} primary={i === 0} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">{comparison.note}</p>
      </div>
    </section>
  )
}
