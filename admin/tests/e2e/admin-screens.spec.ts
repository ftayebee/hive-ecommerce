import { expect, test, type Page } from '@playwright/test'
import { admin, editor, json, mockSignedIn, type Call } from './mockAdmin'

// Fixtures shaped like the backend: NotificationChannel::toApiArray (secrets masked "••••" + last 4),
// Deployment::toApiArray, UserController::present, ActivityController (Laravel paginator, top level).

const smtpChannel = {
  id: 1, type: 'smtp', name: 'Sales inbox', enabled: true,
  config: { host: 'smtp.example.com', port: 587, encryption: 'tls', username: 'mailer', password: '••••3456', from_address: 'noreply@example.com', from_name: 'Hive', to: ['sales@example.com'] },
  events: ['submission.created'], forms: null, is_default_mailer: true, created_at: '2026-12-01T10:00:00+00:00',
}
const slackChannel = {
  id: 2, type: 'slack', name: 'Team Slack', enabled: false,
  config: { webhook_url: '••••Xy9z' },
  events: ['deploy.failed'], forms: ['contact'], is_default_mailer: false, created_at: '2026-12-02T10:00:00+00:00',
}
const forms = [
  { key: 'contact', title: 'Contact', builtIn: true, hasDraft: false, publishedAt: null, updatedBy: null },
  { key: 'growth-audit', title: 'Growth audit', builtIn: true, hasDraft: false, publishedAt: null, updatedBy: null },
]

async function mockChannels(page: Page) {
  let nextId = 3
  return mockSignedIn(page, admin, (c: Call, route) => {
    if (c.path === '/v1/forms') return forms
    if (c.path === '/v1/notification-channels' && c.method === 'GET') return { data: [smtpChannel, slackChannel] }
    if (c.path === '/v1/notification-channels' && c.method === 'POST') {
      const created = { id: nextId++, ...c.body, enabled: c.body.enabled ?? true, config: { ...c.body.config, password: c.body.config.password ? '••••cret' : c.body.config.password }, is_default_mailer: !!c.body.is_default_mailer, created_at: '2026-12-13T10:00:00+00:00' }
      return json(route, 201, { data: created }).then(() => 'handled')
    }
    if (c.path === '/v1/notification-channels/1' && c.method === 'PATCH') return { data: { ...smtpChannel, ...c.body, config: { ...smtpChannel.config, ...c.body.config, password: '••••3456' } } }
    if (c.path === '/v1/notification-channels/2' && c.method === 'PATCH') return { data: { ...slackChannel, ...c.body, config: slackChannel.config } }
    if (c.path === '/v1/notification-channels/1/test') return { ok: true }
    if (c.path === '/v1/notification-channels/2/test') return json(route, 422, { ok: false, message: 'Slack answered 404: no_service' }).then(() => 'handled')
    return undefined
  })
}

test('creating an SMTP channel posts a `to` array and the events', async ({ page }) => {
  const calls = await mockChannels(page)
  await page.goto('/notifications')
  await expect(page.getByRole('heading', { name: 'Sales inbox' })).toBeVisible()
  // secrets are only ever shown masked
  await expect(page.getByText('3456')).toHaveCount(0)

  await page.getByRole('button', { name: 'Add channel' }).click()
  const dlg = page.getByRole('dialog')
  await dlg.getByLabel('Type').selectOption('smtp')
  await dlg.getByLabel('Name', { exact: true }).fill('Leads mailbox')
  await dlg.getByLabel('Host').fill('smtp.hive.test')
  await dlg.getByLabel('Port').fill('465')
  await dlg.getByLabel('Encryption').selectOption('ssl')
  await dlg.getByLabel('Password').fill('s3cret-pass')
  await dlg.getByLabel('From address').fill('noreply@hive.test')
  await dlg.getByLabel('Recipients').fill('a@hive.test, b@hive.test')
  await dlg.getByLabel('Site publish failed').check()
  await dlg.getByRole('button', { name: 'Save channel' }).click()

  await expect.poll(() => calls.find((c) => c.method === 'POST' && c.path === '/v1/notification-channels')?.body).toMatchObject({
    type: 'smtp', name: 'Leads mailbox', events: ['submission.created', 'deploy.failed'], forms: null,
    config: { host: 'smtp.hive.test', port: 465, encryption: 'ssl', password: 's3cret-pass', from_address: 'noreply@hive.test', to: ['a@hive.test', 'b@hive.test'] },
  })
  await expect(page.getByRole('heading', { name: 'Leads mailbox' })).toBeVisible()
  await expect(page.getByRole('dialog')).toBeHidden()
})

