import { useState, useEffect, useCallback, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { config } from "@/config"
import { useMutation } from "@tanstack/react-query"
import { submitAssessment } from "@/api/endpoints/assessment"
import { APIError, isTimeoutError } from "@/api/client"
import { toast } from "sonner"
import { StepIndicator } from "./components/step-indicator"
import { WelcomeStep } from "./components/welcome-step"
import { IncidentStep } from "./components/incident-step"
import { PatientStep } from "./components/patient-step"
import { SymptomsStep } from "./components/symptoms-step"
import { VitalsStep } from "./components/vitals-step"
import { EnvironmentStep } from "./components/environment-step"
import { ResourcesStep } from "./components/resources-step"
import { ReviewStep } from "./components/review-step"
import { ProcessingScreen } from "./components/processing-screen"
import {
  incidentSchema,
  patientSchema,
  symptomsSchema,
  vitalsSchema,
  environmentSchema,
  resourcesSchema,
} from "./schemas/assessment-schema"
import type { z } from "zod"
import type { AssessmentRequest, AssessmentResponseData } from "@/types"

const STORAGE_KEY = "pulseguard-assessment-draft"

export interface AssessmentFormData {
  incident: {
    incident_type: string
    description: string | null
    time_since_incident: number | null
    location_type: string | null
  }
  patient: {
    age: number | null
    gender: string | null
    known_conditions: string[]
    allergies: string[]
    pregnant: string | null
  }
  symptoms: Record<string, boolean | number | null>
  vitals: Record<string, number | null>
  environment: Record<string, boolean>
  resources: Record<string, boolean>
}

const defaultValues: AssessmentFormData = {
  incident: { incident_type: "", description: null, time_since_incident: null, location_type: null },
  patient: { age: null, gender: null, known_conditions: [], allergies: [], pregnant: null },
  symptoms: {
    chest_pain: false, breathing_difficulty: false, unconscious: false,
    severe_bleeding: false, seizure: false, fever: false, vomiting: false,
    dizziness: false, swelling: false, face_drooping: false, arm_weakness: false,
    speech_difficulty: false, confusion: false, vision_loss: false,
    loss_of_balance: false, pain_level: null,
  },
  vitals: { heart_rate: null, systolic_bp: null, diastolic_bp: null, oxygen_saturation: null, temperature: null },
  environment: {
    fire_present: false, gas_leak: false, electrical_hazard: false,
    water_hazard: false, traffic_hazard: false, chemical_exposure: false, unsafe_structure: false,
  },
  resources: {
    another_adult_present: false, first_aid_kit_available: false, aed_available: false,
    cpr_trained_person_present: false, vehicle_available: false, phone_available: false,
  },
}

const steps = [
  { id: "welcome", label: "Welcome" },
  { id: "incident", label: "Incident" },
  { id: "patient", label: "Patient" },
  { id: "symptoms", label: "Symptoms" },
  { id: "vitals", label: "Vitals" },
  { id: "environment", label: "Environment" },
  { id: "resources", label: "Resources" },
  { id: "review", label: "Review" },
]

const formSteps = ["incident", "patient", "symptoms", "vitals", "environment", "resources"]

const schemas: Record<string, z.ZodType> = {
  incident: incidentSchema,
  patient: patientSchema,
  symptoms: symptomsSchema,
  vitals: vitalsSchema,
  environment: environmentSchema,
  resources: resourcesSchema,
}

function isStepValid(step: string, data: AssessmentFormData): boolean {
  const schema = schemas[step]
  if (!schema) return true
  const section = data[step as keyof AssessmentFormData]
  if (!section) return true
  const result = schema.safeParse(section)
  return result.success
}

const stepVariants = {
  enter: (direction: number) => ({
    y: direction > 0 ? 20 : -20,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    y: direction > 0 ? -20 : 20,
    opacity: 0,
  }),
}

export function AssessmentWizard() {
  const navigate = useNavigate()
  const [started, setStarted] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [processing, setProcessing] = useState(false)
  const [showTimeout, setShowTimeout] = useState(false)

  const form = useForm<AssessmentFormData>({
    defaultValues,
    mode: "onChange",
  })

  const { register, reset, watch, getValues, formState: { errors } } = form

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const draft = JSON.parse(stored)
        if (draft.data) {
          reset(draft.data, { keepDefaultValues: true })
          if (draft.started) setStarted(true)
          if (typeof draft.stepIndex === "number" && draft.stepIndex > 0) setStepIndex(draft.stepIndex)
        }
      }
    } catch { /* ignore */ }
  }, [reset])

  useEffect(() => {
    const sub = watch((data) => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          data,
          stepIndex,
          started,
          timestamp: Date.now(),
        }))
      } catch { /* ignore */ }
    })
    return () => sub.unsubscribe()
  }, [watch, stepIndex, started])

  const submitErrorRef = useRef<string | null>(null)

  const buildPayload = useCallback((formData: AssessmentFormData): AssessmentRequest => ({
    incident: { ...formData.incident, incident_type: formData.incident.incident_type || "other" },
    patient: {
      age: formData.patient.age ?? 30,
      gender: formData.patient.gender,
      known_conditions: formData.patient.known_conditions,
      allergies: formData.patient.allergies,
      pregnant: formData.patient.pregnant === "yes" ? true : formData.patient.pregnant === "no" ? false : null,
    },
    symptoms: {
      chest_pain: !!formData.symptoms.chest_pain,
      breathing_difficulty: !!formData.symptoms.breathing_difficulty,
      unconscious: !!formData.symptoms.unconscious,
      severe_bleeding: !!formData.symptoms.severe_bleeding,
      seizure: !!formData.symptoms.seizure,
      fever: !!formData.symptoms.fever,
      vomiting: !!formData.symptoms.vomiting,
      dizziness: !!formData.symptoms.dizziness,
      swelling: !!formData.symptoms.swelling,
      face_drooping: !!formData.symptoms.face_drooping,
      arm_weakness: !!formData.symptoms.arm_weakness,
      speech_difficulty: !!formData.symptoms.speech_difficulty,
      confusion: !!formData.symptoms.confusion,
      vision_loss: !!formData.symptoms.vision_loss,
      loss_of_balance: !!formData.symptoms.loss_of_balance,
      pain_level: formData.symptoms.pain_level ? Number(formData.symptoms.pain_level) : null,
    },
    vitals: {
      heart_rate: formData.vitals.heart_rate ?? null,
      systolic_bp: formData.vitals.systolic_bp ?? null,
      diastolic_bp: formData.vitals.diastolic_bp ?? null,
      oxygen_saturation: formData.vitals.oxygen_saturation ?? null,
      temperature: formData.vitals.temperature ?? null,
    },
    environment: {
      fire_present: !!formData.environment.fire_present,
      gas_leak: !!formData.environment.gas_leak,
      electrical_hazard: !!formData.environment.electrical_hazard,
      water_hazard: !!formData.environment.water_hazard,
      traffic_hazard: !!formData.environment.traffic_hazard,
      chemical_exposure: !!formData.environment.chemical_exposure,
      unsafe_structure: !!formData.environment.unsafe_structure,
    },
    resources: {
      another_adult_present: !!formData.resources.another_adult_present,
      first_aid_kit_available: !!formData.resources.first_aid_kit_available,
      aed_available: !!formData.resources.aed_available,
      cpr_trained_person_present: !!formData.resources.cpr_trained_person_present,
      vehicle_available: !!formData.resources.vehicle_available,
      phone_available: !!formData.resources.phone_available,
    },
  }), [])

  const mutation = useMutation({
    mutationFn: (formData: AssessmentFormData) => {
      const payload = buildPayload(formData)
      return submitAssessment(payload)
    },
  })

  const submitData = useCallback((formData: AssessmentFormData) => {
    if (mutation.isPending) return
    setShowTimeout(false)
    mutation.mutate(formData, {
      onSuccess: (response: unknown) => {
        submitErrorRef.current = null
        localStorage.removeItem(STORAGE_KEY)
        const resp = response as { data?: AssessmentResponseData }
        const d = resp?.data
        navigate(config.routes.results, {
          state: {
            severity: d?.severity ?? null,
            overallAssessment: d?.overall_assessment ?? null,
            immediateConcerns: d?.immediate_concerns ?? null,
            recommendedActions: d?.recommended_actions ?? null,
            possibleRisks: d?.possible_risks ?? null,
            informationNeeded: d?.information_needed ?? null,
            assessmentData: getValues(),
            timestamp: new Date().toISOString(),
          },
        })
      },
      onError: (err: Error) => {
        if (isTimeoutError(err)) {
          setShowTimeout(true)
          return
        }
        const isValidation = err instanceof APIError && err.status === 422
        const isNetwork = err instanceof APIError && err.status === 0
        const message = isValidation
          ? "Some fields need correction. Please review your assessment."
          : isNetwork
          ? "Unable to reach the assessment server. Please check your connection and try again."
          : err.message || "Assessment failed. Please try again."
        submitErrorRef.current = message
        toast.error(message)
        console.error("[Assessment Submit Error]", err)
        if (isValidation) {
          setStepIndex(1)
        }
        setProcessing(false)
      },
    })
  }, [mutation, navigate, getValues])

  const handleRetry = useCallback(() => {
    submitData(getValues())
  }, [submitData, getValues])

  const handleCancel = useCallback(() => {
    setShowTimeout(false)
    setProcessing(false)
  }, [])

  const currentStep = started ? steps[stepIndex]?.id : "welcome"
  const isFormStep = formSteps.includes(currentStep)

  const goNext = useCallback(() => {
    setDirection(1)
    if (currentStep === "review") {
      submitErrorRef.current = null
      setProcessing(true)
      submitData(getValues())
      return
    }
    if (isFormStep) {
      const idx = formSteps.indexOf(currentStep)
      const nextIdx = idx + 1
      if (nextIdx < formSteps.length) {
        setStepIndex(nextIdx + 1)
      } else {
        setStepIndex(steps.length - 1)
      }
      return
    }
    setStepIndex((i) => Math.min(i + 1, steps.length - 1))
  }, [currentStep, isFormStep, getValues, submitData])

  const goBack = useCallback(() => {
    setDirection(-1)
    if (currentStep === "review") {
      setStepIndex(formSteps.length)
      return
    }
    if (isFormStep) {
      const idx = formSteps.indexOf(currentStep)
      if (idx > 0) {
        setStepIndex(idx + 1 - 1)
      }
      return
    }
    setStepIndex((i) => Math.max(i - 1, 0))
  }, [currentStep, isFormStep])

  const renderStep = () => {
    if (!started) {
      return <WelcomeStep onStart={() => { setStarted(true); setStepIndex(1) }} />
    }

    if (processing) {
      return (
        <ProcessingScreen
          onComplete={() => {}}
          showTimeout={showTimeout}
          onRetry={handleRetry}
          onCancel={handleCancel}
        />
      )
    }

    const data = getValues()

    switch (currentStep) {
      case "incident":
        return <IncidentStep register={register} errors={errors} />
      case "patient":
        return <PatientStep register={register} errors={errors} />
      case "symptoms":
        return <SymptomsStep register={register} />
      case "vitals":
        return <VitalsStep register={register} errors={errors} />
      case "environment":
        return <EnvironmentStep register={register} />
      case "resources":
        return <ResourcesStep register={register} />
      case "review":
        return <ReviewStep data={data} />
      default:
        return null
    }
  }

  const formData = watch()
  const canGoNext = currentStep === "review"
    || currentStep === "welcome"
    || !isFormStep
    || isStepValid(currentStep, formData)

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6">
      {started && !processing && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <StepIndicator
            steps={steps.slice(1)}
            currentStep={stepIndex - 1}
          />
        </motion.div>
      )}

      <Card variant="glass" padding="lg" className="min-h-[400px]">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={currentStep || "welcome"}
            custom={direction}
            variants={stepVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {renderStep()}
          </motion.div>
        </AnimatePresence>
      </Card>

      {started && !processing && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 flex items-center justify-between"
        >
          <Button
            variant="ghost"
            onClick={goBack}
            disabled={stepIndex <= 1}
            className="gap-2"
          >
            <ArrowLeft className="size-4" />
            Back
          </Button>

          <span className="text-xs text-muted-foreground">
            {currentStep === "review" ? "Ready to submit" : `${Math.round((stepIndex / (steps.length - 1)) * 100)}% complete`}
          </span>

          <Button
            onClick={goNext}
            disabled={!canGoNext || mutation.isPending}
            loading={mutation.isPending}
            className="gap-2"
          >
            {currentStep === "review" ? "Submit Assessment" : "Continue"}
            {currentStep !== "review" && <ArrowRight className="size-4" />}
          </Button>
        </motion.div>
      )}

      {started && !processing && (
        <p className="mt-4 text-center text-xs text-muted-foreground/60">
          Your progress is automatically saved. No data is permanently stored.
        </p>
      )}
    </div>
  )
}
