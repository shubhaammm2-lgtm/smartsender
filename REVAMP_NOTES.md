# SmartSender website revamp

## Completed

- Updated all website contact and CTA email links to `shubham@smartsender.co.in`.
- Improved walkthrough and evaluation email templates.
- Replaced the v0 Apple touch icon with a SmartSender-branded 180×180 icon.
- Replaced public draft Privacy and Terms copy with transparent baseline documents.
- Added founder-led support messaging.
- Replaced the non-functional video placeholder with a live walkthrough CTA.
- Added a responsive card layout for the comparison section on mobile.
- Shortened the two longest scroll-story sections.
- Improved low-contrast text and validated the page after reveal animations with no definite axe WCAG A/AA violations.
- Added Content Security Policy and clickjacking protection headers.
- Added noindex metadata to the custom 404 page.
- Verified production build, TypeScript, desktop/mobile rendering, and route status.

## Still manual

- In Vercel Domains, change the `www` redirect from 307 to 308.
- Add a booking URL to `lib/site-config.ts` when available.
- Add a real walkthrough URL to `lib/site-config.ts` when available.
- Have the Privacy Policy and Terms reviewed for the seller's exact legal identity and circumstances before relying on them as legal advice.
- Test inbound and outbound delivery for `shubham@smartsender.co.in`.