test('editing without touching the password sends the masked value back', async ({ page }) => {
  const calls = await mockChannels(page)
  await page.goto('/notifications')
  await page.getByRole('article').filter({ hasText: 'Sales inbox' }).getByRole('button', { name: 'Edit' }).click()
  const dlg = page.getByRole('dialog')
  await expect(dlg.getByLabel('Password')).toHaveValue('••••3456')
  await dlg.getByLabel('Name', { exact: true }).fill('Sales')
  await dlg.getByRole('button', { name: 'Save channel' }).click()
  await expect.poll(() => calls.find((c) => c.method === 'PATCH')?.body?.config?.password).toBe('••••3456')
  const patch = calls.find((c) => c.method === 'PATCH')!
  expect(patch.path).toBe('/v1/notification-channels/1')
  expect(patch.body.type).toBeUndefined()
  expect(patch.body.name).toBe('Sales')
})

test('a partly edited mask is refused before it is sent', async ({ page }) => {
  const calls = await mockChannels(page)
  await page.goto('/notifications')
  await page.getByRole('article').filter({ hasText: 'Sales inbox' }).getByRole('button', { name: 'Edit' }).click()
  const dlg = page.getByRole('dialog')
  await dlg.getByLabel('Password').press('End')
  await dlg.getByLabel('Password').pressSequentially('9')
  await dlg.getByRole('button', { name: 'Save channel' }).click()
  await expect(dlg.getByText('Type the whole new value, or leave the saved value unchanged.')).toBeVisible()
  expect(calls.some((c) => c.method === 'PATCH')).toBe(false)
})

test('send test shows "Test sent", a failed test shows the driver error', async ({ page }) => {
  await mockChannels(page)
  await page.goto('/notifications')
  const sales = page.getByRole('article').filter({ hasText: 'Sales inbox' })
  await sales.getByRole('button', { name: 'Send test' }).click()
  await expect(sales.getByRole('status')).toHaveText('Test sent')

  const slack = page.getByRole('article').filter({ hasText: 'Team Slack' })
  await slack.getByRole('button', { name: 'Send test' }).click()
  await expect(slack.getByRole('alert')).toHaveText('Slack answered 404: no_service')
})

test('the enabled switch patches only `enabled`', async ({ page }) => {
  const calls = await mockChannels(page)
  await page.goto('/notifications')
  const slack = page.getByRole('article').filter({ hasText: 'Team Slack' })
  await slack.getByRole('switch', { name: 'Enabled' }).click()
  await expect.poll(() => calls.find((c) => c.method === 'PATCH' && c.path === '/v1/notification-channels/2')?.body).toEqual({ enabled: true })
  await expect(slack.getByRole('switch', { name: 'Enabled' })).toBeChecked()
})

test('an editor does not see admin links and is sent home from /users', async ({ page }) => {
  await mockSignedIn(page, editor, (c) => (c.path === '/v1/dashboard' ? { leads: { thisWeek: 0, lastWeek: 0, daily: [] }, latestSubmissions: [], pendingDrafts: 0, lastDeployment: null } : c.path === '/v1/drafts' ? [] : undefined))
  await page.goto('/deployments')
  const nav = page.getByRole('navigation', { name: 'Main' })
  await expect(nav.getByRole('link', { name: 'Deployments' })).toBeVisible()
  for (const name of ['Notifications', 'Users', 'Activity']) await expect(nav.getByRole('link', { name })).toHaveCount(0)
  await page.goto('/users')
  await expect(page).toHaveURL(/\/$/)
})

