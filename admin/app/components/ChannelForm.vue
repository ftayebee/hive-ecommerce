<script setup lang="ts">
import type { FormSummary } from '~/types/forms'
import {
  CHANNEL_EVENTS, CHANNEL_TYPES, CONFIG_FIELDS, MASK, TYPE_LABELS,
  channelPayload, configError, draftFrom, emptyDraft, secretProblems,
  type Channel, type ChannelType,
} from '~/utils/channels'

/**
 * Create (no `channel`) or edit one notification channel, with the config fields of its type.
 * Secret inputs start with the API's mask ("••••" + last 4) and send it back unchanged unless the
 * user replaces the whole value; they are password inputs so the mask is never shown beyond itself.
 */
const props = defineProps<{ channel?: Channel | null; forms: FormSummary[] }>()
const emit = defineEmits<{ saved: [channel: Channel]; cancel: [] }>()

const { api } = useApi()
const editing = computed(() => !!props.channel)
const draft = ref(props.channel ? draftFrom(props.channel) : emptyDraft('smtp'))
const fields = computed(() => CONFIG_FIELDS[draft.value.type])
const errors = ref<Record<string, string>>({})
const formError = ref('')
const saving = ref(false)
const uid = useId()

function setType(t: ChannelType) {
  const keep = draft.value
  draft.value = { ...emptyDraft(t), name: keep.name, enabled: keep.enabled, events: keep.events, allForms: keep.allForms, forms: keep.forms }
  errors.value = {}
}

// Focusing a secret that still holds the mask selects it, so typing replaces the whole value.
function selectMask(e: FocusEvent) {
  const el = e.target as HTMLInputElement
  if (el.value.startsWith(MASK)) el.select()
}

function toggle(list: string[], value: string, on: boolean) {
  const i = list.indexOf(value)
  if (on && i < 0) list.push(value)
  if (!on && i >= 0) list.splice(i, 1)
}

const errorFor = (key: string) => configError(errors.value, key)

