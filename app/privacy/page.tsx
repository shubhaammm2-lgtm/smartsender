import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { CONTACT_EMAIL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Privacy Policy (draft)',
  description: 'Draft privacy policy for SmartSender. Pending legal review.',
  alternates: { canonical: '/privacy' },
  robots: { index: false, follow: true },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <section>
        <h2>1. Overview</h2>
        <p>
          [DRAFT] This policy will describe how SmartSender handles information in connection with this website and the
          SmartSender Windows application.
        </p>
      </section>
      <section>
        <h2>2. The SmartSender application</h2>
        <p>
          [DRAFT] SmartSender runs locally on the user’s Windows computer. Contacts, drafts, and outreach history are
          stored locally in JSON files on that computer. SmartSender does not operate a cloud server that stores this
          data. Emails are sent through the user’s own Gmail account.
        </p>
        <p>
          [DRAFT — to be confirmed] Describe any optional AI-assisted features, which third-party AI provider (if any)
          receives content, what content is sent, and how users can opt out.
        </p>
      </section>
      <section>
        <h2>3. This website</h2>
        <ul>
          <li>[DRAFT] Describe any analytics used on this website and what they collect.</li>
          <li>[DRAFT] Describe how enquiry emails sent to {CONTACT_EMAIL} are handled and retained.</li>
        </ul>
      </section>
      <section>
        <h2>4. Your rights</h2>
        <p>[DRAFT] Describe applicable rights under relevant law (for example, India’s DPDP Act) and how to exercise them.</p>
      </section>
      <section>
        <h2>5. Contact</h2>
        <p>
          Questions about this policy:{' '}
          <a className="text-foreground underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </section>
    </LegalPage>
  )
}
