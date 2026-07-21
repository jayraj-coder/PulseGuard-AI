import { motion, useReducedMotion } from "framer-motion"
import { useRef, useMemo } from "react"

const pulseRings = [
  { size: 100, delay: 0 },
  { size: 200, delay: 0.3 },
  { size: 300, delay: 0.6 },
  { size: 400, delay: 0.9 },
]

const floatingNodes = [
  { x: 30, y: 20, size: 6, delay: 0 },
  { x: 70, y: 30, size: 4, delay: 0.2 },
  { x: 20, y: 60, size: 5, delay: 0.4 },
  { x: 80, y: 65, size: 3, delay: 0.6 },
  { x: 50, y: 15, size: 7, delay: 0.8 },
  { x: 40, y: 75, size: 4, delay: 1.0 },
  { x: 60, y: 50, size: 5, delay: 0.3 },
  { x: 25, y: 40, size: 3, delay: 0.7 },
]

export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const ringAnimations = useMemo(() =>
    pulseRings.map((ring) => ({
      animate: {
        scale: [1, 1.08, 1],
        opacity: [0.15, 0.08, 0.15],
        borderColor: [
          "oklch(0.623 0.214 259.815 / 0.1)" as const,
          "oklch(0.623 0.214 259.815 / 0.2)" as const,
          "oklch(0.623 0.214 259.815 / 0.1)" as const,
        ],
      },
      transition: {
        duration: 3,
        repeat: Infinity,
        delay: ring.delay,
        ease: "easeInOut" as const,
      },
    })),
  [])

  const nodeAnimations = useMemo(() =>
    floatingNodes.map((node) => ({
      animate: prefersReduced
        ? {}
        : {
            y: [0, -(6 + node.delay * 2), 0],
            opacity: [0.4, 0.8, 0.4],
            scale: [1, 1.2, 1],
          },
      transition: {
        duration: 3 + node.delay,
        repeat: Infinity,
        delay: node.delay,
        ease: "easeInOut" as const,
      },
    })),
  [prefersReduced])

  return (
    <motion.div
      ref={containerRef}
      className="relative mx-auto flex size-[320px] items-center justify-center sm:size-[400px] lg:size-[480px]"
      role="img"
      aria-label="PulseGuard AI abstract medical visualization"
      animate={prefersReduced ? {} : {
        y: [0, -6, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {/* Pulse rings */}
      {pulseRings.map((ring, i) => (
        <motion.div
          key={ring.size}
          className="absolute rounded-full border border-medical-blue/10"
          style={{
            width: ring.size,
            height: ring.size,
          }}
          animate={ringAnimations[i].animate}
          transition={ringAnimations[i].transition}
        />
      ))}

      {/* Pulse dot with breathing */}
      <motion.div
        className="absolute z-10 size-3 rounded-full bg-medical-blue shadow-lg"
        style={{ boxShadow: "0 0 30px oklch(0.623 0.214 259.815 / 0.5)" }}
        animate={prefersReduced ? {} : {
          scale: [1, 1.5, 1],
          opacity: [1, 0.5, 1],
          boxShadow: [
            "0 0 30px oklch(0.623 0.214 259.815 / 0.5)",
            "0 0 50px oklch(0.623 0.214 259.815 / 0.3)",
            "0 0 30px oklch(0.623 0.214 259.815 / 0.5)",
          ],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Floating network nodes with slow drift */}
      {floatingNodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-medical-blue/30"
          style={{
            width: node.size,
            height: node.size,
            left: `${node.x}%`,
            top: `${node.y}%`,
          }}
          animate={nodeAnimations[i].animate}
          transition={nodeAnimations[i].transition}
        />
      ))}

      {/* Connection lines */}
      <svg
        className="absolute inset-0 size-full"
        viewBox="0 0 480 480"
        fill="none"
      >
        {floatingNodes.slice(0, 6).map((node, i) => {
          const next = floatingNodes[(i + 1) % 6]
          return (
            <motion.line
              key={i}
              x1={`${(node.x / 100) * 480}`}
              y1={`${(node.y / 100) * 480}`}
              x2={`${(next.x / 100) * 480}`}
              y2={`${(next.y / 100) * 480}`}
              stroke="oklch(0.623 0.214 259.815 / 0.08)"
              strokeWidth="1"
              animate={prefersReduced ? {} : { opacity: [0.1, 0.3, 0.1] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: i * 0.5,
                ease: "easeInOut",
              }}
            />
          )
        })}
      </svg>

      {/* Central glow */}
      <motion.div
        className="absolute size-48 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, oklch(0.623 0.214 259.815 / 0.3), transparent)",
        }}
        animate={prefersReduced ? {} : {
          scale: [1, 1.06, 1],
          opacity: [0.18, 0.25, 0.18],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  )
}
