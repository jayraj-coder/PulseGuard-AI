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

function writeLine(doc: jsPDF, text: string, y: number, size = 10): number {
  if (y > 270) { doc.addPage(); y = 20 }
  doc.setFontSize(size)
  doc.text(text, 15, y)
  return y + size * 0.35 + 2
}

function writeMulti(doc: jsPDF, label: string, items: string[] | null | undefined, y: number): number {
  y = writeLine(doc, label, y, 11)
  if (!items || items.length === 0) {
    y = writeLine(doc, "  None reported", y, 9)
    return y
  }
  for (const item of items) {
    if (y > 260) { doc.addPage(); y = 20 }
    doc.setFontSize(9)
    doc.text("\u2022 " + item, 20, y)
    y += 5
  }
  return y + 2
}

export function generatePDF(data: PDFReportData): void {
  const doc = new jsPDF()
  let y = 20

  // Title
  doc.setFontSize(16)
  doc.text("PulseGuard AI", 15, y); y += 8
  doc.setFontSize(11)
  doc.text("Assessment Report", 15, y); y += 6
  doc.setFontSize(8)
  doc.text("ID: " + data.assessmentId, 15, y); y += 4
  doc.text("Date: " + data.timestamp, 15, y); y += 4
  doc.text("Generated: " + new Date().toLocaleString(), 15, y); y += 8

  doc.setDrawColor(0, 0, 0)
  doc.line(15, y, 195, y); y += 6

  // Severity
  const sevContent = getSeverityContent(data.severity)
  const sevNum = getSeverityNumber(data.severity)
  y = writeLine(doc, "Severity: " + sevContent.label.toUpperCase() + " (" + sevNum + "/4)", y, 12)
  y = writeLine(doc, "  " + sevContent.description, y, 9)
  y += 2

  // Overall Assessment
  if (data.overallAssessment) {
    y = writeLine(doc, "Assessment Summary", y, 11)
    doc.setFontSize(9)
    const lines = doc.splitTextToSize(data.overallAssessment, 175)
    for (const l of lines) {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.text(l, 15, y)
      y += 4.5
    }
    y += 2
  }

  // Immediate Concerns
  y = writeMulti(doc, "Immediate Concerns", data.immediateConcerns, y)

  // Recommended Actions
  if (data.recommendedActions && data.recommendedActions.length > 0) {
    y = writeLine(doc, "Recommended Actions", y, 11)
    for (let i = 0; i < data.recommendedActions.length; i++) {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      const lines = doc.splitTextToSize((i + 1) + ". " + data.recommendedActions[i], 175)
      for (const l of lines) {
        if (y > 260) { doc.addPage(); y = 20 }
        doc.text(l, 20, y)
        y += 4.5
      }
    }
    y += 2
  }

  // Possible Risks
  y = writeMulti(doc, "Possible Risks", data.possibleRisks, y)

  // Information Needed
  y = writeMulti(doc, "Information Needed", data.informationNeeded, y)

  // Timeline
  y = writeLine(doc, "Emergency Timeline", y, 11)
  const timeline = [
    "Assessment Submitted",
    "Rule Engine Evaluation",
    "AI Analysis",
    "Severity Generated",
    "Recommendations Ready",
    "Result Delivered",
  ]
  for (const t of timeline) {
    if (y > 260) { doc.addPage(); y = 20 }
    doc.setFontSize(9)
    doc.text("\u2022 " + t, 20, y); y += 4.5
  }
  y += 2

  // Assessment Details
  const ad = data.assessmentData
  if (ad) {
    y = writeLine(doc, "Assessment Details", y, 11)

    // Incident
    y = writeLine(doc, "Incident", y, 10)
    const inc = [
      "Type: " + (ad.incident.incident_type || "Not specified"),
      "Description: " + (ad.incident.description || "Not provided"),
      "Time Since: " + (ad.incident.time_since_incident != null ? ad.incident.time_since_incident + " min" : "Unknown"),
      "Location: " + (ad.incident.location_type || "Not specified"),
    ]
    for (const i of inc) {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      doc.text("  " + i, 15, y); y += 4.5
    }
    y += 1

    // Patient
    y = writeLine(doc, "Patient", y, 10)
    const pat = [
      "Age: " + (ad.patient.age != null ? String(ad.patient.age) : "Not provided"),
      "Gender: " + (ad.patient.gender || "Not specified"),
      "Conditions: " + (ad.patient.known_conditions?.length ? ad.patient.known_conditions.join(", ") : "None reported"),
      "Allergies: " + (ad.patient.allergies?.length ? ad.patient.allergies.join(", ") : "None reported"),
      "Pregnant: " + (ad.patient.pregnant === null ? "Unknown" : ad.patient.pregnant === "yes" ? "Yes" : "No"),
    ]
    for (const p of pat) {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      doc.text("  " + p, 15, y); y += 4.5
    }
    y += 1

    // Symptoms
    y = writeLine(doc, "Symptoms", y, 10)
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
        if (y > 260) { doc.addPage(); y = 20 }
        doc.setFontSize(9)
        doc.text("  \u2022 " + s, 15, y); y += 4.5
      }
    } else {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      doc.text("  None reported", 15, y); y += 4.5
    }
    if (ad.symptoms.pain_level != null) {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      doc.text("  Pain Level: " + ad.symptoms.pain_level + "/10", 15, y); y += 4.5
    }
    y += 1

    // Vitals
    y = writeLine(doc, "Vital Signs", y, 10)
    const v = ad.vitals
    let hasVitals = false
    const vitalsLines: string[] = []
    if (v.heart_rate != null) { vitalsLines.push("Heart Rate: " + v.heart_rate + " bpm"); hasVitals = true }
    if (v.systolic_bp != null && v.diastolic_bp != null) { vitalsLines.push("Blood Pressure: " + v.systolic_bp + "/" + v.diastolic_bp + " mmHg"); hasVitals = true }
    if (v.oxygen_saturation != null) { vitalsLines.push("SpO2: " + v.oxygen_saturation + "%"); hasVitals = true }
    if (v.temperature != null) { vitalsLines.push("Temperature: " + v.temperature + "\u00B0C"); hasVitals = true }
    if (!hasVitals) {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      doc.text("  None reported", 15, y); y += 4.5
    } else {
      for (const vl of vitalsLines) {
        if (y > 260) { doc.addPage(); y = 20 }
        doc.setFontSize(9)
        doc.text("  " + vl, 15, y); y += 4.5
      }
    }
    y += 1

    // Environment
    y = writeLine(doc, "Environmental Hazards", y, 10)
    const envItems = [
      { label: "Fire", value: ad.environment.fire_present },
      { label: "Gas Leak", value: ad.environment.gas_leak },
      { label: "Electrical Hazard", value: ad.environment.electrical_hazard },
      { label: "Water Hazard", value: ad.environment.water_hazard },
      { label: "Traffic Hazard", value: ad.environment.traffic_hazard },
      { label: "Chemical Exposure", value: ad.environment.chemical_exposure },
      { label: "Unsafe Structure", value: ad.environment.unsafe_structure },
    ]
    const activeEnvs = envItems.filter((e) => e.value).map((e) => e.label)
    if (activeEnvs.length > 0) {
      for (const e of activeEnvs) {
        if (y > 260) { doc.addPage(); y = 20 }
        doc.setFontSize(9)
        doc.text("  \u2022 " + e, 15, y); y += 4.5
      }
    } else {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      doc.text("  None reported", 15, y); y += 4.5
    }
    y += 1

    // Resources
    y = writeLine(doc, "Available Resources", y, 10)
    const resItems = [
      { label: "Another Adult Present", value: ad.resources.another_adult_present },
      { label: "First Aid Kit", value: ad.resources.first_aid_kit_available },
      { label: "AED Available", value: ad.resources.aed_available },
      { label: "CPR-Trained Person", value: ad.resources.cpr_trained_person_present },
      { label: "Vehicle Available", value: ad.resources.vehicle_available },
      { label: "Phone Available", value: ad.resources.phone_available },
    ]
    const activeRes = resItems.filter((r) => r.value).map((r) => r.label)
    if (activeRes.length > 0) {
      for (const r of activeRes) {
        if (y > 260) { doc.addPage(); y = 20 }
        doc.setFontSize(9)
        doc.text("  \u2022 " + r, 15, y); y += 4.5
      }
    } else {
      if (y > 260) { doc.addPage(); y = 20 }
      doc.setFontSize(9)
      doc.text("  None reported", 15, y); y += 4.5
    }
    y += 1
  }

  // Disclaimer
  y += 2
  if (y > 250) { doc.addPage(); y = 20 }
  doc.setDrawColor(180, 180, 180)
  doc.line(15, y, 195, y); y += 5
  doc.setFontSize(7)
  doc.setTextColor(150, 150, 150)
  const disc = "This report is AI-assisted emergency guidance only and is not a medical diagnosis. Always seek professional medical care."
  const discLines = doc.splitTextToSize(disc, 180)
  for (const l of discLines) {
    doc.text(l, 15, y); y += 3.5
  }

  doc.save("PulseGuard_AI_Report_" + data.assessmentId + ".pdf")
}
