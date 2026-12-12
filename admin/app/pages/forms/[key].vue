<script setup lang="ts">
import type { AdminFormConfig, FormField } from '~/types/forms'
import { fieldErrorsAt, fieldId, isLocked, newField, removeStep as withoutStep, validateConfig, withFieldIds } from '~/utils/formRules'

const route = useRoute()
const key = String(route.params.key)
const auth = useAuth()
const { api } = useApi()
const nudge = usePublishNudge()

useHead({ title: 'Edit form · Hive Admin' })

const res = useDraftResource<AdminFormConfig>(`/v1/forms/${encodeURIComponent(key)}`, { draftType: 'form', draftKey: key })
const cfg = res.editable

const loading = ref(true)
const loadError = ref('')
const busy = ref(false)
const error = ref('')
const notice = ref('')
const serverErrors = ref<Record<string, string>>({})
/** Client id (FIELD_ID) of the field in the editor: stable while its name is being typed. */
const selected = ref<string | null>(null)

// Every field gets a client id; copies from the server reuse ids by name. `origin` is the name each
// field had in the latest server copy (load, save, publish, discard, restore all replace the array
// with id-less server fields). A field is name-locked when that server name is in the published
// config, however the field was created; fields added since then have no origin and stay editable.
const origin = new Map<string, string>()
watch(() => cfg.value?.fields, (fields, previous) => {
  if (!fields) return
  const fromServer = fields.some((f) => !fieldId(f))
  withFieldIds(fields, previous ?? [])
  if (fromServer) {
    origin.clear()
    for (const f of fields) origin.set(fieldId(f), f.name)
  }
}, { immediate: true, flush: 'sync' })

onMounted(async () => {
  try {
    await res.load()
    selected.value = cfg.value?.fields[0] ? fieldId(cfg.value.fields[0]) : null
  } catch (err) {
    loadError.value = errorStatus(err) === 404 ? 'This form does not exist.' : apiErrorMessage(err)
  } finally {
    loading.value = false
  }
})

// Fields keep their name once published: stored submissions are keyed by it.
const publishedNames = computed(() => (res.published.value?.fields ?? []).map((f) => f.name))
const selectedIndex = computed(() => cfg.value?.fields.findIndex((f) => fieldId(f) === selected.value) ?? -1)
const selectedField = computed(() => (selectedIndex.value >= 0 ? cfg.value!.fields[selectedIndex.value]! : null))

const clientErrors = computed(() => (cfg.value ? validateConfig(cfg.value) : {}))
/** Client errors win (they track the current value); server 422s fill in the rest. */
const errorFor = (path: string) => clientErrors.value[path] ?? serverErrors.value[path] ?? ''
const invalidIds = computed(() => {
  const all = { ...serverErrors.value, ...clientErrors.value }
  return (cfg.value?.fields ?? []).filter((_, i) => Object.keys(all).some((k) => k.startsWith(`fields.${i}.`))).map(fieldId)
})
const nameLocked = (f: FormField) => {
  const from = origin.get(fieldId(f))
  return from !== undefined && publishedNames.value.includes(from)
}

function setFields(fields: FormField[]) {
  if (cfg.value) cfg.value.fields = fields
}
function updateField(i: number, next: FormField) {
  if (!cfg.value) return
  cfg.value.fields.splice(i, 1, next) // `next` is a spread of the old field, so it keeps its client id
}
function addField() {
  if (!cfg.value) return
  const fields = cfg.value.fields
  const step = selectedField.value?.step ?? cfg.value.steps.length
  const f = withFieldIds([newField(step, fields.map((x) => x.name))])[0]!
  // after the selected field, else before the consent box that closes the step, else at the end
  let at = selectedIndex.value >= 0 && !(selectedField.value && isLocked(selectedField.value) && selectedField.value.type === 'checkbox') ? selectedIndex.value + 1 : -1
  if (at < 0) {
    const consent = fields.findIndex((x) => isLocked(x) && x.type === 'checkbox' && x.step === step)
    at = consent >= 0 ? consent : fields.length
  }
  fields.splice(at, 0, f)
  selected.value = fieldId(f)
}
function deleteField(i: number) {
  if (!cfg.value || isLocked(cfg.value.fields[i]!)) return
  cfg.value.fields.splice(i, 1)
  const next = cfg.value.fields[Math.min(i, cfg.value.fields.length - 1)]
  selected.value = next ? fieldId(next) : null
}

