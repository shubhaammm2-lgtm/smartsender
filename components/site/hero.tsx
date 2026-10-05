import { Monitor } from 'lucide-react'
import { ctas, hero } from '@/lib/content'
import { BOOKING_HREF } from '@/lib/site-config'
import { Button } from './button'
import { HeroMockup } from './hero-mockup'
import { PointerGlow } from './pointer-glow'
import { Eyebrow } from './section-heading'

function HeadlineLine({ text, highlight, delay }: { text: string; highlight: string; delay: number }) {
  const parts = highlight ? text.split(highlight) : [text]
  return (
    <span className="reveal-line lg:whitespace-nowrap">
      <span style={{ animationDelay: `${delay}ms` }}>
        {highlight ? (
          <>
            {parts[0]}
            <span className="text-lime">{highlight}</span>
            {parts[1]}
          </>
        ) : (
          text
        )}
      </span>
    </span>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent_75%)]" />
        <div className="absolute left-1/2 top-[-18%] h-[620px] w-[1100px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(183_255_60/0.13),transparent)]" />
        <div className="absolute bottom-[10%] right-[-10%] h-[420px] w-[620px] rounded-full bg-[radial-gradient(closest-side,rgb(60_207_142/0.08),transparent)]" />
      </div>

      <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-14 sm:px-8 sm:pt-20 lg:pb-28">
        <div className="mx-auto max-w-4xl text-center">
          <div className="fade-up flex flex-wrap items-center justify-center gap-3">
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </div>
          <h1
            id="hero-title"
            className="text-display mt-6 text-balance text-[2.6rem] text-foreground sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem]"
          >
            {hero.headlineLines.map((line, i) => (
              <HeadlineLine key={line.text} {...line} delay={120 + i * 140} />
            ))}
          </h1>
          <p
            className="fade-up mx-auto mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: '380ms' }}
          >
            {hero.copy}
          </p>
          <div
            className="fade-up mt-9 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center"
            style={{ animationDelay: '480ms' }}
          >
            <Button href={BOOKING_HREF} size="lg" arrow>
              {ctas.book}
            </Button>
            <Button href="#how-it-works" variant="secondary" size="lg">
              {ctas.seeHow}
            </Button>
          </div>
          <div
            className="fade-up mt-8 flex flex-col items-center gap-4"
            style={{ animationDelay: '580ms' }}
          >
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11.5px] text-muted-foreground">
              {hero.trust.map((t, i) => (
                <li key={t} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden="true" className="text-white/20">·</span>}
                  {t}
                </li>
              ))}
            </ul>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] text-foreground">
              <Monitor aria-hidden="true" className="size-3.5 text-lime" />
              {hero.badge}
            </span>
          </div>
        </div>

        <div className="fade-up relative mx-auto mt-16 max-w-5xl sm:mt-20" style={{ animationDelay: '700ms' }}>
          <PointerGlow size={700} opacity={0.14} />
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -right-24 top-1/2 -z-10 hidden h-48 w-[calc(100%+12rem)] -translate-y-1/2 lg:block"
            viewBox="0 0 1200 200"
            preserveAspectRatio="none"
            fill="none"
          >
            <path d="M0 150 C 200 150, 220 60, 420 60 S 700 140, 820 120 S 1050 40, 1200 50" stroke="rgb(183 255 60 / 0.35)" strokeWidth="1" className="dash-flow" />
            <path d="M0 60 C 240 60, 300 160, 520 150 S 900 70, 1200 140" stroke="rgb(60 207 142 / 0.22)" strokeWidth="1" className="dash-flow" />
          </svg>
          <div className="relative rounded-2xl border border-white/[0.06] bg-white/[0.015] p-2 sm:p-3">
            <HeroMockup />
          </div>
        </div>
      </div>
    </section>
  )
}
