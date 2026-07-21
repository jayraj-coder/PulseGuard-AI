import { useState, useEffect, useRef } from "react"
import { Link, useLocation } from "react-router-dom"
import { Activity, Menu, X, Cpu, CheckCircle2 } from "lucide-react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { config } from "@/config"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Why Us", href: "/#why-pulseguard" },
]

function AIStatusBadge() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "group relative flex items-center gap-2 rounded-lg border px-2.5 py-1.5 transition-all duration-500",
          "border-medical-blue/15 bg-medical-blue/[0.04]",
          "hover:border-medical-blue/25 hover:bg-medical-blue/[0.08] hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.08)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-medical-blue/50"
        )}
        aria-label="AI System Status — Online"
        aria-expanded={open}
      >
        {/* Glow backdrop */}
        <span
          className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: "radial-gradient(ellipse at center, oklch(0.623 0.214 259.815 / 0.06), transparent 70%)",
          }}
        />

        {/* Status dot */}
        <motion.span
          className="relative flex size-2 shrink-0"
          animate={prefersReduced ? {} : { scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="absolute inset-0 rounded-full bg-emerald shadow-[0_0_6px_oklch(0.696_0.17_162.48_/_0.4)]" />
          <span className="absolute inset-0 animate-ping rounded-full bg-emerald/40 opacity-75" style={{ animationDuration: "2.5s" }} />
        </motion.span>

        {/* Text */}
        <span className="text-[11px] font-semibold tracking-[0.06em] text-medical-blue/80 uppercase transition-colors duration-300 group-hover:text-medical-blue">
          AI Ready
        </span>

        {/* Icon */}
        <Cpu className="size-3.5 text-medical-blue/50 transition-all duration-300 group-hover:text-medical-blue/80 group-hover:drop-shadow-[0_0_4px_oklch(0.623_0.214_259.815_/_0.3)]" />
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute right-0 top-full mt-2 w-56 origin-top-right overflow-hidden rounded-xl border border-white/[0.06] bg-background/80 backdrop-blur-2xl shadow-xl"
          >
            <div className="p-3">
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1], delay: 0.05 }}
                className="flex items-center gap-2.5 border-b border-white/[0.04] pb-2.5"
              >
                <div className="flex size-7 items-center justify-center rounded-lg border border-emerald/20 bg-emerald/[0.06] text-emerald">
                  <CheckCircle2 className="size-3.5" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-foreground">All Systems Operational</span>
                  <p className="text-[10px] text-muted-foreground/60">Assessment engine active</p>
                </div>
              </motion.div>

              <div className="mt-2.5 space-y-2">
                {[
                  { label: "AI Engine", status: "Active" },
                  { label: "Rule Engine", status: "Active" },
                  { label: "Decision Logic", status: "Ready" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 + i * 0.06 }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-[11px] text-muted-foreground/70">{item.label}</span>
                    <span className="flex items-center gap-1.5 text-[10px] font-medium text-emerald">
                      <span className="size-1 rounded-full bg-emerald shadow-[0_0_4px_oklch(0.696_0.17_162.48_/_0.4)]" />
                      {item.status}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="mt-2.5 border-t border-white/[0.04] pt-2"
              >
                <span className="text-[9px] text-muted-foreground/40">PulseGuard AI v1.0</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const location = useLocation()
  const isHome = location.pathname === "/"
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      if (!isHome) return
      const sections = navLinks.map((l) => l.href.slice(2))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(id)
          return
        }
      }
      setActiveSection("")
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [isHome])

  const handleNavClick = (href: string) => {
    if (href.startsWith("/#") && isHome) {
      const id = href.slice(2)
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-500",
        scrolled
          ? "border-b border-white/[0.06] bg-background/60 shadow-[0_1px_30px_-10px_oklch(0_0_0/0.3)] backdrop-blur-2xl"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          to={config.routes.home}
          className="flex cursor-pointer items-center gap-2 text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-medical-blue"
        >
          <Activity className="size-5 text-medical-blue" />
          {config.app.name}
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const sectionId = link.href.slice(2)
            const isActive = isHome && activeSection === sectionId
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  if (isHome) {
                    e.preventDefault()
                    handleNavClick(link.href)
                  }
                }}
                className="group relative px-3 py-2 cursor-pointer"
              >
                <span
                  className={cn(
                    "relative z-10 text-sm font-medium transition-all duration-300",
                    isActive
                      ? "text-medical-blue"
                      : "text-muted-foreground group-hover:text-foreground"
                  )}
                >
                  {link.label}
                </span>
                <span
                  className={cn(
                    "absolute inset-0 rounded-lg transition-all duration-300",
                    isActive
                      ? "bg-medical-blue/8 scale-100 opacity-100"
                      : "scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 group-hover:bg-white/[0.04]"
                  )}
                />
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute -bottom-px left-3 right-3 h-px bg-gradient-to-r from-medical-blue/80 to-emerald/40"
                    transition={{ duration: 0.3, ease: "easeOut" }}
                  />
                )}
                {!isActive && (
                  <span className="absolute -bottom-px left-3 right-3 h-px scale-x-0 bg-gradient-to-r from-medical-blue/60 to-emerald/30 transition-transform duration-300 group-hover:scale-x-100" />
                )}
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          <AIStatusBadge />

          <Link to={config.routes.assessment} className="hidden md:block">
            <Button
              size="sm"
              className="bg-medical-blue text-white shadow-lg shadow-medical-blue/20 hover:bg-medical-blue/90 hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.35)] active:scale-[0.97]"
            >
              Start Assessment
            </Button>
          </Link>

          <MobileMenuButton
            navLinks={navLinks}
            isHome={isHome}
            handleNavClick={handleNavClick}
          />
        </div>
      </div>
    </header>
  )
}

function MobileMenuButton({
  navLinks,
  isHome,
  handleNavClick,
}: {
  navLinks: { label: string; href: string }[]
  isHome: boolean
  handleNavClick: (href: string) => void
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="relative flex size-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground md:hidden cursor-pointer"
        aria-label="Toggle menu"
      >
        {open ? <X className="size-4" /> : <Menu className="size-4" />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute left-0 right-0 top-16 border-t border-white/[0.06] bg-background/80 backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-1 px-6 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    if (isHome) {
                      e.preventDefault()
                      handleNavClick(link.href)
                    }
                    setOpen(false)
                  }}
                  className="block cursor-pointer rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-white/[0.04] hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
              <Link
                to={config.routes.assessment}
                className="block cursor-pointer rounded-lg px-3 py-2.5 text-sm font-medium text-medical-blue transition-colors hover:bg-medical-blue/10"
                onClick={() => setOpen(false)}
              >
                Start Assessment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
