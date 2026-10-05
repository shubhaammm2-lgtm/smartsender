import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { CONTACT_EMAIL } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How SmartSender handles website enquiries, local application data, and optional AI-assisted features.',
  alternates: { canonical: '/privacy' },
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p className="font-mono text-xs uppercase tracking-[0.12em] text-foreground/75">Last updated: 5 October 2026</p>
      <section>
        <h2>1. Overview</h2>
        <p>
          This policy explains how SmartSender handles information in connection with this website and the SmartSender
          Windows application. SmartSender is independent software for controlled Gmail outreach.
        </p>
      </section>
      <section>
        <h2>2. Information stored by the application</h2>
        <p>
          SmartSender runs locally on the user’s Windows computer. Contact lists, drafts, campaign settings, and
          outreach history are stored locally in JSON files on that computer. SmartSender does not operate its own
          cloud server for storing this information. Emails are sent through the user’s Gmail account.
        </p>
      </section>
      <section>
        <h2>3. Optional AI-assisted features</h2>
        <p>
          AI-assisted features are optional and may require a third-party AI service configured by the user. Information
          submitted to that service is governed by the provider’s privacy and retention terms. Users should review
          those terms before enabling an AI provider and avoid submitting information they are not authorised to share.
        </p>
      </section>
      <section>
        <h2>4. This website and enquiries</h2>
        <ul>
          <li>This website does not provide account registration or directly collect payment-card information.</li>
          <li>
            The hosting provider may process standard technical logs, such as IP address, browser type, requested pages,
            and timestamps, to deliver and protect the website.
          </li>
          <li>
            Enquiries sent to {CONTACT_EMAIL} are retained as needed to respond, provide support, and maintain relevant
            business records.
          </li>
        </ul>
      </section>
      <section>
        <h2>5. Your choices and requests</h2>
        <p>
          You may request access to, correction of, or deletion of personal information you supplied directly to
          SmartSender. Some information may need to be retained where required for legitimate business, security, or
          legal purposes.
        </p>
      </section>
      <section>
        <h2>6. Third-party services</h2>
        <p>
          Gmail and Windows are third-party services governed by their respective providers’ terms. SmartSender is not
          affiliated with Google or Microsoft.
        </p>
      </section>
      <section>
        <h2>7. Contact</h2>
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
