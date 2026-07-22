import { jsPDF } from "jspdf"
import { getSeverityContent, getSeverityNumber } from "../result-data"
import type { AssessmentFormData } from "@/features/assessment/assessment-wizard"

interface PDFReportData {
  severity: string
  overallAssessment: string | null
  immediateConcerns: string[] | null
  recommendedActions: string[] | null
  possibleRisks: string[] | null
  informationNeeded: string[] | null
  assessmentData: AssessmentFormData | null
  assessmentId: string
  timestamp: string
}

const SEVERITY_COLORS: Record<string, [number, number, number]> = {
  NORMAL: [52, 211, 153],
  LOW: [251, 191, 36],
  MEDIUM: [251, 146, 60],
  HIGH: [248, 113, 113],
  CRITICAL: [251, 113, 133],
}

const PAGE_WIDTH = 210
const PAGE_HEIGHT = 297
const MARGIN = 20
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2
const FONT_SIZE = 9

function addFooter(doc: jsPDF, pageNum: number) {
  const y = PAGE_HEIGHT - 15
  doc.setFontSize(7)
  doc.setTextColor(180, 180, 180)
  doc.text(
    "PulseGuard AI — AI-Powered Emergency Decision Support Platform",
    MARGIN,
    y
  )
  doc.text(
    `Page ${pageNum}`,
    PAGE_WIDTH - MARGIN,
    y,
    { align: "right" }
  )
  doc.setDrawColor(220, 220, 220)
  doc.line(MARGIN, y - 3, PAGE_WIDTH - MARGIN, y - 3)
}

function checkPageBreak(doc: jsPDF, y: number, _margin = 25): number {
  if (y > PAGE_HEIGHT - 30) {
    addFooter(doc, doc.getNumberOfPages())
    doc.addPage()
    return MARGIN
  }
  return y
}

function wrapText(doc: jsPDF, text: string, x: number, y: number, maxWidth: number, lineHeight: number): number {
  const lines = doc.splitTextToSize(text, maxWidth)
  for (const line of lines) {
    if (y > PAGE_HEIGHT - 30) {
      addFooter(doc, doc.getNumberOfPages())
      doc.addPage()
      y = MARGIN
    }
    doc.text(line, x, y)
    y += lineHeight
  }
  return y
}

function drawSectionTitle(doc: jsPDF, title: string, y: number): number {
  y = checkPageBreak(doc, y, 10)
  doc.setFontSize(12)
  doc.setTextColor(50, 50, 60)
  doc.setFont("helvetica", "bold")
  doc.text(title, MARGIN, y)
  y += 3
  doc.setDrawColor(70, 130, 210)
  doc.setLineWidth(0.5)
  doc.line(MARGIN, y, MARGIN + 40, y)
  y += 8
  return y
}

function drawBulletList(doc: jsPDF, items: string[], y: number, maxWidth: number): number {
  doc.setFont("helvetica", "normal")
  doc.setFontSize(FONT_SIZE)
  doc.setTextColor(80, 80, 90)
  for (const item of items) {
    y = checkPageBreak(doc, y)
    const bullet = "\u2022 "
    const text = bullet + item
    const lines = doc.splitTextToSize(text, maxWidth)
    for (const line of lines) {
      if (y > PAGE_HEIGHT - 30) {
        addFooter(doc, doc.getNumberOfPages())
        doc.addPage()
        y = MARGIN
      }
      doc.text(line, MARGIN, y)
      y += 5.5
    }
  }
  return y
}

function drawNumberedList(doc: jsPDF, items: string[], y: number, maxWidth: number): number {
  doc.setFont("helvetica", "normal")
  doc.setFontSize(FONT_SIZE)
  doc.setTextColor(80, 80, 90)
  items.forEach((item, i) => {
    y = checkPageBreak(doc, y)
    const text = `${i + 1}. ${item}`
    const lines = doc.splitTextToSize(text, maxWidth)
    for (const line of lines) {
      if (y > PAGE_HEIGHT - 30) {
        addFooter(doc, doc.getNumberOfPages())
        doc.addPage()
        y = MARGIN
      }
      doc.text(line, MARGIN, y)
      y += 5.5
    }
  })
  return y
}

