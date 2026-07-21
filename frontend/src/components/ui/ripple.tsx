import { useCallback, useState, type ReactNode } from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

interface RippleItem {
  id: number
  x: number
  y: number
}

interface RippleProps {
  children: ReactNode
  className?: string
  color?: string
}

let nextId = 0

export function Ripple({ children, className, color = "oklch(0.623 0.214 259.815 / 0.15)" }: RippleProps) {
  const [ripples, setRipples] = useState<RippleItem[]>([])
  const prefersReduced = useReducedMotion()

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const id = ++nextId
    setRipples((prev) => [...prev, { id, x, y }])
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id))
    }, 600)
  }, [prefersReduced])

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      onPointerDown={handlePointerDown}
    >
      {children}
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              left: r.x,
              top: r.y,
              background: `radial-gradient(circle, ${color}, transparent 70%)`,
            }}
            initial={{ width: 0, height: 0, opacity: 0.8 }}
            animate={{ width: 300, height: 300, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
