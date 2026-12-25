'use client'
import { ReactNode, useEffect } from 'react'
import Lenis from 'lenis'
import { MotionConfig } from 'motion/react'

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    let frameId: number;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      anchors: true,
    })

    function raf(time: number) {
      lenis.raf(time)
      frameId = requestAnimationFrame(raf)
    }

    frameId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frameId)
      lenis.destroy()
    }
  }, [])

  // Skips movement for visitors who ask their device for less motion.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
