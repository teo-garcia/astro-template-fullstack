import loglevel from 'loglevel'

import { renderHook, waitFor } from '~/lib/test/render'

import { useHealthcheck } from './use-healthcheck'

const originalFetch = globalThis.fetch

afterEach(() => {
  vi.restoreAllMocks()
  globalThis.fetch = originalFetch
})

test('useHealthcheck returns the parsed health payload', async () => {
  globalThis.fetch = (() =>
    Promise.resolve(
      Response.json({
        status: 'ok',
        timestamp: '2026-03-15T00:00:00.000Z',
        version: '0.0.0',
      })
    )) as typeof globalThis.fetch

  const { result } = renderHook(() => useHealthcheck())

  await waitFor(() => expect(result.current.isSuccess).toBe(true))

  expect(result.current.data?.status).toBe('ok')
})

test('useHealthcheck surfaces a failed health request', async () => {
  globalThis.fetch = (() =>
    Promise.resolve(
      new Response('', { status: 503 })
    )) as typeof globalThis.fetch

  const { result } = renderHook(() => useHealthcheck())

  await waitFor(() => expect(result.current.isError).toBe(true))
})

test('logs static file reachability changes once, independent of payload status', async () => {
  const logger = loglevel.getLogger('health')
  const info = vi.spyOn(logger, 'info').mockImplementation(() => {})
  const warn = vi.spyOn(logger, 'warn').mockImplementation(() => {})
  const report = (status: string) =>
    Response.json({
      status,
      timestamp: '2026-03-15T00:00:00.000Z',
      version: 'private',
    })
  globalThis.fetch = vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(report('ok'))
    .mockResolvedValueOnce(report('down'))
    .mockResolvedValueOnce(new Response('private', { status: 404 }))
    .mockRejectedValueOnce(new Error('https://private.example/?secret=private'))
    .mockResolvedValueOnce(report('private'))
    .mockResolvedValueOnce(report('ok'))

  const { result } = renderHook(() => useHealthcheck().refetch)
  await waitFor(() => expect(info).toHaveBeenCalledTimes(1))
  await result.current()
  expect(info).toHaveBeenCalledTimes(1)
  expect(warn).not.toHaveBeenCalled()
  await result.current()
  expect(warn).toHaveBeenCalledTimes(1)
  await result.current()
  await result.current()
  await result.current()

  const record = (level: string, status: string, previous: string | null) => [
    {
      timestamp: expect.any(String),
      level,
      msg: 'health_file_transition',
      status,
      previous,
    },
  ]
  const parse = (args: unknown[]) => args.map((arg) => JSON.parse(String(arg)))
  expect(info.mock.calls.map(parse)).toEqual([
    record('info', 'reachable', null),
    record('info', 'reachable', 'unreachable'),
  ])
  expect(warn.mock.calls.map(parse)).toEqual([
    record('warn', 'unreachable', 'reachable'),
  ])
})
