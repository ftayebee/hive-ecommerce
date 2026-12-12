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
