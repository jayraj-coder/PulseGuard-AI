import { useState, useEffect, useRef } from "react"
import { useReducedMotion } from "./use-media-query"

export function useAnimatedCounter(
  end: number,
  duration = 2000,
  enabled = true
) {
  const prefersReduced = useReducedMotion()
  const shouldAnimate = enabled && !prefersReduced

  const [count, setCount] = useState(() => shouldAnimate ? 0 : end)
  const startTime = useRef<number | null>(null)
  const frameRef = useRef<number>(0)

  useEffect(() => {
    if (!shouldAnimate) return

    startTime.current = null

    const animate = (timestamp: number) => {
      if (!startTime.current) startTime.current = timestamp
      const elapsed = timestamp - startTime.current
      const progress = Math.min(elapsed / duration, 1)

      const easeOut = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(easeOut * end))

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      }
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [end, duration, shouldAnimate])

  return count
}
