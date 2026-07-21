import { useRef, useCallback, useEffect, useState } from "react"

interface TiltState {
  rotateX: number
  rotateY: number
  glowX: number
  glowY: number
}

export function useCardTilt(enabled = true) {
  const ref = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState<TiltState>({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 })
  const raf = useRef(0)
  const [isTouch] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(pointer: coarse)").matches : false
  )

  const handleMouse = useCallback((e: MouseEvent) => {
    if (!ref.current || isTouch || !enabled) return
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const rect = ref.current!.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      setTilt({
        rotateX: (y - 0.5) * -4,
        rotateY: (x - 0.5) * 4,
        glowX: x * 100,
        glowY: y * 100,
      })
    })
  }, [isTouch, enabled])

  const handleLeave = useCallback(() => {
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      setTilt({ rotateX: 0, rotateY: 0, glowX: 50, glowY: 50 })
    })
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !enabled) return
    el.addEventListener("mousemove", handleMouse, { passive: true })
    el.addEventListener("mouseleave", handleLeave, { passive: true })
    return () => {
      el.removeEventListener("mousemove", handleMouse)
      el.removeEventListener("mouseleave", handleLeave)
      cancelAnimationFrame(raf.current)
    }
  }, [handleMouse, handleLeave, enabled])

  return { ref, tilt, isTouch }
}
