import { BrowserRouter, Routes, Route } from "react-router-dom"
import { RootLayout } from "@/layouts/root-layout"
import { lazy } from "react"

const LandingPage = lazy(() => import("@/pages/index"))
const AssessmentPage = lazy(() => import("@/pages/assessment"))
const ResultsPage = lazy(() => import("@/pages/results"))
const NotFoundPage = lazy(() => import("@/pages/not-found"))

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="assessment" element={<AssessmentPage />} />
          <Route path="results" element={<ResultsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
