import { config } from "@/config"

interface RequestOptions {
  method?: string
  body?: unknown
  params?: Record<string, string | number | boolean | undefined>
  headers?: Record<string, string>
  signal?: AbortSignal
}

export class APIError extends Error {
  status: number
  data: unknown
  isTimeout: boolean

  constructor(message: string, status: number, data?: unknown, isTimeout = false) {
    super(message)
    this.name = "APIError"
    this.status = status
    this.data = data
    this.isTimeout = isTimeout
  }
}

export function isTimeoutError(err: unknown): boolean {
  return err instanceof APIError && err.isTimeout === true
}

function buildUrl(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>
): string {
  const url = new URL(
    `${config.api.baseUrl}${config.api.prefix}${endpoint}`
  )
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value))
      }
    })
  }
  return url.toString()
}

function combineAbortSignals(...signals: AbortSignal[]): AbortSignal {
  const controller = new AbortController()
  for (const signal of signals) {
    if (signal.aborted) {
      controller.abort(signal.reason)
      return controller.signal
    }
    signal.addEventListener("abort", () => controller.abort(signal.reason), { once: true })
  }
  return controller.signal
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestOptions = {}
): Promise<T> {
  const { method = "GET", body, params, headers: extraHeaders, signal: externalSignal } = options

  const url = buildUrl(endpoint, params)

  const timeoutController = new AbortController()
  const timeoutId = setTimeout(() => timeoutController.abort(), config.api.timeout)

  const combinedSignal = externalSignal
    ? combineAbortSignals(externalSignal, timeoutController.signal)
    : timeoutController.signal

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...extraHeaders,
  }

  try {
    const response = await fetch(url, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: combinedSignal,
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => null)
      throw new APIError(
        errorData?.message ?? errorData?.detail?.[0]?.msg ?? `Request failed (${response.status})`,
        response.status,
        errorData
      )
    }

    return response.json() as Promise<T>
  } catch (err) {
    if (err instanceof APIError) throw err
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new APIError("Request timed out. Please check your connection and try again.", 0, undefined, true)
    }
    throw new APIError(
      err instanceof Error ? err.message : "An unexpected error occurred",
      0
    )
  } finally {
    clearTimeout(timeoutId)
  }
}

export function apiGet<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean | undefined>,
  signal?: AbortSignal
): Promise<T> {
  return apiRequest<T>(endpoint, { method: "GET", params, signal })
}

export function apiPost<T>(
  endpoint: string,
  body: unknown,
  signal?: AbortSignal
): Promise<T> {
  return apiRequest<T>(endpoint, { method: "POST", body, signal })
}

export function apiPut<T>(
  endpoint: string,
  body: unknown,
  signal?: AbortSignal
): Promise<T> {
  return apiRequest<T>(endpoint, { method: "PUT", body, signal })
}

export function apiDelete<T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> {
  return apiRequest<T>(endpoint, { method: "DELETE", signal })
}
