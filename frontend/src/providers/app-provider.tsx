import type { ReactNode } from "react"
import { ThemeProvider } from "./theme-provider"
import { QueryProvider } from "./query-provider"

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps) {
  return (
    <ThemeProvider defaultTheme="dark">
      <QueryProvider>{children}</QueryProvider>
    </ThemeProvider>
  )
}
