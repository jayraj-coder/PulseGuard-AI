import { useId } from "react"
import { useLocation, useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowLeft, RotateCcw, ShieldAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SectionWrapper } from "@/components/landing/section-wrapper"
import { staggerChildren, staggerItem } from "@/lib/animations"
import { config } from "@/config"
import { SeverityHero } from "./components/severity-hero"
import { AISummary } from "./components/ai-summary"
import { ImmediateConcerns } from "./components/immediate-concerns"
import { RecommendedActions } from "./components/recommended-actions"
import { PossibleRisks } from "./components/possible-risks"
import { InfoNeeded } from "./components/info-needed"
import { EmergencyTimeline } from "./components/emergency-timeline"
import { AssessmentSummary } from "./components/assessment-summary"
import { HotFeaturesBadges } from "./components/hot-features-badges"
import { DownloadReport } from "./components/download-report"
import type { AssessmentFormData } from "@/features/assessment/assessment-wizard"

interface ResultsState {
  severity?: string | null
  overallAssessment?: string | null
  immediateConcerns?: string[] | null
  recommendedActions?: string[] | null
  possibleRisks?: string[] | null
  informationNeeded?: string[] | null
  assessmentData?: AssessmentFormData | null
  timestamp?: string
}

export function ResultsPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const state = location.state as ResultsState | null
  const severity = state?.severity ?? null
  const overallAssessment = state?.overallAssessment ?? null
  const immediateConcerns = state?.immediateConcerns ?? null
  const recommendedActions = state?.recommendedActions ?? null
  const possibleRisks = state?.possibleRisks ?? null
  const informationNeeded = state?.informationNeeded ?? null
  const assessmentData = state?.assessmentData ?? null
  const uid = useId()
  const id = `PG-${uid.slice(1, 7).toUpperCase()}`
  const time = state?.timestamp
    ? new Date(state.timestamp).toLocaleString()
    : new Date().toLocaleString()

  if (!severity) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center gap-6 px-6 text-center">
        <div className="flex size-16 items-center justify-center rounded-2xl border border-border bg-surface">
          <ShieldAlert className="size-8 text-muted-foreground" />
        </div>
        <div>
          <h2 className="text-h3 font-semibold text-foreground">No Assessment Data</h2>
          <p className="mt-2 text-body text-muted-foreground">
            Complete an assessment first to see results.
          </p>
        </div>
        <Link to={config.routes.assessment}>
          <Button className="gap-2 bg-medical-blue text-white hover:bg-medical-blue/90">
            Start Assessment
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-[calc(100vh-4rem)]">
      <div className="border-b border-border/50 bg-background/50 backdrop-blur-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <Button variant="ghost" size="sm" onClick={() => navigate(config.routes.assessment)} className="gap-2">
            <ArrowLeft className="size-4" />
            Back
          </Button>
          <div className="text-right text-xs text-muted-foreground">
            <p className="font-mono text-[10px]">{id}</p>
            <p>{time}</p>
          </div>
          <Link to={config.routes.assessment}>
            <Button size="sm" className="gap-2 bg-medical-blue text-white hover:bg-medical-blue/90">
              <RotateCcw className="size-3.5" />
              New Assessment
            </Button>
          </Link>
        </div>
      </div>

      <SectionWrapper className="pb-0 pt-12">
        <SeverityHero severity={severity} />
      </SectionWrapper>

      <SectionWrapper className="py-12">
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto max-w-3xl space-y-10"
        >
          <motion.div variants={staggerItem}>
            <HotFeaturesBadges />
          </motion.div>

          <motion.div variants={staggerItem}>
            <AISummary severity={severity} overrideText={overallAssessment} />
          </motion.div>

          <motion.div variants={staggerItem}>
            <ImmediateConcerns severity={severity} overrideItems={immediateConcerns} />
          </motion.div>

          <motion.div variants={staggerItem}>
            <RecommendedActions severity={severity} overrideItems={recommendedActions} />
          </motion.div>

          <motion.div variants={staggerItem}>
            <PossibleRisks severity={severity} overrideItems={possibleRisks} />
          </motion.div>

          <motion.div variants={staggerItem}>
            <InfoNeeded severity={severity} overrideItems={informationNeeded} />
          </motion.div>

          <motion.div variants={staggerItem}>
            <EmergencyTimeline />
          </motion.div>

          <motion.div variants={staggerItem}>
            <AssessmentSummary data={assessmentData} />
          </motion.div>

          <motion.div variants={staggerItem}>
            <DownloadReport
              severity={severity}
              overallAssessment={overallAssessment}
              immediateConcerns={immediateConcerns}
              recommendedActions={recommendedActions}
              possibleRisks={possibleRisks}
              informationNeeded={informationNeeded}
              assessmentData={assessmentData}
              assessmentId={id}
              timestamp={time}
            />
          </motion.div>
        </motion.div>
      </SectionWrapper>
    </div>
  )
}
