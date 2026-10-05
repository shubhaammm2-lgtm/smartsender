/**
 * SmartSender — single source of truth for contact details and external URLs.
 * Replace the placeholder values below before launch.
 * Empty strings fall back to safe defaults (mailto links or hidden elements).
 */

// REPLACE: your real contact inbox.
export const CONTACT_EMAIL = 'shubham@smartsender.co.in'

// REPLACE: your scheduling link (Cal.com, Calendly, Google Calendar booking page…).
// While empty, "Book a walkthrough" opens a pre-filled email instead.
export const BOOKING_URL = ''

// REPLACE: a hosted walkthrough video (YouTube, Vimeo or direct .mp4 URL).
// While empty, the demo section shows a "coming soon" poster.
export const DEMO_VIDEO_URL = ''

// REPLACE: company LinkedIn page. Hidden from the footer while empty.
export const LINKEDIN_URL = ''

// Internal draft pages by default. Point these at hosted legal pages if you prefer.
export const PRIVACY_URL = '/privacy'
export const TERMS_URL = '/terms'

export const SITE_URL = 'https://smartsender.co.in'
export const SITE_NAME = 'SmartSender'

function mailto(subject: string, body: string) {
  const params = new URLSearchParams({ subject, body })
  return `mailto:${CONTACT_EMAIL}?${params.toString().replace(/\+/g, '%20')}`
}

export const BOOKING_HREF =
  BOOKING_URL ||
  mailto(
    'SmartSender walkthrough request',
    'Hi SmartSender team,\n\nI would like to book a walkthrough.\n\nName:\nCompany:\nHow I currently run Gmail outreach:\nPreferred times (with time zone):\n',
  )

export const EVALUATION_HREF = mailto(
  'SmartSender 7-day evaluation request',
  'Hi SmartSender team,\n\nI would like to request the 7-day evaluation.\n\nName:\nCompany:\nNumber of Gmail accounts:\nWindows version:\n',
)

export const CONTACT_HREF = mailto('SmartSender enquiry', 'Hi SmartSender team,\n\n')

export const isExternal = (href: string) => href.startsWith('http')
