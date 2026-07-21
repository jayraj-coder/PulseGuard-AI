import { Link } from "react-router-dom"
import { Activity, Code2, Heart } from "lucide-react"
import { config } from "@/config"

const footerLinks = [
  { label: "Features", href: "/#features" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "Assessment", href: config.routes.assessment },
]

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-background">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
          <Link
            to={config.routes.home}
            className="group flex cursor-pointer items-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-medical-blue"
          >
            <Activity className="size-4 text-medical-blue transition-all duration-300 group-hover:scale-110" />
            {config.app.name}
          </Link>

          <nav className="flex items-center gap-6 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="cursor-pointer transition-all duration-300 hover:text-foreground hover:scale-[1.02]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex cursor-pointer items-center gap-2 text-sm text-muted-foreground transition-all duration-300 hover:text-foreground hover:scale-[1.02]"
            aria-label="GitHub repository"
          >
            <Code2 className="size-4 transition-transform duration-300 group-hover:scale-110" />
            GitHub
          </a>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-border/50 pt-6 text-xs text-muted-foreground/60 md:flex-row md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {config.app.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with <Heart className="size-3 text-medical-blue" /> for Hackathon 2026
            <span className="mx-2 opacity-30">&bull;</span>
            Not a medical diagnosis tool
          </p>
        </div>
      </div>
    </footer>
  )
}