function drawFieldRow(doc: jsPDF, label: string, value: string, y: number): number {
  y = checkPageBreak(doc, y)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(FONT_SIZE)
  doc.setTextColor(60, 60, 70)
  const labelWidth = doc.getTextWidth(label)
  doc.text(label, MARGIN, y)
  doc.setFont("helvetica", "normal")
  doc.setTextColor(100, 100, 110)
  const valueX = MARGIN + labelWidth + 4
  const remainingWidth = CONTENT_WIDTH - labelWidth - 4
  if (remainingWidth > 10) {
    const lines = doc.splitTextToSize(value, remainingWidth)
    doc.text(lines, valueX, y)
    y += lines.length * 5 + 1
  } else {
    y += 5
    const lines = doc.splitTextToSize(value, CONTENT_WIDTH)
    doc.text(lines, MARGIN, y)
    y += lines.length * 5 + 1
  }
  return y
}

function drawBoolList(doc: jsPDF, items: { label: string; value: unknown }[], y: number): number {
  const selected = items.filter((i) => i.value)
  if (selected.length === 0) {
    y = checkPageBreak(doc, y)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(FONT_SIZE)
    doc.setTextColor(150, 150, 160)
    doc.text("None reported", MARGIN, y)
    y += 6
  } else {
    for (const item of selected) {
      y = checkPageBreak(doc, y)
      doc.setFont("helvetica", "normal")
      doc.setFontSize(FONT_SIZE)
      doc.setTextColor(80, 80, 90)
      doc.text("\u2022 " + item.label, MARGIN, y)
      y += 5
    }
  }
  return y
}

