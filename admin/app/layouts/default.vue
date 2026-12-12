<script setup lang="ts">
const auth = useAuth()
const route = useRoute()
const { api } = useApi()

const nav = [
  { to: '/', label: 'Dashboard' },
  { to: '/submissions', label: 'Submissions' },
  { to: '/forms', label: 'Forms' },
  { to: '/notifications', label: 'Notifications', adminOnly: true },
  { to: '/deployments', label: 'Deployments' },
  { to: '/users', label: 'Users', adminOnly: true },
  { to: '/activity', label: 'Activity', adminOnly: true },
  { to: '/account', label: 'Account' },
]
const items = computed(() => nav.filter((i) => !i.adminOnly || auth.isAdmin.value))
const active = (to: string) => (to === '/' ? route.path === '/' : route.path === to || route.path.startsWith(`${to}/`))

const menuOpen = ref(false)
watch(() => route.fullPath, () => { menuOpen.value = false })

// "Rebuild site" (admin only): confirm, then POST /v1/publish.
const dialog = ref<HTMLDialogElement | null>(null)
const publishStatus = ref<{ refresh: () => Promise<void> } | null>(null)
const rebuilding = ref(false)
const rebuildError = ref('')
function openRebuild() {
  rebuildError.value = ''
  dialog.value?.showModal()
}
async function rebuild() {
  rebuilding.value = true
  rebuildError.value = ''
  try {
    await api('/v1/publish', { method: 'POST', body: { reason: 'Manual rebuild' } })
    dialog.value?.close()
    await publishStatus.value?.refresh()
  } catch (err) {
    rebuildError.value = apiErrorMessage(err)
  } finally {
    rebuilding.value = false
  }
}
</script>

<template>
  <div class="min-h-dvh lg:grid lg:grid-cols-[15.5rem_1fr]">
    <aside
      class="dark hx-panel fixed inset-y-0 left-0 z-40 flex w-[15.5rem] -translate-x-full flex-col px-4 py-5 transition-transform lg:sticky lg:top-0 lg:h-dvh lg:translate-x-0"
      :class="{ 'translate-x-0': menuOpen }"
    >
      <NuxtLink to="/" class="mb-7 flex items-center gap-2.5 px-2 text-[#F4F7F2]">
        <img src="/favicon.svg" alt="" width="26" height="26" class="size-6.5">
        <span class="font-semibold tracking-tight">Hive <span class="text-mist font-medium">Admin</span></span>
      </NuxtLink>
      <nav aria-label="Main" class="flex flex-1 flex-col gap-0.5">
        <NuxtLink
          v-for="item in items"
          :key="item.to"
          :to="item.to"
          class="rounded-lg px-3 py-2 text-sm font-medium transition-colors"
          :class="active(item.to) ? 'bg-white/8 text-[#F4F7F2] shadow-[inset_2px_0_0_var(--color-chloro)]' : 'text-mist hover:bg-white/5 hover:text-[#F4F7F2]'"
          :aria-current="active(item.to) ? 'page' : undefined"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>
      <div v-if="auth.user.value" class="border-t border-white/10 px-2 pt-4 text-xs">
        <p class="truncate font-medium text-[#E9EEE9]">{{ auth.user.value.name }}</p>
        <p class="text-mist truncate">{{ auth.user.value.email }} · {{ auth.user.value.role }}</p>
        <button type="button" class="text-mist mt-3 hover:text-[#F4F7F2]" @click="auth.logout()">Sign out</button>
      </div>
    </aside>
    <div v-if="menuOpen" class="fixed inset-0 z-30 bg-black/40 lg:hidden" aria-hidden="true" @click="menuOpen = false" />

    <div class="min-w-0">
      <header class="border-line sticky top-0 z-20 flex items-center gap-3 border-b bg-cream/85 px-4 py-3 backdrop-blur sm:px-6">
        <button type="button" class="hx-btn-ghost lg:hidden" :aria-expanded="menuOpen" @click="menuOpen = !menuOpen">Menu</button>
        <div class="flex-1" />
        <PublishStatus v-if="!auth.needsTwoFactorSetup.value" ref="publishStatus" />
        <button v-if="auth.isAdmin.value && !auth.needsTwoFactorSetup.value" type="button" class="hx-btn-ghost" @click="openRebuild">
          Rebuild site
        </button>
      </header>
      <main class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <slot />
      </main>
    </div>

    <dialog ref="dialog" class="hx-dialog" aria-labelledby="rebuild-title">
      <form method="dialog" class="p-6" @submit.prevent="rebuild">
        <h2 id="rebuild-title" class="hx-h2">Rebuild the site?</h2>
        <p class="text-slate mt-2 text-sm">
          This rebuilds hiveecommerce.com from the currently published content. Drafts are not published.
          It takes a few minutes; if a build is already running, one more is queued after it.
        </p>
        <p v-if="rebuildError" role="alert" class="hx-alert mt-4">{{ rebuildError }}</p>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="hx-btn-ghost" @click="dialog?.close()">Cancel</button>
          <button type="submit" class="hx-btn" :disabled="rebuilding">{{ rebuilding ? 'Requesting…' : 'Rebuild site' }}</button>
        </div>
      </form>
    </dialog>
  </div>
</template>
