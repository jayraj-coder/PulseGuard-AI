import { useState, useEffect, useRef } from "react"

export interface TouchGlow {
  x: number
  y: number
  active: boolean
}

export function useTouchGlow(): TouchGlow {
  const [glow, setGlow] = useState<TouchGlow>({ x: 50, y: 50, active: false })
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0]
      setGlow({
        x: (touch.clientX / window.innerWidth) * 100,
        y: (touch.clientY / window.innerHeight) * 100,
        active: true,
      })
    }

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0]
      setGlow({
        x: (touch.clientX / window.innerWidth) * 100,
        y: (touch.clientY / window.innerHeight) * 100,
        active: true,
      })
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }

    const handleTouchEnd = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
      timeoutRef.current = setTimeout(() => {
        setGlow((prev) => ({ ...prev, active: false }))
      }, 500)
    }

    window.addEventListener("touchstart", handleTouchStart, { passive: true })
    window.addEventListener("touchmove", handleTouchMove, { passive: true })
    window.addEventListener("touchend", handleTouchEnd)

    return () => {
      window.removeEventListener("touchstart", handleTouchStart)
      window.removeEventListener("touchmove", handleTouchMove)
      window.removeEventListener("touchend", handleTouchEnd)
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return glow
}