export function generatePDF(data: PDFReportData): void {
  console.log("STEP 3: generatePDF entered", { severity: data.severity, hasAssessmentData: !!data.assessmentData });
  const doc = new jsPDF("p", "mm", "a4")
  const sevNum = getSeverityNumber(data.severity)
  const sevContent = getSeverityContent(data.severity)
  const color = SEVERITY_COLORS[data.severity] || [100, 100, 110]

  let y = MARGIN

  // === HEADER ===
  doc.setFont("helvetica", "bold")
  doc.setFontSize(20)
  doc.setTextColor(color[0], color[1], color[2])
  doc.text("PulseGuard AI", MARGIN, y)
  y += 7

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.setTextColor(120, 120, 130)
  doc.text("AI-Powered Emergency Assessment Report", MARGIN, y)
  y += 6

  doc.setFontSize(8)
  doc.setTextColor(150, 150, 160)
  doc.text(`Assessment ID: ${data.assessmentId}`, MARGIN, y)
  y += 4
  doc.text(`Assessment Time: ${data.timestamp}`, MARGIN, y)
  y += 4
  doc.text(`Report Generated: ${new Date().toLocaleString()}`, MARGIN, y)
  y += 8

  // Divider
  doc.setDrawColor(color[0], color[1], color[2])
  doc.setLineWidth(0.8)
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y)
  y += 10

  // === SEVERITY BANNER ===
  doc.setFillColor(color[0], color[1], color[2])
  doc.setDrawColor(color[0], color[1], color[2])
  doc.roundedRect(MARGIN, y, CONTENT_WIDTH, 22, 3, 3, "FILL")
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(16)
  doc.setFont("helvetica", "bold")
  doc.text(`${sevContent.label.toUpperCase()} SEVERITY  (${sevNum}/4)`, MARGIN + 8, y + 10)
  doc.setFontSize(9)
  doc.setFont("helvetica", "normal")
  doc.text(sevContent.description, MARGIN + 8, y + 17)
  y += 30

  // === AI SUMMARY ===
  if (data.overallAssessment) {
    y = drawSectionTitle(doc, "Assessment Summary", y)
    doc.setFont("helvetica", "normal")
    doc.setFontSize(FONT_SIZE)
    doc.setTextColor(80, 80, 90)
    y = wrapText(doc, data.overallAssessment, MARGIN, y, CONTENT_WIDTH, 5.5)
    y += 4
  }

  // === IMMEDIATE CONCERNS ===
  if (data.immediateConcerns && data.immediateConcerns.length > 0) {
    y = drawSectionTitle(doc, "Immediate Concerns", y)
    y = drawBulletList(doc, data.immediateConcerns, y, CONTENT_WIDTH)
    y += 4
  }

  // === RECOMMENDED ACTIONS ===
  if (data.recommendedActions && data.recommendedActions.length > 0) {
    y = drawSectionTitle(doc, "Recommended Actions", y)
    y = drawNumberedList(doc, data.recommendedActions, y, CONTENT_WIDTH)
    y += 4
  }

  // === POSSIBLE RISKS ===
  if (data.possibleRisks && data.possibleRisks.length > 0) {
    y = drawSectionTitle(doc, "Possible Risks", y)
    y = drawBulletList(doc, data.possibleRisks, y, CONTENT_WIDTH)
    y += 4
  }

  // === INFORMATION NEEDED ===
  if (data.informationNeeded && data.informationNeeded.length > 0) {
    y = drawSectionTitle(doc, "Information Needed", y)
    y = drawBulletList(doc, data.informationNeeded, y, CONTENT_WIDTH)
    y += 4
  }

  // === TIMELINE ===
  y = drawSectionTitle(doc, "Emergency Timeline", y)
  const timelineSteps = [
    "Assessment Submitted — Patient data and incident details received",
    "Rule Engine — Medical rules evaluated for cardiac, stroke, and trauma indicators",
    "AI Analysis — Cross-referenced symptoms and vital signs against medical patterns",
    "Severity Generated — Multi-factor severity level determined from all inputs",
    "Recommendations Ready — Actionable guidance prepared based on severity assessment",
    "Result Delivered — Complete assessment report with findings and next steps",
  ]
  y = drawBulletList(doc, timelineSteps, y, CONTENT_WIDTH)
  y += 4

  // === ASSESSMENT DETAILS ===
  y = drawSectionTitle(doc, "Assessment Details", y)

  const ad = data.assessmentData
  if (ad) {
    // Incident
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(50, 50, 60)
    y = checkPageBreak(doc, y)
    doc.text("Incident", MARGIN, y)
    y += 6

    y = drawFieldRow(doc, "Type:", ad.incident.incident_type || "Not specified", y)
    y = drawFieldRow(doc, "Description:", ad.incident.description || "Not provided", y)
    y = drawFieldRow(doc, "Time Since:", ad.incident.time_since_incident ? `${ad.incident.time_since_incident} min` : "Unknown", y)
    y = drawFieldRow(doc, "Location:", ad.incident.location_type || "Not specified", y)
    y += 4

    // Patient
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(50, 50, 60)
    y = checkPageBreak(doc, y)
    doc.text("Patient", MARGIN, y)
    y += 6

    y = drawFieldRow(doc, "Age:", ad.patient.age != null ? String(ad.patient.age) : "Not provided", y)
    y = drawFieldRow(doc, "Gender:", ad.patient.gender || "Not specified", y)
    y = drawFieldRow(doc, "Conditions:", ad.patient.known_conditions?.length ? ad.patient.known_conditions.join(", ") : "None reported", y)
    y = drawFieldRow(doc, "Allergies:", ad.patient.allergies?.length ? ad.patient.allergies.join(", ") : "None reported", y)
    const pregnantText = ad.patient.pregnant === null ? "Unknown" : ad.patient.pregnant === "yes" ? "Yes" : "No"
    y = drawFieldRow(doc, "Pregnant:", pregnantText, y)
    y += 4

    // Symptoms
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(50, 50, 60)
    y = checkPageBreak(doc, y)
    doc.text("Symptoms", MARGIN, y)
    y += 6

    const symptomLabels: Record<string, string> = {
      chest_pain: "Chest Pain", breathing_difficulty: "Breathing Difficulty", unconscious: "Unconscious",
      severe_bleeding: "Severe Bleeding", seizure: "Seizure", fever: "Fever",
      dizziness: "Dizziness", swelling: "Swelling", face_drooping: "Face Drooping",
      arm_weakness: "Arm Weakness", speech_difficulty: "Speech Difficulty", confusion: "Confusion",
      vision_loss: "Vision Loss", loss_of_balance: "Loss of Balance",
    }
    const activeSymptoms = Object.entries(symptomLabels)
      .filter(([key]) => ad.symptoms[key as keyof typeof ad.symptoms])
      .map(([, label]) => label)
    if (activeSymptoms.length > 0) {
      for (const s of activeSymptoms) {
        y = checkPageBreak(doc, y)
        doc.setFont("helvetica", "normal")
        doc.setFontSize(FONT_SIZE)
        doc.setTextColor(80, 80, 90)
        doc.text("\u2022 " + s, MARGIN, y)
        y += 5
      }
    } else {
      y = checkPageBreak(doc, y)
      doc.setFont("helvetica", "normal")
      doc.setFontSize(FONT_SIZE)
      doc.setTextColor(150, 150, 160)
      doc.text("None reported", MARGIN, y)
      y += 6
    }
    if (ad.symptoms.pain_level != null) {
      y = drawFieldRow(doc, "Pain Level:", `${ad.symptoms.pain_level}/10`, y)
    }
    y += 4

    // Vitals
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(50, 50, 60)
    y = checkPageBreak(doc, y)
    doc.text("Vital Signs", MARGIN, y)
    y += 6

    const vitals = ad.vitals
    let hasVitals = false
    if (vitals.heart_rate != null) { y = drawFieldRow(doc, "Heart Rate:", `${vitals.heart_rate} bpm`, y); hasVitals = true }
    if (vitals.systolic_bp != null && vitals.diastolic_bp != null) { y = drawFieldRow(doc, "Blood Pressure:", `${vitals.systolic_bp}/${vitals.diastolic_bp} mmHg`, y); hasVitals = true }
    if (vitals.oxygen_saturation != null) { y = drawFieldRow(doc, "SpO2:", `${vitals.oxygen_saturation}%`, y); hasVitals = true }
    if (vitals.temperature != null) { y = drawFieldRow(doc, "Temperature:", `${vitals.temperature}\u00B0C`, y); hasVitals = true }
    if (!hasVitals) {
      y = checkPageBreak(doc, y)
      doc.setFont("helvetica", "normal")
      doc.setFontSize(FONT_SIZE)
      doc.setTextColor(150, 150, 160)
      doc.text("None reported", MARGIN, y)
      y += 6
    }
    y += 4

    // Environment hazards
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(50, 50, 60)
    y = checkPageBreak(doc, y)
    doc.text("Environmental Hazards", MARGIN, y)
    y += 6

    const hazardLabels: Record<string, string> = {
      fire_present: "Fire", gas_leak: "Gas Leak", electrical_hazard: "Electrical Hazard",
      water_hazard: "Water Hazard", traffic_hazard: "Traffic Hazard",
      chemical_exposure: "Chemical Exposure", unsafe_structure: "Unsafe Structure",
    }
    const hazards = Object.entries(hazardLabels).map(([key, label]) => ({
      label,
      value: ad.environment[key as keyof typeof ad.environment],
    }))
    y = drawBoolList(doc, hazards, y)
    y += 4

    // Resources
    doc.setFont("helvetica", "bold")
    doc.setFontSize(10)
    doc.setTextColor(50, 50, 60)
    y = checkPageBreak(doc, y)
    doc.text("Available Resources", MARGIN, y)
    y += 6

    const resourceLabels: Record<string, string> = {
      another_adult_present: "Another Adult Present", first_aid_kit_available: "First Aid Kit",
      aed_available: "AED Available", cpr_trained_person_present: "CPR-Trained Person",
      vehicle_available: "Vehicle Available", phone_available: "Phone Available",
    }
    const resources = Object.entries(resourceLabels).map(([key, label]) => ({
      label,
      value: ad.resources[key as keyof typeof ad.resources],
    }))
    y = drawBoolList(doc, resources, y)
    y += 4
  }

  // === DISCLAIMER ===
  y = checkPageBreak(doc, y, 20)
  if (y + 30 > PAGE_HEIGHT - 25) {
    addFooter(doc, doc.getNumberOfPages())
    doc.addPage()
    y = MARGIN
  }

  doc.setDrawColor(200, 200, 210)
  doc.setLineWidth(0.3)
  doc.line(MARGIN, y, PAGE_WIDTH - MARGIN, y)
  y += 6

  doc.setFont("helvetica", "italic")
  doc.setFontSize(7.5)
  doc.setTextColor(160, 160, 170)
  const disclaimer = "This report is AI-assisted emergency guidance only and is not a medical diagnosis. Always seek professional medical care. PulseGuard AI provides decision support and does not replace clinical judgment, emergency medical services, or professional healthcare consultation."
  y = wrapText(doc, disclaimer, MARGIN, y, CONTENT_WIDTH, 4)

  // === FOOTER on first page ===
  addFooter(doc, 1)

  // === FOOTER on all pages ===
  const totalPages = doc.getNumberOfPages()
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i)
    addFooter(doc, i)
  }

  console.log("STEP 5: PDF generation complete, calling doc.save()");
  doc.save(`PulseGuard_AI_Report_${data.assessmentId}.pdf`)
  console.log("STEP 6: doc.save() completed");
}
