import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { CONTACT_EMAIL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Terms & Licence',
  description: 'SmartSender evaluation, licence, support, requirements, and acceptable-use terms.',
  alternates: { canonical: '/terms' },
  robots: { index: true, follow: true },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Licence">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-foreground/75">Last updated: 5 October 2026</p>
      <section>
        <h2>1. Licence</h2>
        <p>
          The early-adopter licence is offered at ₹13,999 as a one-time purchase. It grants the purchaser a
          non-exclusive, non-transferable right to use SmartSender on one Windows device for their own internal business
          activities. One device transfer is included. SmartSender may not be resold, redistributed, reverse engineered,
          sublicensed, or copied for unauthorised use.
        </p>
      </section>
      <section>
        <h2>2. Evaluation</h2>
        <p>
          A seven-day evaluation is available before licence activation so the prospective purchaser can assess fit and
          compatibility. Continued use after the evaluation requires an activated licence. Evaluation access may be
          limited or withdrawn if it is abused or used unlawfully.
        </p>
      </section>
      <section>
        <h2>3. Support and updates</h2>
        <p>
          Guided setup, six months of bug fixes and email support, and one free device transfer are included. Support is
          provided on a reasonable-efforts basis and does not include unlimited custom development, campaign management,
          copywriting, legal advice, or unrelated consulting. Additional support or future optional services may be
          offered separately.
        </p>
      </section>
      <section>
        <h2>4. Requirements and limitations</h2>
        <ul>
          <li>Windows only.</li>
          <li>A Gmail App Password is required.</li>
          <li>The computer must be on, awake, and connected to the internet while sending.</li>
          <li>Gmail or infrastructure charges, if any, are not included.</li>
          <li>SmartSender does not include a lead database or CRM sync.</li>
          <li>Third-party platform availability and policy changes are outside SmartSender’s control.</li>
          <li>Email deliverability, replies, meetings, revenue, and campaign performance are not guaranteed.</li>
        </ul>
      </section>
      <section>
        <h2>5. Acceptable use</h2>
        <p>
          Users are responsible for the accuracy and lawful use of recipient data and for complying with Gmail’s terms,
          applicable anti-spam, marketing, privacy, and data-protection requirements. The licence may be suspended for
          abusive, deceptive, harmful, or unlawful use.
        </p>
      </section>
      <section>
        <h2>6. Payment and refunds</h2>
        <p>
          The applicable price, payment method, activation point, and any refund arrangement will be stated in the
          written offer or invoice agreed before purchase. The seven-day evaluation is intended to help purchasers
          verify product fit before activation.
        </p>
      </section>
      <section>
        <h2>7. Warranty and responsibility</h2>
        <p>
          SmartSender is provided as available and relies on the user’s computer, internet connection, Gmail account,
          third-party services, and configuration. To the extent permitted by applicable law, SmartSender is not
          responsible for indirect or consequential loss, recipient actions, account restrictions, or outcomes outside
          its reasonable control. Nothing in these terms excludes rights that cannot lawfully be excluded.
        </p>
      </section>
      <section>
        <h2>8. Contact</h2>
        <p>
          <a className="text-foreground underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </LegalPage>
  )
}
