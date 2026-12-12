import { computed, getCurrentInstance, onBeforeUnmount, ref, shallowRef, type ComputedRef, type Ref } from 'vue'
import { onBeforeRouteLeave } from 'vue-router'
import type { DraftResource, PendingDraft } from '~/types/forms'
import { useApi } from './useApi'

export const LEAVE_MESSAGE = 'You have unsaved changes. Leave anyway?'

export interface DraftResourceOptions {
  /** Request body key for PUT {base}/draft. Forms send { config }. */
  bodyKey?: string
  /** Type and key of this item in GET /v1/drafts (for "Draft saved … by …"). */
  draftType?: string
  draftKey?: string
}

export interface DraftResourceState<T> {
  resource: Ref<DraftResource<T> | null>
  published: ComputedRef<T | null>
  draft: ComputedRef<T | null>
  /** Local working copy (draft, else published). Edit this; saveDraft sends it. */
  editable: Ref<T | null>
  /** Local edits not yet saved as a draft. */
  dirty: ComputedRef<boolean>
  /** Who saved the server draft and when (from GET /v1/drafts), or null without a draft. */
  draftInfo: ComputedRef<{ at: string | null; by: string | null } | null>
  load(): Promise<void>
  saveDraft(data: T): Promise<void>
  publish<R = DraftResource<T> & { deployment?: unknown; message?: string }>(): Promise<R>
  discard(): Promise<void>
  restore(revisionId: number): Promise<void>
  /** Skip the unsaved-changes prompt for the next navigation (e.g. after deleting the resource). */
  allowLeave(): void
}

const clone = <V>(v: V): V => (v == null ? v : JSON.parse(JSON.stringify(v)))
const snap = (v: unknown) => JSON.stringify(v ?? null)

/**
 * Draft/publish client for any HasDrafts resource (Task 4 endpoints):
 * GET {base}, PUT {base}/draft, DELETE {base}/draft, POST {base}/publish, POST {base}/revisions/{id}/restore.
 * Used inside a page it also guards navigation and tab close while there are unsaved edits.
 */
export function useDraftResource<T>(basePath: string, opts: DraftResourceOptions = {}): DraftResourceState<T> {
  const { api } = useApi()
  const bodyKey = opts.bodyKey ?? 'config'
  const draftType = opts.draftType ?? 'form'
  const draftKey = opts.draftKey ?? basePath.split('/').filter(Boolean).at(-1) ?? ''

  const resource = shallowRef<DraftResource<T> | null>(null)
  const editable = ref<T | null>(null) as Ref<T | null>
  const baseline = ref(snap(null))
  const pending = shallowRef<PendingDraft | null>(null)

  const published = computed(() => resource.value?.published ?? null)
  const draft = computed(() => resource.value?.draft ?? null)
  const dirty = computed(() => resource.value !== null && snap(editable.value) !== baseline.value)
  const draftInfo = computed(() => (draft.value ? { at: pending.value?.draftUpdatedAt ?? null, by: pending.value?.draftUpdatedBy ?? null } : null))

  function adopt(res: DraftResource<T>, keepLocal = false) {
    resource.value = res
    const server = clone(res.draft ?? res.published)
    baseline.value = snap(server)
    if (!keepLocal) editable.value = server
  }

  async function loadDraftInfo() {
    try {
      const list = await api<PendingDraft[]>('/v1/drafts')
      pending.value = list.find((d) => d.type === draftType && d.key === draftKey) ?? null
    } catch {
      pending.value = null // the bar falls back to "Draft saved" without a name
    }
  }

  async function load() {
    const [res] = await Promise.all([api<DraftResource<T>>(basePath), loadDraftInfo()])
    adopt(res)
  }

  async function saveDraft(data: T) {
    const sent = snap(data)
    const res = await api<DraftResource<T>>(`${basePath}/draft`, { method: 'PUT', body: { [bodyKey]: data } })
    // Edits made while the request was in flight stay local (and dirty); otherwise take the server's normalised copy.
    adopt(res, snap(editable.value) !== sent)
    await loadDraftInfo()
  }

  async function publish<R>() {
    const res = await api<R>(`${basePath}/publish`, { method: 'POST' })
    await load()
    return res
  }

  async function discard() {
    adopt(await api<DraftResource<T>>(`${basePath}/draft`, { method: 'DELETE' }))
    pending.value = null
  }

  async function restore(revisionId: number) {
    adopt(await api<DraftResource<T>>(`${basePath}/revisions/${revisionId}/restore`, { method: 'POST' }))
    await loadDraftInfo()
  }

  let leaveAllowed = false
  function allowLeave() { leaveAllowed = true }

  if (getCurrentInstance()) {
    onBeforeRouteLeave(() => (dirty.value && !leaveAllowed ? window.confirm(LEAVE_MESSAGE) : true))
    const onUnload = (e: BeforeUnloadEvent) => {
      if (!dirty.value || leaveAllowed) return
      e.preventDefault()
      e.returnValue = LEAVE_MESSAGE
    }
    window.addEventListener('beforeunload', onUnload)
    onBeforeUnmount(() => window.removeEventListener('beforeunload', onUnload))
  }

  return { resource, published, draft, editable, dirty, draftInfo, load, saveDraft, publish, discard, restore, allowLeave }
}
