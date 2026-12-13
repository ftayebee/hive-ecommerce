<script setup lang="ts">
import type { FormSummary } from '~/types/forms'
import { CHANNEL_EVENTS, TYPE_LABELS, channelTarget, type Channel } from '~/utils/channels'

definePageMeta({ adminOnly: true })
useHead({ title: 'Notifications · Hive Admin' })
const { api } = useApi()

const channels = ref<Channel[]>([])
const forms = ref<FormSummary[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const [res, f] = await Promise.all([
      api<{ data: Channel[] }>('/v1/notification-channels'),
      api<FormSummary[]>('/v1/forms').catch(() => [] as FormSummary[]),
    ])
    channels.value = res.data
    forms.value = f
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    loading.value = false
  }
})

const eventLabel = (e: string) => CHANNEL_EVENTS.find((x) => x.value === e)?.label ?? e
const formTitle = (k: string) => forms.value.find((f) => f.key === k)?.title ?? k

function replace(c: Channel) {
  const i = channels.value.findIndex((x) => x.id === c.id)
  if (i >= 0) channels.value.splice(i, 1, c)
  else channels.value.push(c)
  // Only one SMTP channel can be the default mailer: the API clears the others.
  if (c.is_default_mailer) channels.value.forEach((x) => { if (x.id !== c.id) x.is_default_mailer = false })
}

/* ── Create / edit dialog ─────────────────────────────────────────── */
const editDialog = ref<HTMLDialogElement | null>(null)
const editing = ref<Channel | null>(null)
const formKey = ref(0) // remounts ChannelForm with a fresh draft each time the dialog opens
function openForm(c: Channel | null) {
  editing.value = c
  formKey.value++
  editDialog.value?.showModal()
}
function saved(c: Channel) {
  replace(c)
  editDialog.value?.close()
}

/* ── Per-channel actions ──────────────────────────────────────────── */
const rowState = reactive<Record<number, { busy?: boolean; ok?: string; error?: string }>>({})
function stateOf(id: number) {
  if (!rowState[id]) rowState[id] = {}
  return rowState[id] // read back through the reactive proxy so writes re-render
}

async function setEnabled(c: Channel, el: HTMLInputElement) {
  const on = el.checked
  const s = stateOf(c.id)
  s.ok = s.error = ''
  s.busy = true
  try {
    const res = await api<{ data: Channel }>(`/v1/notification-channels/${c.id}`, { method: 'PATCH', body: { enabled: on } })
    replace(res.data)
  } catch (err) {
    s.error = apiErrorMessage(err)
    el.checked = c.enabled // the switch shows what is stored
  } finally {
    s.busy = false
  }
}

async function sendTest(c: Channel) {
  const s = stateOf(c.id)
  s.ok = s.error = ''
  s.busy = true
  try {
    await api(`/v1/notification-channels/${c.id}/test`, { method: 'POST' })
    s.ok = 'Test sent'
  } catch (err) {
    // 422 {ok:false, message}: the driver's error, already redacted by the API.
    s.error = apiErrorMessage(err, 'The test could not be sent.')
  } finally {
    s.busy = false
  }
}