async function save() {
  if (saving.value) return
  formError.value = ''
  errors.value = secretProblems(draft.value, props.channel ?? undefined)
  if (!draft.value.name.trim()) errors.value.name = 'Give the channel a name.'
  if (Object.keys(errors.value).length) return
  saving.value = true
  try {
    const body = channelPayload(draft.value, props.channel ?? undefined)
    const res = props.channel
      ? await api<{ data: Channel }>(`/v1/notification-channels/${props.channel.id}`, { method: 'PATCH', body })
      : await api<{ data: Channel }>('/v1/notification-channels', { method: 'POST', body })
    emit('saved', res.data)
  } catch (err) {
    errors.value = fieldErrors(err)
    const shown = ['name', ...fields.value.map((f) => f.key)].some((k) => (k === 'name' ? errors.value.name : errorFor(k)))
    if (!shown) formError.value = apiErrorMessage(err)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <form class="space-y-5" novalidate @submit.prevent="save">
    <div class="grid gap-4 sm:grid-cols-2">
      <div>
        <label :for="`${uid}-type`" class="hx-label">Type</label>
        <select
          v-if="!editing" :id="`${uid}-type`" class="hx-input" :value="draft.type"
          @change="setType(($event.target as HTMLSelectElement).value as ChannelType)"
        >
          <option v-for="t in CHANNEL_TYPES" :key="t" :value="t">{{ TYPE_LABELS[t] }}</option>
        </select>
        <input v-else :id="`${uid}-type`" class="hx-input" :value="TYPE_LABELS[draft.type]" readonly>
      </div>
      <div>
        <label :for="`${uid}-name`" class="hx-label">Name</label>
        <input :id="`${uid}-name`" v-model="draft.name" class="hx-input" maxlength="120" :aria-invalid="!!errors.name" :aria-describedby="errors.name ? `${uid}-name-e` : undefined">
        <p v-if="errors.name" :id="`${uid}-name-e`" class="text-danger mt-1 text-xs">{{ errors.name }}</p>
      </div>
    </div>

    <fieldset class="grid gap-4 sm:grid-cols-2">
      <legend class="sr-only">{{ TYPE_LABELS[draft.type] }} settings</legend>
      <div v-for="f in fields" :key="`${draft.type}-${f.key}`" :class="{ 'sm:col-span-2': f.kind === 'list' || f.kind === 'secret' && draft.type !== 'smtp' }">
        <label :for="`${uid}-${f.key}`" class="hx-label">{{ f.label }}<span v-if="!f.required" class="text-slate font-normal"> (optional)</span></label>
        <select v-if="f.kind === 'select'" :id="`${uid}-${f.key}`" v-model="draft.config[f.key]" class="hx-input" :aria-invalid="!!errorFor(f.key)">
          <option v-for="o in f.options" :key="o" :value="o">{{ o === 'none' ? 'None' : o.toUpperCase() }}</option>
        </select>
        <textarea
          v-else-if="f.kind === 'list'" :id="`${uid}-${f.key}`" v-model="draft.config[f.key]" rows="3" class="hx-input font-mono !text-sm"
          spellcheck="false" :aria-invalid="!!errorFor(f.key)" :aria-describedby="`${uid}-${f.key}-h`"
        />
        <input
          v-else-if="f.kind === 'secret'" :id="`${uid}-${f.key}`" v-model="draft.config[f.key]" type="password" class="hx-input font-mono !text-sm"
          autocomplete="new-password" spellcheck="false" :placeholder="f.placeholder" :aria-invalid="!!errorFor(f.key)"
          :aria-describedby="`${uid}-${f.key}-h`" @focus="selectMask"
        >
        <input
          v-else :id="`${uid}-${f.key}`" v-model="draft.config[f.key]" :type="f.kind === 'email' ? 'email' : 'text'"
          :inputmode="f.kind === 'number' ? 'numeric' : undefined" class="hx-input" :placeholder="f.placeholder" spellcheck="false"
          :aria-invalid="!!errorFor(f.key)" :aria-describedby="f.help ? `${uid}-${f.key}-h` : undefined"
        >
        <p v-if="errorFor(f.key)" class="text-danger mt-1 text-xs">{{ errorFor(f.key) }}</p>
        <p v-if="f.help || f.kind === 'secret'" :id="`${uid}-${f.key}-h`" class="text-slate mt-1 text-xs">
          <template v-if="f.help">{{ f.help }} </template>
          <template v-if="f.kind === 'secret' && editing && draft.config[f.key]?.startsWith(MASK)">Saved; leave as is to keep it, or type a new value.</template>
        </p>
      </div>
    </fieldset>

    <fieldset>
      <legend class="hx-label">Events</legend>
      <div class="grid gap-1.5 sm:grid-cols-2">
        <label v-for="e in CHANNEL_EVENTS" :key="e.value" class="flex items-center gap-2 text-sm">
          <input type="checkbox" class="accent-[var(--color-leaf)]" :checked="draft.events.includes(e.value)" @change="toggle(draft.events, e.value, ($event.target as HTMLInputElement).checked)">
          {{ e.label }}
        </label>
      </div>
    </fieldset>

    <fieldset>
      <legend class="hx-label">Submissions from</legend>
      <div class="flex flex-wrap gap-4 text-sm">
        <label class="flex items-center gap-2"><input v-model="draft.allForms" type="radio" :value="true" class="accent-[var(--color-leaf)]"> All forms</label>
        <label class="flex items-center gap-2"><input v-model="draft.allForms" type="radio" :value="false" class="accent-[var(--color-leaf)]"> Only these forms</label>
      </div>
      <div v-if="!draft.allForms" class="mt-2 grid gap-1.5 sm:grid-cols-2">
        <label v-for="f in forms" :key="f.key" class="flex items-center gap-2 text-sm">
          <input type="checkbox" class="accent-[var(--color-leaf)]" :checked="draft.forms.includes(f.key)" @change="toggle(draft.forms, f.key, ($event.target as HTMLInputElement).checked)">
          {{ f.title }}
        </label>
        <p v-if="!forms.length" class="text-slate text-xs">No forms to choose from.</p>
      </div>
    </fieldset>

    <div class="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      <label class="flex items-center gap-2"><input v-model="draft.enabled" type="checkbox" class="accent-[var(--color-leaf)]"> Enabled</label>
      <label v-if="draft.type === 'smtp'" class="flex items-center gap-2">
        <input v-model="draft.isDefaultMailer" type="checkbox" class="accent-[var(--color-leaf)]"> Default mailer (sends form auto-replies to visitors)
      </label>
    </div>

    <p v-if="formError" role="alert" class="hx-alert">{{ formError }}</p>
    <div class="flex justify-end gap-2">
      <button type="button" class="hx-btn-ghost" @click="emit('cancel')">Cancel</button>
      <button type="submit" class="hx-btn" :disabled="saving">{{ saving ? 'Saving…' : 'Save channel' }}</button>
    </div>
  </form>
</template>
