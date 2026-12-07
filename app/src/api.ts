const API = 'https://vectorsigma.org/briefer/api/v1'
const CUSTOMER = 3
 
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
 
async function getJSON<T>(
  url: URL,
  signal?: AbortSignal
): Promise<T> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(url, { signal })
 
    if (response.status === 429) {
      if (attempt === 2) {
        throw new Error(
          'The server is busy. Please try again later.'
        )
      }
 
      const seconds = Number(
        response.headers.get('Retry-After') || 2
      )
 
      await new Promise(resolve =>
        setTimeout(resolve, seconds * 1000)
      )
 
      continue
    }
 
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`)
    }
 
    return await response.json() as T
  }
 
  throw new Error('Unable to load programme.')
}
 
export async function getGigs(
  cursor: string | null = null,
  signal?: AbortSignal
): Promise<GigResponse> {
  const url = new URL(`${API}/items`)
 
  url.searchParams.set('customer', String(CUSTOMER))
 
  if (cursor) {
    url.searchParams.set('cursor', cursor)
  }
 
  return getJSON<GigResponse>(url, signal)
}
 
export async function getGig(
  id: string,
  signal?: AbortSignal
): Promise<Gig> {
  const url = new URL(
    `${API}/items/${encodeURIComponent(id)}`
  )
 
  url.searchParams.set('customer', String(CUSTOMER))
 
  return getJSON<Gig>(url, signal)
}