<script setup lang="ts">
import { STATUSES, type SubmissionDetail, type SubmissionStatus } from '~/types/submissions'
import { displayValue, leadEmail, replyHref, safeHttpUrl } from '~/utils/submission'
import { formatDateTime } from '~/utils/time'

useHead({ title: 'Submission · Hive Admin' })
const route = useRoute()
const id = Number(route.params.id)
const { api } = useApi()

const sub = ref<SubmissionDetail | null>(null)
const loading = ref(true)
const error = ref('')
const saved = ref('')
const notes = ref('')

onMounted(async () => {
  if (!Number.isInteger(id) || id < 1) {
    error.value = 'This submission does not exist.'
    loading.value = false
    return
  }
  try {
    sub.value = (await api<{ data: SubmissionDetail }>(`/v1/submissions/${id}`)).data
    notes.value = sub.value.notes ?? ''
  } catch (err) {
    error.value = errorStatus(err) === 404 ? 'This submission does not exist (it may have been deleted).' : apiErrorMessage(err)
  } finally {
    loading.value = false
  }
})

/** Labelled fields in form order first, then anything else the visitor sent. */
const rows = computed(() => {
  const s = sub.value
  if (!s) return []
  const labels = s.fieldLabels ?? {}
  const data = s.data ?? {}
  const keys = [...Object.keys(labels).filter((k) => k in data), ...Object.keys(data).filter((k) => !(k in labels))]
  return keys.map((k) => ({ key: k, label: labels[k] ?? k, value: displayValue(data[k]) }))
})
const pageUrl = computed(() => safeHttpUrl(sub.value?.page))
const mailto = computed(() => (sub.value ? replyHref(leadEmail(sub.value), 'Re: your message to Hive Ecommerce') : null))

async function patch(body: { status?: SubmissionStatus; notes?: string | null }, msg: string) {
  error.value = ''
  saved.value = ''
  try {
    const res = await api<{ data: SubmissionDetail }>(`/v1/submissions/${id}`, { method: 'PATCH', body })
    if (sub.value) Object.assign(sub.value, { status: res.data.status, notes: res.data.notes })
    saved.value = msg
  } catch (err) {
    error.value = apiErrorMessage(err)
  }
}
function setStatus(s: string) {
  if (sub.value && s !== sub.value.status) patch({ status: s as SubmissionStatus }, 'Status saved.')
}
function saveNotes() {
  const v = notes.value.trim() === '' ? null : notes.value
  if (sub.value && v !== (sub.value.notes ?? null)) patch({ notes: v }, 'Notes saved.')
}

const dialog = ref<HTMLDialogElement | null>(null)
const deleting = ref(false)
async function remove() {
  deleting.value = true
  try {
    await api(`/v1/submissions/${id}`, { method: 'DELETE' })
    dialog.value?.close()
    await navigateTo('/submissions')
  } catch (err) {
    error.value = apiErrorMessage(err)
    dialog.value?.close()
  } finally {
    deleting.value = false
  }
}
</script>

<template>
  <div>
    <NuxtLink to="/submissions" class="text-slate text-sm hover:text-navy">← Submissions</NuxtLink>
    <p v-if="loading" class="text-slate mt-6">Loading…</p>
    <p v-else-if="!sub" role="alert" class="hx-alert mt-6">{{ error }}</p>

    <template v-else>
      <div class="mt-2 flex flex-wrap items-end gap-3">
        <h1 class="hx-h1">Submission #{{ sub.id }}</h1>
        <StatusPill :status="sub.status" />
      </div>
      <p class="text-slate mt-2 text-sm">
        {{ sub.form }} form<template v-if="sub.formVersion"> (v{{ sub.formVersion }})</template> · received {{ formatDateTime(sub.createdAt) }}
      </p>

      <p v-if="error" role="alert" class="hx-alert mt-4">{{ error }}</p>
      <p v-if="saved" role="status" class="hx-note mt-4">{{ saved }}</p>

      <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <section class="hx-card p-5" aria-labelledby="fields-h">
          <h2 id="fields-h" class="hx-h2">Fields</h2>
          <dl class="mt-4 divide-y divide-[var(--color-line)]">
            <div v-for="r in rows" :key="r.key" class="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
              <dt class="text-slate text-sm font-medium">{{ r.label }}</dt>
              <dd class="text-navy whitespace-pre-wrap break-words">{{ r.value || '—' }}</dd>
            </div>
            <div class="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
              <dt class="text-slate text-sm font-medium">Page</dt>
              <dd class="break-all">
                <a v-if="pageUrl" :href="pageUrl" target="_blank" rel="noopener noreferrer nofollow" class="text-navy underline underline-offset-2">{{ sub.page }}</a>
                <span v-else>{{ sub.page || '—' }}</span>
              </dd>
            </div>
          </dl>
        </section>

        <aside class="space-y-4">
          <div class="hx-card space-y-4 p-5">
            <div>
              <label for="d-status" class="hx-label">Status</label>
              <select id="d-status" class="hx-input capitalize" :value="sub.status" @change="setStatus(($event.target as HTMLSelectElement).value)">
                <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
              </select>
            </div>
            <div>
              <label for="d-notes" class="hx-label">Notes</label>
              <textarea id="d-notes" v-model="notes" rows="5" maxlength="5000" class="hx-input" aria-describedby="d-notes-h" @blur="saveNotes" />
              <p id="d-notes-h" class="text-slate mt-1 text-xs">Internal only. Saved when you leave the box.</p>
            </div>
          </div>
          <div class="flex flex-wrap gap-2">
            <a v-if="mailto" :href="mailto" class="hx-btn">Reply by email</a>
            <button type="button" class="hx-btn-ghost text-danger" @click="dialog?.showModal()">Delete</button>
          </div>
        </aside>
      </div>

      <dialog ref="dialog" class="hx-dialog" aria-labelledby="del-title">
        <div class="p-6">
          <h2 id="del-title" class="hx-h2">Delete this submission?</h2>
          <p class="text-slate mt-2 text-sm">It is removed permanently, including from exports. This cannot be undone.</p>
          <div class="mt-6 flex justify-end gap-2">
            <button type="button" class="hx-btn-ghost" @click="dialog?.close()">Cancel</button>
            <button type="button" class="hx-btn-danger" :disabled="deleting" @click="remove">{{ deleting ? 'Deleting…' : 'Delete' }}</button>
          </div>
        </div>
      </dialog>
    </template>
  </div>
</template>
