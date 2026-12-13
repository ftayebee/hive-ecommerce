<script setup lang="ts">
import { formatDateTime } from '~/utils/time'

definePageMeta({ adminOnly: true })
useHead({ title: 'Users · Hive Admin' })
const { api } = useApi()
const auth = useAuth()

/** UserController::present. */
interface AdminUser {
  id: number
  name: string
  email: string
  role: 'admin' | 'editor'
  twoFactorEnabled: boolean
  active: boolean
  createdAt: string | null
}
const ROLES = ['editor', 'admin'] as const

const users = ref<AdminUser[]>([])
const loading = ref(true)
const error = ref('')
const notice = ref('')

onMounted(async () => {
  try {
    users.value = await api<AdminUser[]>('/v1/users')
  } catch (err) {
    error.value = apiErrorMessage(err)
  } finally {
    loading.value = false
  }
})

/** The API's guard message (422), or a plain line when the caller lost admin rights (403). */
async function guardMessage(err: unknown): Promise<string> {
  if (errorStatus(err) === 403) {
    await auth.fetchMe().catch(() => {}) // the nav drops the admin links if the role changed
    return 'You no longer have admin rights.'
  }
  return apiErrorMessage(err)
}

function replace(u: AdminUser) {
  const i = users.value.findIndex((x) => x.id === u.id)
  if (i >= 0) users.value.splice(i, 1, u)
  else users.value.push(u)
}

/* ── Role ─────────────────────────────────────────────────────────── */
const busy = ref<number | null>(null)
async function setRole(u: AdminUser, el: HTMLSelectElement) {
  const role = el.value
  error.value = notice.value = ''
  busy.value = u.id
  try {
    replace(await api<AdminUser>(`/v1/users/${u.id}`, { method: 'PATCH', body: { role } }))
    notice.value = `${u.name} is now ${role === 'admin' ? 'an admin' : 'an editor'}.`
  } catch (err) {
    // 422: "You cannot demote yourself." / last active admin. 403: you are no longer an admin.
    error.value = await guardMessage(err)
    el.value = u.role // the select shows what is stored
  } finally {
    busy.value = null
  }
}

/* ── Invite ───────────────────────────────────────────────────────── */
const inviteDialog = ref<HTMLDialogElement | null>(null)
const invite = reactive({ name: '', email: '', role: 'editor' as AdminUser['role'] })
const inviteErrors = ref<Record<string, string>>({})
const inviteError = ref('')
const inviting = ref(false)
function openInvite() {
  Object.assign(invite, { name: '', email: '', role: 'editor' })
  inviteErrors.value = {}
  inviteError.value = ''
  inviteDialog.value?.showModal()
}
async function sendInvite() {
  if (inviting.value) return
  inviting.value = true
  inviteErrors.value = {}
  inviteError.value = ''
  try {
    const res = await api<AdminUser & { invitationSent: boolean }>('/v1/users', {
      method: 'POST', body: { name: invite.name.trim(), email: invite.email.trim(), role: invite.role },
    })
    const { invitationSent, ...user } = res
    replace(user)
    inviteDialog.value?.close()
    error.value = ''
    notice.value = invitationSent
      ? `Invitation sent to ${user.email}.`
      : `${user.email} was added, but the invitation email could not be sent. They can use “Forgot password” on the sign-in page.`
  } catch (err) {
    inviteErrors.value = fieldErrors(err)
    if (!Object.keys(inviteErrors.value).length) inviteError.value = await guardMessage(err)
  } finally {
    inviting.value = false
  }
}

/* ── Deactivate ───────────────────────────────────────────────────── */
const deactivateDialog = ref<HTMLDialogElement | null>(null)
const target = ref<AdminUser | null>(null)
const deactivateError = ref('')
const deactivating = ref(false)
function askDeactivate(u: AdminUser) {
  target.value = u
  deactivateError.value = ''
  deactivateDialog.value?.showModal()
}
async function confirmDeactivate() {
  const u = target.value
  if (!u || deactivating.value) return
  deactivating.value = true
  deactivateError.value = ''
  try {
    replace(await api<AdminUser>(`/v1/users/${u.id}`, { method: 'DELETE' }))
    deactivateDialog.value?.close()
    error.value = ''
    notice.value = `${u.name} was deactivated and signed out everywhere.`
  } catch (err) {
    deactivateError.value = await guardMessage(err)
  } finally {
    deactivating.value = false
  }
}

const isMe = (u: AdminUser) => u.id === auth.user.value?.id
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'twoFactor', label: 'Two-factor' },
  { key: 'createdAt', label: 'Added', class: 'whitespace-nowrap' },
  { key: 'actions', label: 'Actions', class: 'text-right' },
]
</script>

