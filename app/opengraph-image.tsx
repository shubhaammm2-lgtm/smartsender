import { ImageResponse } from 'next/og'

export const alt = 'SmartSender — Human-controlled Gmail follow-ups'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'radial-gradient(ellipse 80% 60% at 30% 0%, rgba(183,255,60,0.18), #070807 70%)',
          color: '#efede6',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 32 32" fill="none">
            <rect x="0.5" y="0.5" width="31" height="31" rx="8" fill="#0D100D" stroke="rgba(255,255,255,0.15)" />
            <path d="M9 23c0-4 3-7 7-7h.5L23 9.5" stroke="#B7FF3C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.5 9.5H23V15" stroke="#B7FF3C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9" cy="23" r="2.4" fill="#B7FF3C" />
          </svg>
          <span style={{ fontSize: 34, fontWeight: 600 }}>SmartSender</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02 }}>Follow up consistently.</span>
          <span style={{ fontSize: 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.02, color: '#B7FF3C' }}>
            Stay human at every send.
          </span>
        </div>
        <span style={{ fontSize: 26, color: '#9b9d96' }}>
          One-time licence · Local execution · Human approval · Built for Windows
        </span>
      </div>
    ),
    size,
  )
}
