import { Link } from "react-router-dom"
import { config } from "@/config"

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
      <div className="text-center">
        <h1 className="text-hero font-bold text-foreground">404</h1>
        <p className="mt-2 text-body text-muted-foreground">
          Page not found.
        </p>
        <Link
          to={config.routes.home}
          className="mt-6 inline-flex items-center text-sm text-medical-blue transition-colors hover:text-medical-blue/80"
        >
          Return home
        </Link>
      </div>
    </div>
  )
}
