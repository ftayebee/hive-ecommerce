<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import type { Revision } from '~/types/forms'
import { formatDateTime, relativeTime } from '~/utils/time'

/**
 * Save / publish controls for a draftable resource.
 * "Published {when}" or "Draft saved {when} by {name}", plus Save draft, Publish changes,
 * Discard draft (confirmed) and a Revisions drawer with restore (confirmed).
 */
const props = defineProps<{
  publishedAt: string | null
  draftInfo: { at: string | null; by: string | null } | null
  dirty: boolean
  busy: boolean
  revisions: Revision[]
  /** Without a published version there is nothing to discard back to. */
  hasPublished?: boolean
}>()
const emit = defineEmits<{ save: []; publish: []; discard: []; restore: [number] }>()

// re-render relative times every 30 s
const now = ref(Date.now())
let tick: ReturnType<typeof setInterval> | undefined
onMounted(() => { tick = setInterval(() => (now.value = Date.now()), 30_000) })
onBeforeUnmount(() => clearInterval(tick))

const status = computed(() => {
  if (props.draftInfo) {
    const when = props.draftInfo.at ? ` ${relativeTime(props.draftInfo.at, now.value)}` : ''
    return `Draft saved${when}${props.draftInfo.by ? ` by ${props.draftInfo.by}` : ''}`
  }
  if (props.publishedAt) return `Published ${relativeTime(props.publishedAt, now.value)}`
  return 'Not published yet'
})
const canPublish = computed(() => !props.busy && (props.dirty || !!props.draftInfo))
const canDiscard = computed(() => !props.busy && props.hasPublished !== false && (props.dirty || !!props.draftInfo))

const discardDialog = ref<HTMLDialogElement | null>(null)
const drawer = ref<HTMLDialogElement | null>(null)
const restoreTarget = ref<Revision | null>(null)

function confirmDiscard() {
  discardDialog.value?.close()
  emit('discard')
}
function confirmRestore() {
  if (restoreTarget.value) emit('restore', restoreTarget.value.id)
  restoreTarget.value = null
  drawer.value?.close()
}
</script>

<template>
  <div class="hx-card sticky top-[4.1rem] z-10 flex flex-wrap items-center gap-3 px-4 py-3">
    <p class="text-navy flex items-center gap-2 text-sm font-medium" aria-live="polite">
      <span class="hx-dot" :class="draftInfo ? 'text-amber' : 'text-leaf'" aria-hidden="true" />
      <span>{{ status }}</span>
      <span v-if="dirty" class="hx-chip !py-0.5 !text-xs text-amber">Unsaved changes</span>
    </p>
    <p v-if="hasPublished === false" id="discard-why" class="text-slate basis-full text-xs sm:order-last">Nothing is published yet, so there is no version to go back to.</p>
    <div class="ml-auto flex flex-wrap gap-2">
      <button type="button" class="hx-btn-ghost" :disabled="busy" @click="drawer?.showModal()">Revisions</button>
      <button
        type="button" class="hx-btn-ghost" :disabled="!canDiscard" :aria-describedby="hasPublished === false ? 'discard-why' : undefined"
        :title="hasPublished === false ? 'Nothing is published yet, so there is no version to go back to.' : undefined" @click="discardDialog?.showModal()"
      >
        Discard draft
      </button>
      <button type="button" class="hx-btn-ghost" :disabled="busy || !dirty" @click="emit('save')">Save draft</button>
      <button type="button" class="hx-btn" :disabled="!canPublish" @click="emit('publish')">Publish changes</button>
    </div>

    <dialog ref="discardDialog" class="hx-dialog" aria-labelledby="discard-title">
      <div class="p-6">
        <h2 id="discard-title" class="hx-h2">Discard the draft?</h2>
        <p class="text-slate mt-2 text-sm">Unpublished changes are thrown away and the editor goes back to the published version. This cannot be undone.</p>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="hx-btn-ghost" @click="discardDialog?.close()">Keep editing</button>
          <button type="button" class="hx-btn-danger" @click="confirmDiscard">Discard draft</button>
        </div>
      </div>
    </dialog>

    <dialog ref="drawer" class="hx-dialog hx-drawer" aria-labelledby="revisions-title" @close="restoreTarget = null">
      <div class="flex h-full flex-col p-6">
        <div class="flex items-center justify-between">
          <h2 id="revisions-title" class="hx-h2">Revisions</h2>
          <button type="button" class="hx-btn-ghost !px-3 !py-1 !text-xs" @click="drawer?.close()">Close</button>
        </div>
        <p class="text-slate mt-2 text-sm">Earlier published versions. Restoring copies one into the draft; nothing goes live until you publish.</p>
        <div v-if="restoreTarget" class="hx-note mt-4">
          <p>Restore version {{ restoreTarget.version }} into the draft? Any current draft is replaced.</p>
          <div class="mt-3 flex gap-2">
            <button type="button" class="hx-btn !py-1.5" @click="confirmRestore">Restore</button>
            <button type="button" class="hx-btn-ghost !py-1.5" @click="restoreTarget = null">Cancel</button>
          </div>
        </div>
        <ul class="mt-4 flex-1 space-y-2 overflow-y-auto">
          <li v-if="!revisions.length" class="text-slate text-sm">No earlier versions yet.</li>
          <li v-for="r in revisions" :key="r.id" class="border-line flex items-center justify-between gap-3 rounded-xl border px-3 py-2 text-sm">
            <span>
              <span class="text-navy font-medium">Version {{ r.version }}</span>
              <span class="text-slate block text-xs">{{ formatDateTime(r.createdAt) }}<template v-if="r.user"> · {{ r.user }}</template></span>
            </span>
            <button type="button" class="hx-btn-ghost !px-3 !py-1 !text-xs" :disabled="busy" @click="restoreTarget = r">Restore</button>
          </li>
        </ul>
      </div>
    </dialog>
  </div>
</template>
