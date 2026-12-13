<script setup lang="ts">
import type { FormSummary } from '~/types/forms'
import { STATUSES, type Paginated, type Submission } from '~/types/submissions'
import { cleanQuery, leadEmail, leadName } from '~/utils/submission'
import { formatDateTime } from '~/utils/time'

useHead({ title: 'Submissions · Hive Admin' })
const route = useRoute()
const router = useRouter()
const { api } = useApi()

// Filters live in the URL so reload / back keep them.
const FILTERS = ['form', 'status', 'from', 'to', 'q'] as const
type Filters = Record<(typeof FILTERS)[number], string>
const str = (v: unknown) => (typeof v === 'string' ? v : Array.isArray(v) && typeof v[0] === 'string' ? v[0] : '')
const filters = computed<Filters>(() => Object.fromEntries(FILTERS.map((k) => [k, str(route.query[k])])) as Filters)
const page = computed(() => Math.max(1, Number.parseInt(str(route.query.page), 10) || 1))

function setFilter(k: keyof Filters, v: string) {
  router.replace({ query: cleanQuery({ ...route.query, [k]: v, page: '' }) })
}

// Search: debounced 300 ms before it reaches the URL (and the API).
const search = ref(filters.value.q)
let debounce: ReturnType<typeof setTimeout> | undefined
watch(search, (v) => {
  clearTimeout(debounce)
  // Skip when the box is only echoing the URL (back/forward): setFilter would reset the page.
  debounce = setTimeout(() => { if (v.trim() !== filters.value.q) setFilter('q', v.trim()) }, 300)
})
watch(() => filters.value.q, (q) => { if (q !== search.value.trim()) search.value = q })
onBeforeUnmount(() => clearTimeout(debounce))

const forms = ref<FormSummary[]>([])
const result = ref<Paginated<Submission> | null>(null)
const loading = ref(false)
const error = ref('')
const selected = ref<(string | number)[]>([])
let seq = 0

async function load() {
  const mine = ++seq
  loading.value = true
  error.value = ''
  try {
    const res = await api<Paginated<Submission>>('/v1/submissions', { query: cleanQuery({ ...filters.value, page: page.value > 1 ? String(page.value) : '' }) })
    if (mine !== seq) return // a newer filter change already answered
    result.value = res
    selected.value = selected.value.filter((id) => res.data.some((r) => r.id === id))
  } catch (err) {
    if (mine === seq) error.value = apiErrorMessage(err)
  } finally {
    if (mine === seq) loading.value = false
  }
}
watch(() => route.query, load, { immediate: true })
onMounted(async () => {
  try { forms.value = await api<FormSummary[]>('/v1/forms') } catch { /* filter just lists none */ }
})

const formTitle = (key: string) => forms.value.find((f) => f.key === key)?.title ?? key
const rows = computed(() => result.value?.data ?? [])
const meta = computed(() => result.value?.meta)
const columns = [
  { key: 'createdAt', label: 'Received', class: 'whitespace-nowrap' },
  { key: 'form', label: 'Form' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'status', label: 'Status' },
]

function goPage(n: number) {
  router.replace({ query: cleanQuery({ ...route.query, page: n > 1 ? String(n) : '' }) })
}

// Bulk status change (one PATCH per row; the API has no bulk endpoint).
const bulkStatus = ref('')
const bulkBusy = ref(false)
async function applyBulk() {
  if (!bulkStatus.value || !selected.value.length) return
  bulkBusy.value = true
  error.value = ''
  try {
    const ids = [...selected.value]
    const results = await Promise.allSettled(ids.map((id) => api(`/v1/submissions/${id}`, { method: 'PATCH', body: { status: bulkStatus.value } })))
    const failedIds = ids.filter((_, i) => results[i]!.status === 'rejected')
    // Failed rows stay selected so Apply can simply be pressed again.
    selected.value = failedIds
    if (failedIds.length) {
      const n = failedIds.length
      error.value = `${n} submission${n === 1 ? '' : 's'} could not be updated. ${n === 1 ? 'It is' : 'They are'} still selected.`
    } else {
      bulkStatus.value = ''
    }
    const message = error.value
    await load()
    error.value ||= message
  } finally {
    bulkBusy.value = false
  }
}