const deployments = [
  { id: 9, status: 'running', reason: 'Form contact published', user: 'Ada Min', runUrl: 'https://github.com/acme/site/actions/runs/123', message: null, createdAt: '2026-12-12T10:00:00+00:00', dispatchedAt: '2026-12-12T10:00:01+00:00', startedAt: '2026-12-12T10:00:20+00:00', finishedAt: null },
  { id: 8, status: 'failed', reason: 'Manual rebuild', user: null, runUrl: 'javascript:alert(1)', message: 'Build failed: exit 1', createdAt: '2026-12-11T10:00:00+00:00', dispatchedAt: '2026-12-11T10:00:01+00:00', startedAt: '2026-12-11T10:00:10+00:00', finishedAt: '2026-12-11T10:02:15+00:00' },
]

test('deployments page shows the run link and refreshes while a build is active', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-12T10:01:00Z') })
  const calls = await mockSignedIn(page, editor, (c) => (c.path === '/v1/deployments' ? deployments : undefined))
  await page.goto('/deployments')
  const link = page.getByRole('link', { name: 'GitHub run' })
  await expect(link).toHaveCount(1)
  await expect(link).toHaveAttribute('href', 'https://github.com/acme/site/actions/runs/123')
  await expect(link).toHaveAttribute('rel', /noopener/)
  await expect(link).toHaveAttribute('target', '_blank')
  await expect(page.getByText('Build failed: exit 1')).toBeVisible()
  await expect(page.getByText('2 min 5 s')).toBeVisible()
  await expect(page.getByText('running', { exact: true })).toBeVisible()

  const before = calls.filter((c) => c.path === '/v1/deployments').length
  await page.clock.runFor(11_000)
  await expect.poll(() => calls.filter((c) => c.path === '/v1/deployments').length).toBeGreaterThan(before)
})

const users = [
  { id: 1, name: 'Ada Min', email: 'ada@example.com', role: 'admin', twoFactorEnabled: true, active: true, createdAt: '2026-12-01T10:00:00+00:00' },
  { id: 2, name: 'Ed Itor', email: 'ed@example.com', role: 'editor', twoFactorEnabled: false, active: true, createdAt: '2026-12-02T10:00:00+00:00' },
  { id: 3, name: 'Old Timer', email: 'old@example.com', role: 'editor', twoFactorEnabled: false, active: false, createdAt: '2026-11-02T10:00:00+00:00' },
]

async function mockUsers(page: Page) {
  return mockSignedIn(page, admin, (c, route) => {
    if (c.path === '/v1/users' && c.method === 'GET') return users
    if (c.path === '/v1/users' && c.method === 'POST') {
      if (c.body.email === 'ed@example.com') return json(route, 422, { message: 'The email has already been taken.', errors: { email: ['The email has already been taken.'] } }).then(() => 'handled')
      return json(route, 201, { id: 4, ...c.body, twoFactorEnabled: false, active: true, createdAt: '2026-12-13T10:00:00+00:00', invitationSent: true }).then(() => 'handled')
    }
    if (c.path === '/v1/users/1' && c.method === 'PATCH') return json(route, 422, { message: 'You cannot demote yourself.', errors: { role: ['You cannot demote yourself.'] } }).then(() => 'handled')
    if (c.path === '/v1/users/2' && c.method === 'PATCH') return { ...users[1], ...c.body }
    if (c.path === '/v1/users/2' && c.method === 'DELETE') return json(route, 422, { message: 'This is the last active admin. Make another user an admin first.', errors: { user: ['This is the last active admin. Make another user an admin first.'] } }).then(() => 'handled')
    return undefined
  })
}

