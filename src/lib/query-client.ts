import {
  QueryCache,
  QueryClient,
  type QueryClientConfig,
} from '@tanstack/react-query'

import { healthQueryKey } from '~/lib/health'
import { createHealthFileLogger } from '~/lib/health-logger'

export const queryClientConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 2,
      staleTime: 60 * 1000,
    },
    mutations: {
      retry: 0,
    },
  },
}

export function createQueryClient(config = queryClientConfig) {
  const logHealthFile = createHealthFileLogger()
  // Observe the settled query once, after retries, even with cached data.
  const queryCache = new QueryCache({
    onSettled(_data, _error, { queryKey, state }) {
      if (queryKey.length === 1 && queryKey[0] === healthQueryKey[0]) {
        logHealthFile(state.status === 'success' ? 'reachable' : 'unreachable')
      }
    },
  })
  return new QueryClient({ ...config, queryCache })
}
