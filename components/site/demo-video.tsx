import { MonitorPlay, Play } from 'lucide-react'
import { ctas, demo } from '@/lib/content'
import { BOOKING_HREF, DEMO_VIDEO_URL } from '@/lib/site-config'
import { Button } from './button'
import { SectionHeading } from './section-heading'

export function DemoVideo() {
  const hasVideo = Boolean(DEMO_VIDEO_URL)
  return (
    <section aria-labelledby="demo-title" className="relative border-t border-white/[0.06] bg-surface/40 py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <SectionHeading id="demo-title" eyebrow={demo.eyebrow} title={demo.title} align="center" />

        <div className="relative mx-auto mt-14 aspect-video max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-background">
          <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(183_255_60/0.12),transparent_60%)]" />
          <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 1000 560" preserveAspectRatio="none" fill="none">
            <path d="M0 420 C 240 420, 300 200, 500 200 S 760 380, 1000 300" stroke="rgb(183 255 60 / 0.25)" strokeWidth="1" className="dash-flow" />
          </svg>

          <div className="relative flex h-full flex-col items-center justify-center gap-5 p-6 text-center">
            {hasVideo ? (
              <a
                href={DEMO_VIDEO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid size-20 place-items-center rounded-full bg-lime text-primary-foreground shadow-[0_0_60px_-10px_var(--lime)] transition-transform hover:scale-105 sm:size-24"
                aria-label="Watch the SmartSender product walkthrough (opens in a new tab)"
              >
                <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
              </a>
            ) : (
              <span className="grid size-20 place-items-center rounded-full border border-lime/40 bg-lime/10 text-lime sm:size-24" aria-hidden="true">
                <MonitorPlay className="size-7" />
              </span>
            )}
            <div>
              <p className="text-lg font-medium text-foreground sm:text-xl">
                {hasVideo ? 'Watch the product walkthrough' : demo.comingSoon}
              </p>
              {!hasVideo && <p className="mx-auto mt-2 max-w-md text-pretty text-sm text-muted-foreground">{demo.comingSoonSub}</p>}
            </div>
            {!hasVideo && (
              <Button href={BOOKING_HREF} variant="secondary" size="sm">
                {ctas.book}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