const deleteDialog = ref<HTMLDialogElement | null>(null)
const deleting = ref<Channel | null>(null)
const deleteError = ref('')
const deleteBusy = ref(false)
function askDelete(c: Channel) {
  deleting.value = c
  deleteError.value = ''
  deleteDialog.value?.showModal()
}
async function confirmDelete() {
  const c = deleting.value
  if (!c || deleteBusy.value) return
  deleteBusy.value = true
  deleteError.value = ''
  try {
    await api(`/v1/notification-channels/${c.id}`, { method: 'DELETE' })
    channels.value = channels.value.filter((x) => x.id !== c.id)
    deleteDialog.value?.close()
  } catch (err) {
    deleteError.value = apiErrorMessage(err)
  } finally {
    deleteBusy.value = false
  }
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="hx-eyebrow">Settings</p>
        <h1 class="hx-h1 mt-2">Notifications</h1>
        <p class="text-slate mt-1 text-sm">Where new leads and site publish results are sent.</p>
      </div>
      <button type="button" class="hx-btn" @click="openForm(null)">Add channel</button>
    </div>

    <p v-if="error" role="alert" class="hx-alert mt-6">{{ error }}</p>
    <p v-else-if="loading" class="text-slate mt-6">Loading…</p>
    <p v-else-if="!channels.length" class="text-slate mt-6">No channels yet. Without one, new submissions are only stored, not sent anywhere.</p>

    <div class="mt-6 grid gap-3">
      <article v-for="c in channels" :key="c.id" class="hx-card p-5" :aria-labelledby="`ch-${c.id}-name`">
        <div class="flex flex-wrap items-start gap-4">
          <span class="bg-cream text-navy grid size-10 shrink-0 place-items-center rounded-xl" :title="TYPE_LABELS[c.type]" aria-hidden="true">
            <svg v-if="c.type === 'smtp'" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 7 8.5-7" /></svg>
            <svg v-else-if="c.type === 'slack'" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 3v8M15 13v8M3 15h8M13 9h8" /><circle cx="9" cy="15" r="1" /><circle cx="15" cy="9" r="1" /></svg>
            <svg v-else-if="c.type === 'telegram'" viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M21 4 3 11l6 2 2 6 3-4 5 4 2-15Z" /><path d="m9 13 8-6" /></svg>
            <svg v-else viewBox="0 0 24 24" class="size-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1" /><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1" /></svg>
          </span>
          <div class="min-w-0 flex-1">
            <h2 :id="`ch-${c.id}-name`" class="text-navy font-semibold">{{ c.name }}</h2>
            <p class="text-slate text-xs">
              {{ TYPE_LABELS[c.type] }}<template v-if="channelTarget(c)"> · {{ channelTarget(c) }}</template>
              <span v-if="c.is_default_mailer" class="hx-chip text-leaf ml-2 !py-0 !text-xs">Default mailer</span>
            </p>
            <p class="mt-2 flex flex-wrap gap-1.5 text-xs">
              <span v-for="e in c.events" :key="e" class="hx-chip !py-0.5 !text-xs">{{ eventLabel(e) }}</span>
              <span v-if="!c.events.length" class="text-amber">No events selected</span>
            </p>
            <p class="text-slate mt-2 text-xs">Submissions from: {{ c.forms === null ? 'all forms' : c.forms.length ? c.forms.map(formTitle).join(', ') : 'no forms' }}</p>
          </div>
          <label class="flex items-center gap-2 text-sm">
            <input
              type="checkbox" role="switch" :checked="c.enabled" :disabled="rowState[c.id]?.busy"
              class="bg-line checked:bg-leaf relative h-5 w-9 cursor-pointer appearance-none rounded-full transition-colors before:absolute before:top-0.5 before:left-0.5 before:size-4 before:rounded-full before:bg-white before:shadow before:transition-transform before:content-[''] checked:before:translate-x-4"
              @change="setEnabled(c, $event.target as HTMLInputElement)"
            >
            Enabled
          </label>
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-2">
          <button type="button" class="hx-btn-ghost !py-1.5" @click="openForm(c)">Edit</button>
          <button type="button" class="hx-btn-ghost !py-1.5" :disabled="rowState[c.id]?.busy" @click="sendTest(c)">Send test</button>
          <button type="button" class="hx-btn-ghost !py-1.5 text-danger" @click="askDelete(c)">Delete</button>
          <p v-if="rowState[c.id]?.ok" role="status" class="text-leaf text-sm font-medium">{{ rowState[c.id]?.ok }}</p>
          <p v-if="rowState[c.id]?.error" role="alert" class="hx-alert !py-1.5">{{ rowState[c.id]?.error }}</p>
        </div>
      </article>
    </div>

    <dialog ref="editDialog" class="hx-dialog !max-w-[min(40rem,calc(100vw-2rem))]" aria-labelledby="channel-form-title">
      <div class="p-6">
        <h2 id="channel-form-title" class="hx-h2 mb-5">{{ editing ? `Edit ${editing.name}` : 'New channel' }}</h2>
        <ChannelForm :key="formKey" :channel="editing" :forms="forms" @saved="saved" @cancel="editDialog?.close()" />
      </div>
    </dialog>

    <dialog ref="deleteDialog" class="hx-dialog" aria-labelledby="delete-channel-title">
      <div class="p-6">
        <h2 id="delete-channel-title" class="hx-h2">Delete this channel?</h2>
        <p class="text-slate mt-2 text-sm">“{{ deleting?.name }}” stops receiving notifications and its settings are removed. This cannot be undone.</p>
        <p v-if="deleteError" role="alert" class="hx-alert mt-4">{{ deleteError }}</p>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="hx-btn-ghost" @click="deleteDialog?.close()">Cancel</button>
          <button type="button" class="hx-btn-danger" :disabled="deleteBusy" @click="confirmDelete">Delete channel</button>
        </div>
      </div>
    </dialog>
  </div>
</template>
