import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { CONTACT_EMAIL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Terms & Licence (draft)',
  description: 'Draft licence terms for SmartSender. Pending legal review.',
  alternates: { canonical: '/terms' },
  robots: { index: false, follow: true },
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Licence">
      <section>
        <h2>1. Licence</h2>
        <p>
          [DRAFT] The early-adopter licence is a one-time purchase of ₹13,999 granting use of SmartSender on one Windows
          device, with one free device transfer. Define licence scope, permitted users, and restrictions here.
        </p>
      </section>
      <section>
        <h2>2. Evaluation</h2>
        <p>[DRAFT] Describe the seven-day evaluation before activation, including what happens at the end of the period.</p>
      </section>
      <section>
        <h2>3. Support and updates</h2>
        <p>
          [DRAFT] Guided setup, six months of bug fixes, and email support are included. Define response expectations
          and what happens after six months.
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
        </ul>
      </section>
      <section>
        <h2>5. Acceptable use</h2>
        <p>
          [DRAFT] Users are responsible for complying with Gmail’s terms, anti-spam laws, and applicable data-protection
          law when contacting recipients.
        </p>
      </section>
      <section>
        <h2>6. Refunds, warranty and liability</h2>
        <p>[DRAFT] Define refund policy, warranty disclaimers, and limitation of liability.</p>
      </section>
      <section>
        <h2>7. Contact</h2>
        <p>
          <a className="text-foreground underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </LegalPage>
  )
}
