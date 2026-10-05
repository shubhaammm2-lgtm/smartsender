'use client'

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect, useRef } from 'react'

/** Decorative glow that follows the pointer inside its parent on fine-pointer devices only. */
export function PointerGlow({ size = 520, opacity = 0.16 }: { size?: number; opacity?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(-1000)
  const y = useMotionValue(-1000)
  const sx = useSpring(x, { stiffness: 120, damping: 24 })
  const sy = useSpring(y, { stiffness: 120, damping: 24 })
  const bg = useMotionTemplate`radial-gradient(${size / 2}px circle at ${sx}px ${sy}px, rgb(183 255 60 / ${opacity}), transparent 70%)`

  useEffect(() => {
    const parent = ref.current?.parentElement
    if (!parent || reduce || !window.matchMedia('(pointer: fine)').matches) return
    const onMove = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect()
      x.set(e.clientX - r.left)
      y.set(e.clientY - r.top)
    }
    parent.addEventListener('pointermove', onMove)
    return () => parent.removeEventListener('pointermove', onMove)
  }, [reduce, x, y])

  return (
    <motion.div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 hidden lg:block"
      style={{ background: bg }}
    />
  )
}