<template>
  <div>
    <div class="flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="hx-eyebrow">Settings</p>
        <h1 class="hx-h1 mt-2">Users</h1>
        <p class="text-slate mt-1 text-sm">Admins can do everything; editors manage forms and submissions and can publish.</p>
      </div>
      <button type="button" class="hx-btn" @click="openInvite">Invite user</button>
    </div>

    <p v-if="error" role="alert" class="hx-alert mt-6">{{ error }}</p>
    <p v-else-if="notice" role="status" class="hx-note mt-6">{{ notice }}</p>

    <DataTable class="mt-6" :columns="columns" :rows="users" :loading="loading" caption="Users" empty="No users.">
      <template #cell-name="{ row }">
        <span class="text-navy block font-medium">{{ row.name }}<span v-if="isMe(row)" class="text-slate font-normal"> (you)</span></span>
        <span class="text-slate block text-xs">{{ row.email }}</span>
      </template>
      <template #cell-role="{ row }">
        <select
          v-if="row.active" class="hx-input !w-auto !py-1.5 capitalize" :value="row.role" :aria-label="`Role for ${row.name}`"
          :disabled="busy === row.id" @change="setRole(row, $event.target as HTMLSelectElement)"
        >
          <option v-for="r in ROLES" :key="r" :value="r">{{ r }}</option>
        </select>
        <span v-else class="text-slate capitalize">{{ row.role }}</span>
      </template>
      <template #cell-twoFactor="{ row }">
        <span class="hx-chip hx-dot !py-0.5 !text-xs" :class="row.twoFactorEnabled ? 'text-leaf' : 'text-amber'">
          <span class="text-navy">{{ row.twoFactorEnabled ? '2FA on' : '2FA off' }}</span>
        </span>
      </template>
      <template #cell-createdAt="{ row }"><span class="text-slate">{{ formatDateTime(row.createdAt) }}</span></template>
      <template #cell-actions="{ row }">
        <span v-if="!row.active" class="hx-chip text-danger !py-0.5 !text-xs">Deactivated</span>
        <button
          v-else-if="!isMe(row)" type="button" class="hx-btn-ghost !py-1.5 text-danger" :aria-label="`Deactivate ${row.name}`"
          @click="askDeactivate(row)"
        >Deactivate</button>
      </template>
    </DataTable>

    <dialog ref="inviteDialog" class="hx-dialog" aria-labelledby="invite-title">
      <form class="space-y-4 p-6" novalidate @submit.prevent="sendInvite">
        <h2 id="invite-title" class="hx-h2">Invite a user</h2>
        <p class="text-slate text-sm">They get an email with a link to choose their password.</p>
        <div>
          <label for="inv-name" class="hx-label">Name</label>
          <input id="inv-name" v-model="invite.name" class="hx-input" maxlength="120" autocomplete="off" :aria-invalid="!!inviteErrors.name">
          <p v-if="inviteErrors.name" class="text-danger mt-1 text-xs">{{ inviteErrors.name }}</p>
        </div>
        <div>
          <label for="inv-email" class="hx-label">Email</label>
          <input id="inv-email" v-model="invite.email" type="email" class="hx-input" maxlength="190" autocomplete="off" :aria-invalid="!!inviteErrors.email">
          <p v-if="inviteErrors.email" class="text-danger mt-1 text-xs">{{ inviteErrors.email }}</p>
        </div>
        <div>
          <label for="inv-role" class="hx-label">Role</label>
          <select id="inv-role" v-model="invite.role" class="hx-input capitalize" :aria-invalid="!!inviteErrors.role">
            <option v-for="r in ROLES" :key="r" :value="r">{{ r }}</option>
          </select>
          <p v-if="inviteErrors.role" class="text-danger mt-1 text-xs">{{ inviteErrors.role }}</p>
        </div>
        <p v-if="inviteError" role="alert" class="hx-alert">{{ inviteError }}</p>
        <div class="flex justify-end gap-2">
          <button type="button" class="hx-btn-ghost" @click="inviteDialog?.close()">Cancel</button>
          <button type="submit" class="hx-btn" :disabled="inviting || !invite.name.trim() || !invite.email.trim()">{{ inviting ? 'Sending…' : 'Send invitation' }}</button>
        </div>
      </form>
    </dialog>

    <dialog ref="deactivateDialog" class="hx-dialog" aria-labelledby="deactivate-title">
      <div class="p-6">
        <h2 id="deactivate-title" class="hx-h2">Deactivate {{ target?.name }}?</h2>
        <p class="text-slate mt-2 text-sm">
          They are signed out everywhere and can no longer sign in. Their account stays in the activity log.
        </p>
        <p v-if="deactivateError" role="alert" class="hx-alert mt-4">{{ deactivateError }}</p>
        <div class="mt-6 flex justify-end gap-2">
          <button type="button" class="hx-btn-ghost" @click="deactivateDialog?.close()">Cancel</button>
          <button type="button" class="hx-btn-danger" :disabled="deactivating" @click="confirmDeactivate">Deactivate</button>
        </div>
      </div>
    </dialog>
  </div>
</template>
