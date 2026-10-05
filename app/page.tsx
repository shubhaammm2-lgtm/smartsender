import { AnnouncementBar } from '@/components/site/announcement-bar'
import { ApprovalSection } from '@/components/site/approval-section'
import { BuiltFor } from '@/components/site/built-for'
import { Comparison } from '@/components/site/comparison'
import { DemoVideo } from '@/components/site/demo-video'
import { Faq } from '@/components/site/faq'
import { Features } from '@/components/site/features'
import { FinalCta } from '@/components/site/final-cta'
import { Hero } from '@/components/site/hero'
import { HowItWorks } from '@/components/site/how-it-works'
import { LocalFirst } from '@/components/site/local-first'
import { Pricing } from '@/components/site/pricing'
import { ProblemStrip } from '@/components/site/problem-strip'
import { ReplySafe } from '@/components/site/reply-safe'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { SITE_URL } from '@/lib/site-config'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SmartSender',
  operatingSystem: 'Windows',
  applicationCategory: 'BusinessApplication',
  url: SITE_URL,
  description:
    'A one-time-licence Windows application for human-controlled Gmail outreach with multi-step sequences, reply detection, and approval before sending.',
  offers: { '@type': 'Offer', price: '13999', priceCurrency: 'INR' },
}

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-lime focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main">
        <Hero />
        <ProblemStrip />
        <HowItWorks />
        <ApprovalSection />
        <ReplySafe />
        <LocalFirst />
        <Features />
        <BuiltFor />
        <Comparison />
        <Pricing />
        <DemoVideo />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
