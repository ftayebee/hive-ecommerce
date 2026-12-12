export type DeploymentStatus = 'queued' | 'running' | 'success' | 'failed'

export interface Deployment {
  id: number
  status: DeploymentStatus
  reason: string | null
  user: string | null
  runUrl: string | null
  message: string | null
  createdAt: string | null
  dispatchedAt: string | null
  startedAt: string | null
  finishedAt: string | null
}

export type PillTone = 'live' | 'busy' | 'failed'

export function publishPill(d: Pick<Deployment, 'status'> | null): { text: string; tone: PillTone } {
  switch (d?.status) {
    case 'running': return { text: 'Publishing…', tone: 'busy' }
    case 'queued': return { text: 'Queued', tone: 'busy' }
    case 'failed': return { text: 'Last publish failed', tone: 'failed' }
    default: return { text: 'Live', tone: 'live' }
  }
}

/** Poll fast while a build is in flight, slowly otherwise. */
export function publishPollMs(d: Pick<Deployment, 'status'> | null): number {
  return d?.status === 'queued' || d?.status === 'running' ? 10_000 : 60_000
}

export const isActiveStatus = (s: DeploymentStatus | undefined) => s === 'queued' || s === 'running'

/** True while any listed build is queued or running (the deployments page polls then). */
export function hasActiveDeployment(list: Pick<Deployment, 'status'>[]): boolean {
  return list.some((d) => isActiveStatus(d.status))
}

/**
 * "2 min 5 s" / "42 s": finished (or now, while running) minus started (else dispatched, else created).
 * Empty for a build that has not started or has unreadable timestamps.
 */
export function deploymentDuration(
  d: Pick<Deployment, 'status' | 'createdAt' | 'dispatchedAt' | 'startedAt' | 'finishedAt'>,
  now: number = Date.now(),
): string {
  if (d.status === 'queued') return ''
  const start = new Date(d.startedAt ?? d.dispatchedAt ?? d.createdAt ?? '').getTime()
  const end = d.finishedAt ? new Date(d.finishedAt).getTime() : d.status === 'running' ? now : Number.NaN
  if (Number.isNaN(start) || Number.isNaN(end) || end < start) return ''
  const s = Math.round((end - start) / 1000)
  const m = Math.floor(s / 60)
  return m ? `${m} min ${s % 60} s` : `${s} s`
}
