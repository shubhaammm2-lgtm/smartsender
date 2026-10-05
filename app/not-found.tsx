import type { Metadata } from 'next'
import { Button } from '@/components/site/button'
import { LogoMark } from '@/components/site/logo'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden px-5">
      <div aria-hidden="true" className="grid-bg absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="text-center">
        <LogoMark className="mx-auto size-12" />
        <p className="mt-8 font-mono text-[12px] uppercase tracking-[0.18em] text-lime">404 · Sequence stopped</p>
        <h1 className="text-display mt-4 text-balance text-4xl text-foreground sm:text-6xl">This page never got a reply.</h1>
        <p className="mx-auto mt-5 max-w-md text-muted-foreground">
          The link may be outdated, or the page may have moved.
        </p>
        <div className="mt-9 flex justify-center">
          <Button href="/" arrow>
            Back to SmartSender
          </Button>
        </div>
      </div>
    </main>
  )
}
