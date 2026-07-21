import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { easePremium } from "@/lib/animations"
import type { ReactNode } from "react"

interface SectionWrapperProps {
  children: ReactNode
  className?: string
  id?: string
}

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easePremium },
  },
}

export function SectionWrapper({ children, className, id }: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className={cn("relative px-6 py-24 md:py-32", className)}
    >
      <div className="mx-auto max-w-7xl">{children}</div>
    </motion.section>
  )
}

interface SectionHeaderProps {
  label?: string
  title: string
  description?: string
  className?: string
}

const headerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
}

const headerItemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: easePremium },
  },
}

export function SectionHeader({ label, title, description, className }: SectionHeaderProps) {
  return (
    <motion.div
      variants={headerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={cn("mx-auto mb-16 max-w-2xl text-center md:mb-20", className)}
    >
      {label && (
        <motion.span
          variants={headerItemVariants}
          className="mb-4 inline-block text-xs font-medium uppercase tracking-[0.15em] text-medical-blue"
        >
          {label}
        </motion.span>
      )}
      <motion.h2
        variants={headerItemVariants}
        className="text-h3 md:text-h2 font-semibold text-foreground"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={headerItemVariants}
          className="mt-4 text-body text-muted-foreground"
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