// Steps
function addStep() {
  cfg.value?.steps.push({ title: `Step ${(cfg.value?.steps.length ?? 0) + 1}` })
}
function removeStep(i: number) {
  if (!cfg.value) return
  const next = withoutStep(cfg.value, i) // fields of the removed step go to the previous step (or step 1)
  cfg.value.steps = next.steps
  cfg.value.fields = next.fields
}

// Notify emails as one-per-line text
const emailsText = computed({
  get: () => (cfg.value?.notifyEmails ?? []).join('\n'),
  set: (v: string) => { if (cfg.value) cfg.value.notifyEmails = v.split(/[\n,]+/).map((s) => s.trim()).filter(Boolean) },
})

// Notification channels: admins pick from the list; editors see the selection read-only.
const channels = ref<{ id: number; name: string; type: string; enabled: boolean }[]>([])
onMounted(async () => {
  if (!auth.isAdmin.value) return
  try {
    // GET /v1/notification-channels answers { data: [...] }.
    channels.value = (await api<{ data: typeof channels.value }>('/v1/notification-channels')).data.map(({ id, name, type, enabled }) => ({ id, name, type, enabled }))
  } catch { /* the list just stays empty */ }
})
function toggleChannel(id: number, on: boolean) {
  if (!cfg.value) return
  const set = new Set(cfg.value.notifyChannels)
  if (on) set.add(id)
  else set.delete(id)
  cfg.value.notifyChannels = [...set]
}

function firstInvalid(errors: Record<string, string>) {
  const m = Object.keys(errors).map((k) => /^fields\.(\d+)\./.exec(k)).find(Boolean)
  const f = m ? cfg.value?.fields[Number(m[1])] : undefined
  if (f) selected.value = fieldId(f)
}

async function save(): Promise<boolean> {
  if (!cfg.value) return false
  error.value = ''
  notice.value = ''
  if (Object.keys(clientErrors.value).length) {
    error.value = 'Some settings need attention: see the highlighted fields.'
    firstInvalid(clientErrors.value)
    return false
  }
  serverErrors.value = {}
  try {
    await res.saveDraft(cfg.value)
    return true
  } catch (err) {
    const fe = fieldErrors(err)
    serverErrors.value = fe
    error.value = Object.keys(fe).some((k) => k.startsWith('fields.')) ? 'Some fields need attention: see the highlighted fields.' : apiErrorMessage(err)
    firstInvalid(fe)
    return false
  }
}

async function onSave() {
  busy.value = true
  try { await save() } finally { busy.value = false }
}

async function onPublish() {
  busy.value = true
  try {
    if (res.dirty.value && !(await save())) return
    const out = await res.publish<{ message?: string }>()
    notice.value = out?.message ?? 'Published. The site is rebuilding; the change is live in a few minutes.'
    nudge.value++
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    busy.value = false
  }
}

async function onDiscard() {
  error.value = ''
  notice.value = ''
  busy.value = true
  try {
    if (res.draft.value) await res.discard()
    else cfg.value = JSON.parse(JSON.stringify(res.published.value))
    serverErrors.value = {}
    if (!cfg.value?.fields.some((f) => fieldId(f) === selected.value)) selected.value = cfg.value?.fields[0] ? fieldId(cfg.value.fields[0]) : null
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    busy.value = false
  }
}

// Custom (non-built-in) forms can be deleted outright: DELETE /v1/forms/{key}.
const canDelete = computed(() => res.resource.value?.builtIn === false)
const deleteDialog = ref<HTMLDialogElement | null>(null)
const deleting = ref(false)
async function deleteForm() {
  deleting.value = true
  error.value = ''
  try {
    await api(`/v1/forms/${encodeURIComponent(key)}`, { method: 'DELETE' })
    deleteDialog.value?.close()
    res.allowLeave()
    await navigateTo('/forms')
  } catch (err) {
    deleteDialog.value?.close()
    error.value = apiErrorMessage(err)
  } finally {
    deleting.value = false
  }
}

