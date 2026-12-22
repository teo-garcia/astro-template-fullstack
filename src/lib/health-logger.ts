import loglevel from 'loglevel'

const logger = loglevel.getLogger('health')
logger.setLevel('info', false)

type State = 'reachable' | 'unreachable'

export function createHealthFileLogger() {
  let previous: State | null = null
  return (status: State) => {
    if (status === previous) return
    const level = status === 'reachable' ? 'info' : 'warn'
    try {
      logger[level](
        JSON.stringify({
          timestamp: new Date().toISOString(),
          level,
          msg: 'health_file_transition',
          previous,
          status,
        })
      )
    } catch {
      // Diagnostics must never turn a successful fetch into a failed query.
    }
    previous = status
  }
}
