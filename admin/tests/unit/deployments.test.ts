import { describe, expect, it } from 'vitest'
import { deploymentDuration, hasActiveDeployment } from '~/utils/publishStatus'

const base = { createdAt: '2026-12-12T10:00:00Z', dispatchedAt: null, startedAt: null, finishedAt: null }

describe('deployment duration', () => {
  it('is finished − started, formatted as min and s', () => {
    expect(deploymentDuration({ ...base, status: 'success', startedAt: '2026-12-12T10:00:10Z', finishedAt: '2026-12-12T10:02:15Z' })).toBe('2 min 5 s')
    expect(deploymentDuration({ ...base, status: 'failed', startedAt: '2026-12-12T10:00:00Z', finishedAt: '2026-12-12T10:00:42Z' })).toBe('42 s')
  })

  it('falls back to dispatched/created as the start and counts a running build up to now', () => {
    const now = new Date('2026-12-12T10:01:00Z').getTime()
    expect(deploymentDuration({ ...base, status: 'running', dispatchedAt: '2026-12-12T10:00:30Z' }, now)).toBe('30 s')
  })

  it('is empty for a queued build and for bad timestamps', () => {
    expect(deploymentDuration({ ...base, status: 'queued' })).toBe('')
    expect(deploymentDuration({ ...base, status: 'success', finishedAt: 'nope' })).toBe('')
  })
})

describe('hasActiveDeployment', () => {
  it('is true while any build is queued or running', () => {
    expect(hasActiveDeployment([{ status: 'success' }, { status: 'queued' }])).toBe(true)
    expect(hasActiveDeployment([{ status: 'running' }])).toBe(true)
    expect(hasActiveDeployment([{ status: 'success' }, { status: 'failed' }])).toBe(false)
    expect(hasActiveDeployment([])).toBe(false)
  })
})
