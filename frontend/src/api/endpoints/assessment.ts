import { apiPost } from "@/api/client"
import type {
  AssessmentRequest,
  APIResponse,
  AssessmentResponseData,
} from "@/types"

export function submitAssessment(
  data: AssessmentRequest,
  signal?: AbortSignal
) {
  return apiPost<APIResponse<AssessmentResponseData>>(
    "/assessment",
    data,
    signal
  )
}
