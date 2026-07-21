import { useRef } from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion"
import { useCardTilt } from "@/hooks/use-card-tilt"

const cardVariants = cva(
  "relative rounded-xl border transition-colors duration-300",
  {
    variants: {
      variant: {
        surface:
          "border-border/80 bg-surface text-foreground shadow-sm",
        elevated:
          "border-border/70 bg-surface-elevated text-foreground shadow-md",
        glass:
          "border-white/[0.06] bg-white/[0.03] text-foreground shadow-lg backdrop-blur-xl",
        ghost: "border-transparent bg-transparent text-foreground",
        status:
          "border-border/80 bg-surface text-foreground shadow-sm border-l-4",
        interactive:
          "border-border/80 bg-surface text-foreground shadow-sm cursor-pointer hover:border-white/10 hover:bg-surface-hover hover:shadow-elevated",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
        xl: "p-10",
      },
    },
    defaultVariants: {
      variant: "surface",
      padding: "md",
    },
  }
)

interface CardProps
  extends VariantProps<typeof cardVariants>,
    Omit<HTMLMotionProps<"div">, "variant"> {
  className?: string
  tilt?: boolean
  animatedBorder?: boolean
}

export function Card({
  className,
  variant,
  padding,
  children,
  tilt: enableTilt = false,
  animatedBorder = false,
  ...props
}: CardProps) {
  const prefersReduced = useReducedMotion()
  const tiltEnabled = enableTilt && !prefersReduced
  const { ref, tilt } = useCardTilt(tiltEnabled)
  const innerRef = useRef<HTMLDivElement>(null)

  const style = tiltEnabled ? {
    transform: `perspective(600px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
    transition: "transform 0.1s ease-out",
  } : undefined

  return (
    <div
      ref={ref}
      className={cn(cardVariants({ variant, padding }), "overflow-hidden", className)}
      style={style}
    >
      {/* Cursor reflection glow */}
      {tiltEnabled && (
        <div
          className="pointer-events-none absolute inset-0 z-10 rounded-xl transition-opacity duration-200"
          style={{
            background: `radial-gradient(400px at ${tilt.glowX}% ${tilt.glowY}%, oklch(0.623 0.214 259.815 / 0.06), transparent 60%)`,
            opacity: tilt.rotateX !== 0 || tilt.rotateY !== 0 ? 1 : 0,
          }}
        />
      )}

      {/* Animated border */}
      {animatedBorder && (
        <div
          className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: "linear-gradient(135deg, oklch(0.623 0.214 259.815 / 0.3), oklch(0.696 0.17 162.48 / 0.15), oklch(0.623 0.214 259.815 / 0.3))",
            mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            maskComposite: "exclude",
            padding: "1px",
          }}
        />
      )}

      <motion.div
        ref={innerRef}
        whileHover={!prefersReduced ? {
          y: -3,
          transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] as const },
        } : undefined}
        whileTap={{ scale: 0.98 }}
        className="h-full"
        {...props}
      >
        {children}
      </motion.div>
    </div>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { cardVariants }
