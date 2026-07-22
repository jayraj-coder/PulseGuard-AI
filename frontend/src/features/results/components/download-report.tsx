import { useCallback } from "react"
import { FileDown } from "lucide-react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { generatePDF } from "../utils/generate-pdf"
import { toast } from "sonner"
import type { AssessmentFormData } from "@/features/assessment/assessment-wizard"

interface DownloadReportProps {
  severity?: string | null
  overallAssessment?: string | null
  immediateConcerns?: string[] | null
  recommendedActions?: string[] | null
  possibleRisks?: string[] | null
  informationNeeded?: string[] | null
  assessmentData?: AssessmentFormData | null
  assessmentId: string
  timestamp: string
}

export function DownloadReport({
  severity,
  overallAssessment,
  immediateConcerns,
  recommendedActions,
  possibleRisks,
  informationNeeded,
  assessmentData,
  assessmentId,
  timestamp,
}: DownloadReportProps) {
  const handleDownload = useCallback(() => {
    alert("STEP 1");
    console.log("STEP 1: handleDownload called");
    try {
      console.log("STEP 2: About to call generatePDF", {
        severity: severity || "NORMAL",
        overallAssessment: overallAssessment || null,
        immediateConcernsLength: immediateConcerns?.length,
        recommendedActionsLength: recommendedActions?.length,
        possibleRisksLength: possibleRisks?.length,
        informationNeededLength: informationNeeded?.length,
        hasAssessmentData: !!assessmentData,
        assessmentId,
        timestamp,
      });
      generatePDF({
        severity: severity || "NORMAL",
        overallAssessment: overallAssessment || null,
        immediateConcerns: immediateConcerns || null,
        recommendedActions: recommendedActions || null,
        possibleRisks: possibleRisks || null,
        informationNeeded: informationNeeded || null,
        assessmentData: assessmentData || null,
        assessmentId,
        timestamp,
      })
      console.log("STEP 2b: generatePDF returned successfully");
      toast.success("Report downloaded successfully.")
    } catch (err) {
      console.error("STEP 4: PDF Generation Error", err)
      toast.error("Unable to generate report.")
    }
  }, [severity, overallAssessment, immediateConcerns, recommendedActions, possibleRisks, informationNeeded, assessmentData, assessmentId, timestamp])

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const }}
    >
      <Card variant="glass" padding="lg" tilt animatedBorder className="group">
        <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-medical-blue/20 bg-medical-blue/10 text-medical-blue transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_30px_oklch(0.623_0.214_259.815_/_0.25)]">
            <FileDown className="size-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-h6 font-semibold text-foreground">Download Assessment Report</h3>
            <p className="mt-1.5 text-body-sm text-muted-foreground">
              Export a complete summary of this assessment for medical handover and documentation.
            </p>
          </div>
          <Button
            variant="outline"
            className="shrink-0 gap-2 transition-all duration-300 hover:shadow-[0_0_20px_oklch(0.623_0.214_259.815_/_0.15)]"
            onClick={handleDownload}
          >
            <FileDown className="size-4" />
            Download PDF
          </Button>
        </div>
      </Card>
    </motion.div>
  )
}
