import { Outlet, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { Navbar } from "./navbar"
import { Footer } from "./footer"
import { pageTransition } from "@/lib/animations"
import { Toaster } from "sonner"

export function RootLayout() {
  const location = useLocation()

  return (
    <div className="relative flex min-h-screen flex-col bg-background-deep">
      <Navbar />
      <main className="flex-1 pt-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
            className="h-full"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "oklch(0.205 0 0)",
            border: "1px solid oklch(1 0 0 / 10%)",
            color: "oklch(0.985 0 0)",
          },
        }}
      />
    </div>
  )
}
