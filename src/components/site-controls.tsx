import { QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { ThemeProvider } from 'better-themes'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { HealthStatus } from '~/components/health-status/health-status'
import { ThemeSwitch } from '~/components/theme-switch/theme-switch'
import { env } from '~/lib/env'
import { createQueryClient } from '~/lib/query-client'

const noop = () => {}
const subscribe = () => noop
const getClientSnapshot = () => true
const getServerSnapshot = () => false
const useIsMounted = () =>
  useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot)

export const SiteControls = () => {
  const mounted = useIsMounted()
  const [queryClient] = useState(createQueryClient)

  useEffect(() => {
    async function enableMocking() {
      if (env.isDevelopment) {
        const { initializeMSW } = await import('~/lib/mocks/browser')
        await initializeMSW()
      }
    }

    enableMocking()
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute='class' defaultTheme='system' enableSystem>
        {/* Keep the theme initializer in static HTML, but only show working controls. */}
        {mounted && (
          <>
            <ThemeSwitch />
            <HealthStatus />
          </>
        )}
        <ReactQueryDevtools buttonPosition='bottom-right' />
      </ThemeProvider>
    </QueryClientProvider>
  )
}
