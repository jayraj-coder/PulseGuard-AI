export const config = {
  app: {
    name: "PulseGuard AI",
    tagline: "AI-powered Emergency Decision Support Platform",
  },
  api: {
    baseUrl: import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000",
    prefix: "/api/v1",
    timeout: 90000,
  },
  theme: {
    defaultMode: "dark" as const,
  },
  routes: {
    home: "/",
    assessment: "/assessment",
    results: "/results",
  },
} as const

export type Config = typeof config
