interface SeverityContent {
  label: string
  description: string
  summary: string
  concerns: string[]
  actions: string[]
  risks: string[]
  infoNeeded: string[]
  color: string
  bgColor: string
  borderColor: string
  glowColor: string
}

const severityContent: Record<string, SeverityContent> = {
  NORMAL: {
    label: "Normal",
    description: "No immediate medical emergency detected. Routine monitoring recommended.",
    summary: "Based on the assessment data, the patient appears stable with no critical indicators. Vital signs are within normal ranges and no severe symptoms were reported. Continue routine monitoring and consult a healthcare provider if symptoms develop.",
    concerns: [
      "No critical symptoms detected at this time",
      "Vital signs are within expected ranges",
    ],
    actions: [
      "Continue monitoring for any changes in condition",
      "Schedule follow-up with primary healthcare provider",
      "Rest and maintain hydration",
      "Document any developing symptoms",
    ],
    risks: [
      "Symptoms may develop over time — continued monitoring advised",
      "Underlying conditions may affect future health status",
    ],
    infoNeeded: [
      "Any recent changes in medication",
      "Family medical history if available",
      "Previous similar episodes",
    ],
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/20",
    glowColor: "rgba(52,211,153,0.15)",
  },
  LOW: {
    label: "Low",
    description: "Minor concerns detected. Medical attention recommended but not urgent.",
    summary: "The assessment indicates some mild abnormalities that warrant attention. While there is no immediate danger, several symptoms and vital signs suggest the need for medical evaluation. Rule engine analysis shows minor deviations from normal baseline.",
    concerns: [
      "Mild symptoms detected that require monitoring",
      "Slight deviations in vital signs from optimal ranges",
      "Potential early indicators of developing condition",
    ],
    actions: [
      "Consult a healthcare provider within 24 hours",
      "Monitor vital signs every 2-4 hours",
      "Keep patient comfortable and hydrated",
      "Document any symptom changes",
    ],
    risks: [
      "Condition may escalate without proper monitoring",
      "Delayed treatment could increase severity",
      "Underlying conditions may complicate recovery",
    ],
    infoNeeded: [
      "Current medications and dosages",
      "Known drug allergies in detail",
      "Recent medical history",
      "Primary care provider contact",
    ],
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/20",
    glowColor: "rgba(251,191,36,0.15)",
  },
  MEDIUM: {
    label: "Medium",
    description: "Moderate concerns identified. Prompt medical evaluation is recommended.",
    summary: "The assessment reveals multiple concerning indicators that require prompt medical attention. Several symptoms and vital signs are outside normal parameters. The rule engine has identified patterns consistent with conditions requiring professional medical evaluation within the next few hours.",
    concerns: [
      "Multiple abnormal symptoms detected",
      "Vital signs outside normal ranges",
      "Combined risk factors indicate potential escalation",
      "Rule engine flagged cross-referenced indicators",
    ],
    actions: [
      "Seek medical evaluation within the next 1-2 hours",
      "Prepare patient for transport to medical facility",
      "Continue monitoring vital signs",
      "Keep airway clear and monitor consciousness",
      "Gather medical history and medication list for handover",
    ],
    risks: [
      "Risk of rapid deterioration without intervention",
      "Combined symptoms may indicate serious underlying condition",
      "Delayed treatment may require more intensive care",
      "Potential complications from existing conditions",
    ],
    infoNeeded: [
      "Complete medication list with dosages",
      "Last meal time (relevant for procedures)",
      "Advanced directive or healthcare proxy information",
      "Emergency contact details",
      "Primary care physician information",
    ],
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    borderColor: "border-orange-500/20",
    glowColor: "rgba(251,146,60,0.15)",
  },
  HIGH: {
    label: "High",
    description: "Serious condition detected. Immediate medical attention is required.",
    summary: "This assessment indicates a serious medical situation requiring immediate attention. Multiple critical indicators have been detected by the rule engine. The patient exhibits concerning symptoms and abnormal vital signs that suggest a potentially life-threatening condition. Emergency medical services should be activated without delay.",
    concerns: [
      "CRITICAL: Multiple severe symptoms detected",
      "Vital signs indicate serious abnormalities",
      "Rule engine threshold exceeded for critical indicators",
      "Patient likely requires emergency intervention",
      "Time-sensitive condition requiring immediate response",
    ],
    actions: [
      "Call emergency services (911 / local emergency number) immediately",
      "Do not leave the patient unattended",
      "Prepare to provide first aid as trained",
      "Clear area for emergency responder access",
      "Gather all medical information for handover",
      "Follow emergency dispatcher instructions",
    ],
    risks: [
      "Life-threatening condition if untreated",
      "Rapid deterioration expected without intervention",
      "High probability of requiring advanced medical care",
      "Risk of cardiac or respiratory arrest",
      "Potential for permanent damage if treatment delayed",
    ],
    infoNeeded: [
      "Emergency services already contacted",
      "Patient\u2019s current level of consciousness",
      "Any known allergies to medications",
      "Current medications being taken",
      "Advance healthcare directives",
    ],
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/20",
    glowColor: "rgba(248,113,113,0.15)",
  },
  CRITICAL: {
    label: "Critical",
    description: "Life-threatening emergency detected. Activate emergency response immediately.",
    summary: "CRITICAL ALERT: The assessment has detected a life-threatening emergency. Immediate emergency response is critical. The patient shows severe, life-threatening indicators across multiple assessment dimensions. Every second counts. Emergency medical services must be activated immediately and advanced life support may be required.",
    concerns: [
      "LIFE-THREATENING: Critical severity detected",
      "Immediate emergency response required",
      "Multiple vital signs in dangerous ranges",
      "Patient likely requires advanced life support",
      "Time-critical window for successful intervention",
    ],
    actions: [
      "CALL EMERGENCY SERVICES IMMEDIATELY (911)",
      "Begin Basic Life Support if trained and indicated",
      "Locate nearest AED if available",
      "Follow emergency dispatcher instructions precisely",
      "Clear area for emergency response team",
      "Assign someone to guide responders to location",
      "Do NOT delay — every second is critical",
    ],
    risks: [
      "Imminent risk to life without immediate intervention",
      "Cardiac or respiratory arrest imminent",
      "Severe neurological damage possible",
      "Multiple organ systems may be affected",
      "Window for successful intervention is extremely narrow",
    ],
    infoNeeded: [
      "Emergency services ALREADY ACTIVATED — confirm dispatch",
      "AED location and availability",
      "CPR-trained individuals on scene",
      "Patient\u2019s advance directive if available",
      "Time of symptom onset for medical team",
      "Any known severe allergies",
    ],
    color: "text-rose-400",
    bgColor: "bg-rose-500/10",
    borderColor: "border-rose-500/20",
    glowColor: "rgba(251,113,133,0.2)",
  },
}

export function getSeverityContent(severity: string | null): SeverityContent {
  if (!severity || !severityContent[severity]) {
    return severityContent.NORMAL
  }
  return severityContent[severity]
}

export const SEVERITY_ORDER = ["NORMAL", "LOW", "MEDIUM", "HIGH", "CRITICAL"] as const

export function getSeverityNumber(severity: string | null): number {
  const idx = SEVERITY_ORDER.indexOf(severity as typeof SEVERITY_ORDER[number])
  return idx >= 0 ? idx : 0
}