// CSV export through the authenticated session: fetch with credentials → blob → object URL.
// (A bare link would work for GET, but this keeps 401/2FA handling and the error message in-app.)
const exporting = ref(false)
async function exportCsv() {
  exporting.value = true
  error.value = ''
  try {
    const blob = await api<Blob>('/v1/submissions/export.csv', { query: cleanQuery({ ...filters.value }), responseType: 'blob' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `submissions-${new Date().toISOString().slice(0, 10)}.csv`
    document.body.appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  } catch (err) {
    error.value = apiErrorMessage(err, 'The export failed. Please try again.')
  } finally {
    exporting.value = false
  }
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="hx-eyebrow">Leads</p>
        <h1 class="hx-h1 mt-2">Submissions</h1>
      </div>
      <button type="button" class="hx-btn-ghost" :disabled="exporting" @click="exportCsv">{{ exporting ? 'Exporting…' : 'Export CSV' }}</button>
    </div>

    <form class="hx-card mt-6 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]" role="search" @submit.prevent>
      <div>
        <label for="s-q" class="hx-label">Search</label>
        <input id="s-q" v-model="search" type="search" class="hx-input" placeholder="Name, email, company, message">
      </div>
      <div>
        <label for="s-form" class="hx-label">Form</label>
        <select id="s-form" class="hx-input" :value="filters.form" @change="setFilter('form', ($event.target as HTMLSelectElement).value)">
          <option value="">All forms</option>
          <option v-for="f in forms" :key="f.key" :value="f.key">{{ f.title }}</option>
          <option v-if="filters.form && !forms.some((f) => f.key === filters.form)" :value="filters.form">{{ filters.form }}</option>
        </select>
      </div>
      <div>
        <label for="s-status" class="hx-label">Status</label>
        <select id="s-status" class="hx-input capitalize" :value="filters.status" @change="setFilter('status', ($event.target as HTMLSelectElement).value)">
          <option value="">Any status</option>
          <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
        </select>
      </div>
      <div>
        <label for="s-from" class="hx-label">From</label>
        <input id="s-from" type="date" class="hx-input" :value="filters.from" @change="setFilter('from', ($event.target as HTMLInputElement).value)">
      </div>
      <div>
        <label for="s-to" class="hx-label">To</label>
        <input id="s-to" type="date" class="hx-input" :value="filters.to" @change="setFilter('to', ($event.target as HTMLInputElement).value)">
      </div>
    </form>

    <div class="mt-4 flex flex-wrap items-center gap-2 text-sm">
      <span class="text-slate">{{ selected.length ? `${selected.length} selected` : meta ? `${meta.total} submission${meta.total === 1 ? '' : 's'}` : '' }}</span>
      <template v-if="selected.length">
        <select v-model="bulkStatus" class="hx-input !w-auto !py-1.5 capitalize" aria-label="Set status of selected">
          <option value="" disabled>Set status…</option>
          <option v-for="s in STATUSES" :key="s" :value="s">{{ s }}</option>
        </select>
        <button type="button" class="hx-btn !py-1.5" :disabled="!bulkStatus || bulkBusy" @click="applyBulk">Apply</button>
      </template>
    </div>

    <p v-if="error" role="alert" class="hx-alert mt-3">{{ error }}</p>

    <DataTable v-model:selected="selected" class="mt-3" :columns="columns" :rows="rows" selectable :loading="loading" caption="Submissions" empty="No submissions match these filters.">
      <template #cell-createdAt="{ row }"><span class="text-slate">{{ formatDateTime(row.createdAt) }}</span></template>
      <template #cell-form="{ row }">{{ formTitle(row.form) }}</template>
      <template #cell-name="{ row }"><span class="block max-w-48 truncate">{{ leadName(row) }}</span></template>
      <template #cell-email="{ row }">
        <NuxtLink :to="`/submissions/${row.id}`" class="text-navy font-medium underline-offset-2 hover:underline">{{ leadEmail(row) || `#${row.id}` }}</NuxtLink>
      </template>
      <template #cell-status="{ row }"><StatusPill :status="row.status" /></template>
    </DataTable>

    <nav v-if="meta && meta.last_page > 1" class="mt-4 flex items-center justify-end gap-2 text-sm" aria-label="Pagination">
      <button type="button" class="hx-btn-ghost" :disabled="page <= 1 || loading" @click="goPage(page - 1)">Previous</button>
      <span class="text-slate">Page {{ meta.current_page }} of {{ meta.last_page }}</span>
      <button type="button" class="hx-btn-ghost" :disabled="page >= meta.last_page || loading" @click="goPage(page + 1)">Next</button>
    </nav>
  </div>
</template>
