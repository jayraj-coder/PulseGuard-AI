import type { ReactNode } from "react"
import { motion, AnimatePresence } from "framer-motion"

interface FormFieldProps {
  label: string
  error?: string
  helperText?: string
  children: ReactNode
  required?: boolean
  htmlFor?: string
}

export function FormField({ label, error, helperText, children, required }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="ml-1 text-destructive">*</span>}
      </label>
      <div className="group">
        {children}
      </div>
      {helperText && !error && (
        <p className="text-xs text-muted-foreground/70">{helperText}</p>
      )}
      <AnimatePresence mode="wait">
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
            className="text-xs text-destructive"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
