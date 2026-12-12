import { describe, expect, it } from 'vitest'
import { publishPill, publishPollMs } from '~/utils/publishStatus'

describe('publish status pill', () => {
  it('maps deployment status to the pill text', () => {
    expect(publishPill(null).text).toBe('Live')
    expect(publishPill({ status: 'success' }).text).toBe('Live')
    expect(publishPill({ status: 'running' }).text).toBe('Publishing…')
    expect(publishPill({ status: 'queued' }).text).toBe('Queued')
    expect(publishPill({ status: 'failed' }).text).toBe('Last publish failed')
  })

  it('polls every 10 s while queued/running, otherwise every 60 s', () => {
    expect(publishPollMs({ status: 'queued' })).toBe(10_000)
    expect(publishPollMs({ status: 'running' })).toBe(10_000)
    expect(publishPollMs({ status: 'success' })).toBe(60_000)
    expect(publishPollMs({ status: 'failed' })).toBe(60_000)
    expect(publishPollMs(null)).toBe(60_000)
  })
})
