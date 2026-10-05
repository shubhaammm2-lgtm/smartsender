import { CloudOff, Cpu, FileJson, Mail, Power } from 'lucide-react'
import { localFirst } from '@/lib/content'
import { SectionHeading } from './section-heading'

const icons = [Cpu, CloudOff, Mail, FileJson, Power]

export function LocalFirst() {
  return (
    <section aria-labelledby="local-title" className="relative isolate overflow-hidden border-t border-white/[0.06] py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute right-[-10%] top-1/2 h-[700px] w-[900px] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(60_207_142/0.1),transparent)]" />
      </div>
      <div className="mx-auto grid max-w-[1320px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-20">
        <div>
          <SectionHeading id="local-title" eyebrow={localFirst.eyebrow} title={localFirst.title} intro={localFirst.copy} />
          <ul className="mt-10 grid gap-2 sm:grid-cols-2">
            {localFirst.facts.map((f, i) => {
              const Icon = icons[i]
              return (
                <li
                  key={f}
                  className={`flex items-center gap-3 rounded-xl border border-white/[0.07] bg-surface px-4 py-3 text-sm text-foreground ${i === localFirst.facts.length - 1 ? 'sm:col-span-2' : ''}`}
                >
                  <Icon className="size-4 shrink-0 text-lime" aria-hidden="true" />
                  {f}
                </li>
              )
            })}
          </ul>
        </div>

        <figure className="relative mx-auto w-full max-w-xl">
          <svg viewBox="0 0 560 380" fill="none" className="w-full" role="img" aria-labelledby="laptop-title">
            <title id="laptop-title">A Windows laptop running SmartSender locally, sending through the user’s own Gmail account</title>
            <defs>
              <linearGradient id="screen-glow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="rgb(183 255 60 / 0.16)" />
                <stop offset="1" stopColor="rgb(183 255 60 / 0)" />
              </linearGradient>
              <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="10" />
              </filter>
            </defs>
            {/* glow */}
            <rect x="110" y="50" width="340" height="220" rx="14" fill="rgb(183 255 60 / 0.18)" filter="url(#soft)" opacity="0.5" />
            {/* screen */}
            <rect x="110" y="40" width="340" height="230" rx="14" fill="#0b0e0b" stroke="rgb(183 255 60 / 0.55)" strokeWidth="1.5" />
            <rect x="122" y="52" width="316" height="206" rx="6" fill="url(#screen-glow)" />
            {/* app inside */}
            <rect x="140" y="72" width="62" height="166" rx="4" fill="rgb(255 255 255 / 0.03)" />
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x="148" y={84 + i * 18} width={i === 1 ? 46 : 38} height="6" rx="3" fill={i === 1 ? 'rgb(183 255 60 / 0.6)' : 'rgb(255 255 255 / 0.12)'} />
            ))}
            {[0, 1, 2].map((i) => (
              <rect key={i} x={216 + i * 72} y="72" width="64" height="38" rx="4" fill="rgb(255 255 255 / 0.04)" stroke="rgb(255 255 255 / 0.06)" />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x="216" y={122 + i * 28} width="208" height="20" rx="4" fill="rgb(255 255 255 / 0.03)" />
                <circle cx="228" cy={132 + i * 28} r="4" fill={i === 0 ? 'var(--lime)' : 'rgb(255 255 255 / 0.18)'} />
                <rect x="240" y={129 + i * 28} width={90 - i * 10} height="6" rx="3" fill="rgb(255 255 255 / 0.14)" />
              </g>
            ))}
            {/* base */}
            <path d="M70 282h420l-26 22H96z" fill="#0d100d" stroke="rgb(183 255 60 / 0.4)" strokeWidth="1.5" strokeLinejoin="round" />
            <rect x="250" y="284" width="60" height="5" rx="2.5" fill="rgb(255 255 255 / 0.08)" />
            {/* local path to gmail */}
            <path d="M450 160 C 500 160, 510 110, 530 100" stroke="rgb(183 255 60 / 0.6)" strokeWidth="1.2" className="dash-flow" />
            <circle cx="530" cy="100" r="5" fill="var(--lime)" />
            <text x="530" y="84" textAnchor="end" fill="#9b9d96" fontSize="11" fontFamily="var(--font-geist-mono)">your Gmail</text>
            {/* storage */}
            <rect x="20" y="320" width="150" height="34" rx="8" fill="#0d100d" stroke="rgb(255 255 255 / 0.1)" />
            <text x="36" y="341" fill="#efede6" fontSize="11.5" fontFamily="var(--font-geist-mono)">smartsender.json</text>
            <path d="M95 320 V 304" stroke="rgb(255 255 255 / 0.2)" strokeDasharray="3 4" />
          </svg>
          <figcaption className="mt-4 text-center font-mono text-[11.5px] text-muted-foreground">
            Your PC → your Gmail account. No SmartSender server in between.
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
