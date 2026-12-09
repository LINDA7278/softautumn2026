const API = 'https://vectorsigma.org/briefer/api/v1'
export const CUSTOMER = 3

export interface Gig {
  id: string
  artist: string
  stage: string
  day: string
  start: string
  length_min: number
  genre: string
  image?: string | null
  members: string[]
}

export interface GigResponse {
  kind: string
  total: number
  items: Gig[]
  next?: string | null
}

export class ApiError extends Error {
  readonly status: number
  readonly retryAfter: number | null

  constructor(status: number, retryAfter: number | null) {
    super(`HTTP ${status}`)
    this.name = 'ApiError'
    this.status = status
    this.retryAfter = retryAfter
  }
}

export function parseRetryAfter(value: string | null, now = Date.now()): number | null {
  if (value === null || value.trim() === '') return null
  const seconds = Number(value)
  if (Number.isFinite(seconds) && seconds >= 0) return seconds
  const date = Date.parse(value)
  return Number.isFinite(date) ? Math.max(0, (date - now) / 1000) : null
}

async function getJSON<T>(url: URL, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new ApiError(response.status, parseRetryAfter(response.headers.get('Retry-After')))
  }
  return await response.json() as T
}

export async function getGigs(cursor: string | null = null, signal?: AbortSignal): Promise<GigResponse> {
  const url = new URL(`${API}/items`)
  url.searchParams.set('customer', String(CUSTOMER))
  if (cursor) url.searchParams.set('cursor', cursor)
  const data = await getJSON<GigResponse>(url, signal)
  if (!Array.isArray(data?.items)) throw new Error('Invalid programme data.')
  return data
}

export async function getGig(id: string, signal?: AbortSignal): Promise<Gig> {
  const url = new URL(`${API}/items/${encodeURIComponent(id)}`)
  url.searchParams.set('customer', String(CUSTOMER))
  const data = await getJSON<Gig | { item: Gig }>(url, signal)
  const gig = data && 'item' in data ? data.item : data
  if (!gig?.id) throw new ApiError(404, null)
  return gig
}