test('users: invite, role change, 2FA badge and the API guard messages', async ({ page }) => {
  const calls = await mockUsers(page)
  await page.goto('/users')
  const ed = page.getByRole('row').filter({ hasText: 'ed@example.com' })
  await expect(ed.getByText('2FA off')).toBeVisible()
  await expect(page.getByRole('row').filter({ hasText: 'ada@example.com' }).getByText('2FA on')).toBeVisible()
  await expect(page.getByRole('row').filter({ hasText: 'old@example.com' }).getByText('Deactivated')).toBeVisible()

  // invite: an existing email surfaces the 422 inline
  await page.getByRole('button', { name: 'Invite user' }).click()
  const dlg = page.getByRole('dialog')
  await dlg.getByLabel('Name').fill('Ed Again')
  await dlg.getByLabel('Email').fill('ed@example.com')
  await dlg.getByLabel('Role').selectOption('editor')
  await dlg.getByRole('button', { name: 'Send invitation' }).click()
  await expect(dlg.getByText('The email has already been taken.')).toBeVisible()
  await dlg.getByLabel('Email').fill('new@example.com')
  await dlg.getByRole('button', { name: 'Send invitation' }).click()
  await expect(page.getByRole('row').filter({ hasText: 'new@example.com' })).toBeVisible()
  expect(calls.filter((c) => c.method === 'POST').at(-1)!.body).toEqual({ name: 'Ed Again', email: 'new@example.com', role: 'editor' })

  // role change
  await page.getByLabel('Role for Ed Itor').selectOption('admin')
  await expect.poll(() => calls.find((c) => c.method === 'PATCH' && c.path === '/v1/users/2')?.body).toEqual({ role: 'admin' })

  // self-demote → 422 message, select goes back
  await page.getByLabel('Role for Ada Min').selectOption('editor')
  await expect(page.getByRole('alert')).toHaveText('You cannot demote yourself.')
  await expect(page.getByLabel('Role for Ada Min')).toHaveValue('admin')

  // deactivate asks first, then shows the guard message
  await page.getByRole('button', { name: 'Deactivate Ed Itor' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Deactivate' }).click()
  await expect(page.getByRole('dialog').getByRole('alert')).toHaveText('This is the last active admin. Make another user an admin first.')
})

test('activity filters by action and user, kept in the URL', async ({ page }) => {
  const rows = [
    { id: 2, action: 'user.invited', summary: 'Invited new@example.com as editor', subjectType: 'App\\Models\\User', subjectId: 4, createdAt: new Date(Date.now() - 5 * 60_000).toISOString(), user: { id: 1, name: 'Ada Min' } },
    { id: 1, action: 'notification_failed', summary: '<b>Channel</b> failed', subjectType: null, subjectId: null, createdAt: '2026-11-01T10:00:00+00:00', user: null },
  ]
  const calls = await mockSignedIn(page, admin, (c) => {
    if (c.path === '/v1/users') return users
    if (c.path === '/v1/activity') {
      const action = c.query.get('action')
      const data = action ? rows.filter((r) => r.action === action) : rows
      return { current_page: 1, data, first_page_url: '', from: 1, last_page: 1, last_page_url: '', links: [], next_page_url: null, path: '', per_page: 50, prev_page_url: null, to: data.length, total: data.length }
    }
    return undefined
  })
  await page.goto('/activity')
  await expect(page.getByText('Invited new@example.com as editor')).toBeVisible()
  await expect(page.getByText('<b>Channel</b> failed')).toBeVisible()
  await expect(page.getByText('5 min ago')).toBeVisible()
  await expect(page.getByText('System')).toBeVisible()

  await page.getByLabel('Action').selectOption('user.invited')
  await expect.poll(() => calls.some((c) => c.path === '/v1/activity' && c.query.get('action') === 'user.invited')).toBe(true)
  await expect(page.getByText('<b>Channel</b> failed')).toHaveCount(0)
  await page.getByLabel('User').selectOption('1')
  await expect.poll(() => calls.some((c) => c.path === '/v1/activity' && c.query.get('user') === '1' && c.query.get('action') === 'user.invited')).toBe(true)
  await expect(page).toHaveURL(/action=user\.invited/)
  await expect(page).toHaveURL(/user=1/)
})
