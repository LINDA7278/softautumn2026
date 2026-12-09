import { QueryClient, useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query'
import type { InfiniteData } from '@tanstack/react-query'
import { ApiError, CUSTOMER, getGig, getGigs } from './api'
import type { GigResponse } from './api'

export function shouldRetry(failureCount: number, error: unknown): boolean {
  return failureCount < 3 && error instanceof ApiError &&
    (error.status === 429 || (error.status >= 500 && error.status < 600))
}

export function retryDelay(attempt: number, error: unknown): number {
  return error instanceof ApiError && error.retryAfter !== null
    ? error.retryAfter * 1000
    : Math.min(1000 * 2 ** attempt, 30_000)
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 60_000, retry: shouldRetry, retryDelay },
  },
})

export const programmeKey = ['items', CUSTOMER, 'pages'] as const

export function useProgramme() {
  return useInfiniteQuery({
    queryKey: programmeKey,
    queryFn: ({ pageParam, signal }) => getGigs(pageParam, signal),
    initialPageParam: null as string | null,
    getNextPageParam: (last, _pages, _lastParam, pageParams) =>
      last.next && !pageParams.includes(last.next) ? last.next : undefined,
  })
}

export function useGig(id: string | undefined) {
  const client = useQueryClient()
  const cached = client.getQueryData<InfiniteData<GigResponse>>(programmeKey)
  const gig = cached?.pages.flatMap(page => page.items).find(item => item.id === id)
  return useQuery({
    queryKey: ['item', CUSTOMER, id],
    queryFn: ({ signal }) => {
      if (!id) throw new ApiError(404, null)
      return getGig(id, signal)
    },
    enabled: Boolean(id),
    initialData: gig,
    initialDataUpdatedAt: gig ? client.getQueryState(programmeKey)?.dataUpdatedAt : undefined,
  })
}

export function errorMessage(error: unknown): string {
  if (error instanceof ApiError && error.status === 429) {
    return 'The server is busy. Please try again later.'
  }
  return 'Unable to load the programme. Please try again.'
}