async function onRestore(id: number) {
  error.value = ''
  busy.value = true
  try {
    await res.restore(id)
    notice.value = 'Revision restored into the draft. Publish to make it live.'
    serverErrors.value = {}
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div>
    <NuxtLink to="/forms" class="text-slate text-sm hover:text-navy">← Forms</NuxtLink>
    <p v-if="loading" class="text-slate mt-6">Loading…</p>
    <p v-else-if="loadError" role="alert" class="hx-alert mt-6">{{ loadError }}</p>

    <template v-else-if="cfg">
      <div class="mt-2 flex flex-wrap items-end gap-3">
        <h1 class="hx-h1">{{ cfg.title || key }}</h1>
        <span class="hx-chip font-mono !text-xs">{{ key }}</span>
        <span v-if="res.resource.value?.publishedVersion" class="text-slate text-sm">v{{ res.resource.value.publishedVersion }} live</span>
        <button v-if="canDelete" type="button" class="hx-btn-ghost text-danger ml-auto" @click="deleteDialog?.showModal()">Delete form</button>
      </div>

      <div class="mt-5">
        <DraftBar
          :published-at="res.resource.value?.publishedAt ?? null"
          :draft-info="res.draftInfo.value"
          :dirty="res.dirty.value"
          :busy="busy"
          :revisions="res.resource.value?.revisions ?? []"
          :has-published="!!res.published.value"
          @save="onSave"
          @publish="onPublish"
          @discard="onDiscard"
          @restore="onRestore"
        />
        <p v-if="error" role="alert" class="hx-alert mt-3">{{ error }}</p>
        <p v-if="notice" role="status" class="hx-note mt-3">{{ notice }}</p>
      </div>

      <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <section aria-labelledby="fields-title">
          <div class="mb-3 flex items-center justify-between">
            <h2 id="fields-title" class="hx-h2">Fields</h2>
            <button type="button" class="hx-btn-ghost" :disabled="cfg.fields.length >= 40" @click="addField">Add field</button>
          </div>
          <FieldList :fields="cfg.fields" :steps="cfg.steps" :selected="selected" :invalid="invalidIds" @update:fields="setFields" @select="selected = $event" />
        </section>

        <section class="hx-card p-5" aria-label="Field settings">
          <FieldEditor
            v-if="selectedField"
            :key="selected ?? ''"
            :model-value="selectedField"
            :step-count="cfg.steps.length"
            :name-locked="nameLocked(selectedField)"
            :other-names="cfg.fields.filter((_, j) => j !== selectedIndex).map((f) => f.name)"
            :server-errors="fieldErrorsAt(serverErrors, selectedIndex)"
            @update:model-value="updateField(selectedIndex, $event)"
            @delete="deleteField(selectedIndex)"
          />
          <p v-else class="text-slate text-sm">Pick a field to edit it.</p>
        </section>
      </div>

      <section class="hx-card mt-8 p-5" aria-labelledby="settings-title">
        <h2 id="settings-title" class="hx-h2">Form settings</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label for="f-title" class="hx-label">Form title</label>
            <input id="f-title" v-model="cfg.title" class="hx-input" :aria-invalid="!!errorFor('title')">
            <p v-if="errorFor('title')" class="text-danger mt-1 text-xs">{{ errorFor('title') }}</p>
          </div>
          <div>
            <label for="f-submit" class="hx-label">Submit button label</label>
            <input id="f-submit" v-model="cfg.submitLabel" class="hx-input" :aria-invalid="!!errorFor('submitLabel')">
            <p v-if="errorFor('submitLabel')" class="text-danger mt-1 text-xs">{{ errorFor('submitLabel') }}</p>
          </div>
          <div class="sm:col-span-2">
            <label for="f-success" class="hx-label">Success message</label>
            <textarea id="f-success" v-model="cfg.successMessage" rows="2" class="hx-input" :aria-invalid="!!errorFor('successMessage')" />
            <p v-if="errorFor('successMessage')" class="text-danger mt-1 text-xs">{{ errorFor('successMessage') }}</p>
          </div>
          <div class="sm:col-span-2">
            <label for="f-redirect" class="hx-label">Redirect after submit <span class="text-slate font-normal">(optional, a path on the site)</span></label>
            <input
              id="f-redirect" class="hx-input" placeholder="/thank-you" :value="cfg.redirect ?? ''" :aria-invalid="!!errorFor('redirect')"
              @input="cfg.redirect = ($event.target as HTMLInputElement).value.trim() || undefined"
            >
            <p v-if="errorFor('redirect')" class="text-danger mt-1 text-xs">{{ errorFor('redirect') }}</p>
          </div>
        </div>

        <fieldset class="mt-6">
          <legend class="hx-label">Steps</legend>
          <p v-if="errorFor('steps')" class="text-danger text-xs">{{ errorFor('steps') }}</p>
          <ol class="mt-2 space-y-2">
            <li v-for="(s, i) in cfg.steps" :key="i" class="grid items-start gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <div>
                <input v-model="s.title" class="hx-input" :aria-label="`Step ${i + 1} title`" :aria-invalid="!!errorFor(`steps.${i}.title`)">
                <p v-if="errorFor(`steps.${i}.title`)" class="text-danger mt-1 text-xs">{{ errorFor(`steps.${i}.title`) }}</p>
              </div>
              <div>
                <input
                  class="hx-input" :aria-label="`Step ${i + 1} button label`" placeholder="Button label (optional)" :value="s.submitLabel ?? ''"
                  :aria-invalid="!!errorFor(`steps.${i}.submitLabel`)" @input="s.submitLabel = ($event.target as HTMLInputElement).value || undefined"
                >
                <p v-if="errorFor(`steps.${i}.submitLabel`)" class="text-danger mt-1 text-xs">{{ errorFor(`steps.${i}.submitLabel`) }}</p>
              </div>
              <button type="button" class="hx-btn-ghost" :disabled="cfg.steps.length <= 1" :aria-label="`Remove step ${i + 1}`" @click="removeStep(i)">Remove</button>
            </li>
          </ol>
          <button type="button" class="hx-btn-ghost mt-2" :disabled="cfg.steps.length >= 10" @click="addStep">Add step</button>
        </fieldset>

        <fieldset class="mt-6">
          <legend class="hx-label">Notify channels</legend>
          <template v-if="auth.isAdmin.value">
            <p v-if="!channels.length" class="text-slate text-sm">No notification channels yet. Add them under Notifications.</p>
            <label v-for="c in channels" :key="c.id" class="mt-1 flex items-center gap-2 text-sm">
              <input type="checkbox" class="accent-[var(--color-leaf)]" :checked="cfg.notifyChannels.includes(c.id)" @change="toggleChannel(c.id, ($event.target as HTMLInputElement).checked)">
              {{ c.name }} <span class="text-slate text-xs">({{ c.type }}{{ c.enabled ? '' : ', off' }})</span>
            </label>
          </template>
          <p v-else class="text-slate text-sm">
            {{ cfg.notifyChannels.length ? `${cfg.notifyChannels.length} channel${cfg.notifyChannels.length === 1 ? '' : 's'} selected.` : 'No channels selected.' }}
            Only admins can change notification channels.
          </p>
        </fieldset>

        <div class="mt-6">
          <label for="f-emails" class="hx-label">Notify emails <span class="text-slate font-normal">(one per line)</span></label>
          <textarea id="f-emails" v-model.lazy="emailsText" rows="3" class="hx-input font-mono !text-sm" :aria-invalid="!!errorFor('notifyEmails')" />
          <p v-if="errorFor('notifyEmails')" class="text-danger mt-1 text-xs">{{ errorFor('notifyEmails') }}</p>
        </div>

        <fieldset class="mt-6">
          <legend class="hx-label">Auto-reply to the visitor</legend>
          <label class="flex items-center gap-2 text-sm">
            <input v-model="cfg.autoReply.enabled" type="checkbox" class="accent-[var(--color-leaf)]"> Send an automatic reply
          </label>
          <div v-if="cfg.autoReply.enabled" class="mt-3 space-y-3">
            <div>
              <label for="f-ar-subject" class="hx-label">Subject</label>
              <input id="f-ar-subject" v-model="cfg.autoReply.subject" class="hx-input" :aria-invalid="!!errorFor('autoReply.subject')">
              <p v-if="errorFor('autoReply.subject')" class="text-danger mt-1 text-xs">{{ errorFor('autoReply.subject') }}</p>
            </div>
            <div>
              <label for="f-ar-body" class="hx-label">Message</label>
              <textarea id="f-ar-body" v-model="cfg.autoReply.body" rows="5" class="hx-input" :aria-invalid="!!errorFor('autoReply.body')" />
              <p v-if="errorFor('autoReply.body')" class="text-danger mt-1 text-xs">{{ errorFor('autoReply.body') }}</p>
            </div>
          </div>
        </fieldset>
      </section>

      <dialog ref="deleteDialog" class="hx-dialog" aria-labelledby="delete-form-title">
        <div class="p-6">
          <h2 id="delete-form-title" class="hx-h2">Delete this form?</h2>
          <p class="text-slate mt-2 text-sm">The form, its draft and its revisions are removed. Submissions already received are kept. This cannot be undone.</p>
          <div class="mt-6 flex justify-end gap-2">
            <button type="button" class="hx-btn-ghost" @click="deleteDialog?.close()">Cancel</button>
            <button type="button" class="hx-btn-danger" :disabled="deleting" @click="deleteForm">{{ deleting ? 'Deleting…' : 'Delete form' }}</button>
          </div>
        </div>
      </dialog>
    </template>
    <p v-else role="alert" class="hx-alert mt-6">
      This form has no content to edit yet. <NuxtLink to="/forms" class="underline">Back to forms</NuxtLink>
    </p>
  </div>
</template>
