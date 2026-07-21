import { apiGet } from "@/api/client"
import type { HealthResponse } from "@/types"

export function getHealth(signal?: AbortSignal) {
  return apiGet<HealthResponse>("/health", undefined, signal)
}
