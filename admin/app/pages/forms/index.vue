<script setup lang="ts">
import type { FormSummary } from '~/types/forms'
import { relativeTime } from '~/utils/time'

useHead({ title: 'Forms · Hive Admin' })
const { api } = useApi()

const forms = ref<FormSummary[]>([])
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    forms.value = await api<FormSummary[]>('/v1/forms')
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    loading.value = false
  }
})

// New form: POST /v1/forms {key, title}; the API creates a draft with the locked email + consent fields.
const dialog = ref<HTMLDialogElement | null>(null)
const title = ref('')
const key = ref('')
const keyTouched = ref(false)
const createError = ref('')
const creating = ref(false)
const slug = (s: string) => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
watch(title, (t) => { if (!keyTouched.value) key.value = slug(t) })
const keyValid = computed(() => /^[a-z0-9][a-z0-9-]{0,59}$/.test(key.value))

function openCreate() {
  title.value = ''
  key.value = ''
  keyTouched.value = false
  createError.value = ''
  dialog.value?.showModal()
}
async function create() {
  if (creating.value || !title.value.trim() || !keyValid.value) return
  creating.value = true
  createError.value = ''
  try {
    await api('/v1/forms', { method: 'POST', body: { key: key.value, title: title.value.trim() } })
    dialog.value?.close()
    await navigateTo(`/forms/${key.value}`)
  } catch (err) {
    createError.value = apiErrorMessage(err)
  } finally {
    creating.value = false
  }
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="hx-eyebrow">Content</p>
        <h1 class="hx-h1 mt-2">Forms</h1>
      </div>
      <button type="button" class="hx-btn" @click="openCreate">New form</button>
    </div>

    <p v-if="error" role="alert" class="hx-alert mt-6">{{ error }}</p>
    <p v-else-if="loading" class="text-slate mt-6">Loading…</p>
    <ul v-else class="mt-6 grid gap-3 sm:grid-cols-2">
      <li v-if="!forms.length" class="text-slate">No forms yet.</li>
      <li v-for="f in forms" :key="f.key">
        <NuxtLink :to="`/forms/${f.key}`" class="hx-card block p-5 transition-shadow hover:shadow-[0_0_0_2px_var(--color-leaf)]">
          <span class="flex items-center justify-between gap-2">
            <span class="text-navy font-semibold">{{ f.title }}</span>
            <span v-if="f.hasDraft" class="hx-chip hx-dot text-amber !py-0.5 !text-xs"><span class="text-navy">Draft</span></span>
          </span>
          <span class="text-slate mt-1 block text-xs">
            <span class="font-mono">{{ f.key }}</span>
            · {{ f.publishedAt ? `published ${relativeTime(f.publishedAt)}` : 'not published' }}
            <template v-if="f.hasDraft && f.updatedBy"> · draft by {{ f.updatedBy }}</template>
          </span>
        </NuxtLink>
      </li>
    </ul>

    <dialog ref="dialog" class="hx-dialog" aria-labelledby="new-form-title">
      <form class="space-y-4 p-6" novalidate @submit.prevent="create">
        <h2 id="new-form-title" class="hx-h2">New form</h2>
        <div>
          <label for="nf-title" class="hx-label">Form title</label>
          <input id="nf-title" v-model="title" class="hx-input" maxlength="120" required>
        </div>
        <div>
          <label for="nf-key" class="hx-label">Key</label>
          <input id="nf-key" v-model="key" class="hx-input font-mono !text-sm" maxlength="60" spellcheck="false" :aria-invalid="!!key && !keyValid" aria-describedby="nf-key-h" @input="keyTouched = true">
          <p id="nf-key-h" class="text-slate mt-1 text-xs">Lowercase letters, numbers and dashes. The site and the API use it; it cannot change later.</p>
        </div>
        <p v-if="createError" role="alert" class="hx-alert">{{ createError }}</p>
        <div class="flex justify-end gap-2">
          <button type="button" class="hx-btn-ghost" @click="dialog?.close()">Cancel</button>
          <button type="submit" class="hx-btn" :disabled="creating || !title.trim() || !keyValid">{{ creating ? 'Creating…' : 'Create form' }}</button>
        </div>
      </form>
    </dialog>
  </div>
</template>
