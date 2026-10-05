'use client'

import { MotionConfig } from 'motion/react'
import { useEffect, type ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement
    const sync = () => {
      if (document.hidden) root.setAttribute('data-tab-hidden', '')
      else root.removeAttribute('data-tab-hidden')
    }
    document.addEventListener('visibilitychange', sync)
    return () => document.removeEventListener('visibilitychange', sync)
  }, [])

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
