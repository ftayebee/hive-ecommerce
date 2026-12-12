import { expect, test, type Page } from '@playwright/test'
import { admin, editor, json, mockSignedIn, type Call } from './mockAdmin'

const fields = [
  { name: 'name', type: 'text', label: 'Name', required: true, visible: true, width: 'half', step: 1, max: 120 },
  { name: 'email', type: 'email', label: 'Email', required: true, visible: true, width: 'half', step: 1, locked: true },
  { name: 'company', type: 'text', label: 'Company or brand', required: false, visible: true, width: 'half', step: 1 },
  { name: 'message', type: 'textarea', label: 'How can we help?', required: true, visible: true, width: 'full', step: 1, min: 10, max: 3000 },
  { name: 'consent', type: 'checkbox', label: 'Consent', required: true, visible: true, width: 'full', step: 1, locked: true },
]
const contact = {
  key: 'contact', title: 'Contact', submitLabel: 'Send message', successMessage: 'Thanks.',
  steps: [{ title: 'Your message' }], fields,
  notifyChannels: [], notifyEmails: [], autoReply: { enabled: false, subject: '', body: '' },
}

/** In-memory forms API: PUT /draft stores the draft, POST /publish moves it to published. */
async function mockForms(page: Page, opts: { draftError?: unknown; rebuildFails?: boolean; neverPublished?: boolean; asAdmin?: boolean } = {}) {
  let published: any = opts.neverPublished ? null : structuredClone(contact)
  let draft: any = opts.neverPublished ? structuredClone(contact) : null
  let publishedAt = '2026-12-01T10:00:00Z'
  const resource = () => ({ key: 'contact', builtIn: !opts.neverPublished, published, draft, publishedVersion: published ? 3 : 0, publishedAt: published ? publishedAt : null, revisions: [{ id: 7, version: 2, createdAt: '2026-11-20T10:00:00Z', user: 'Ada Min' }] })

  const calls = await mockSignedIn(page, opts.asAdmin ? admin : editor, (c: Call, route) => {
    // Same envelope as NotificationChannelController::index.
    if (c.path === '/v1/notification-channels' && c.method === 'GET') {
      return { data: [
        { id: 4, type: 'smtp', name: 'Team inbox', enabled: true, config: {}, events: ['submission.created'], forms: null, is_default_mailer: true, created_at: '2026-12-01T10:00:00Z' },
        { id: 9, type: 'slack', name: 'Sales Slack', enabled: true, config: {}, events: ['submission.created'], forms: null, is_default_mailer: false, created_at: '2026-12-01T10:00:00Z' },
      ] }
    }
    if (c.path === '/v1/drafts') return draft ? [{ type: 'form', key: 'contact', title: draft.title, draftUpdatedAt: new Date().toISOString(), draftUpdatedBy: 'Ed Itor' }] : []
    if (c.path === '/v1/forms/contact' && c.method === 'GET') return resource()
    if (c.path === '/v1/forms/contact/draft' && c.method === 'PUT') {
      if (opts.draftError) return json(route, 422, opts.draftError).then(() => 'handled')
      draft = c.body.config
      return resource()
    }
    if (c.path === '/v1/forms/contact' && c.method === 'DELETE') return { ok: true }
    if (c.path === '/v1/forms' && c.method === 'GET') return []
    if (c.path === '/v1/forms/contact/publish' && c.method === 'POST') {
      if (!draft) return json(route, 422, { message: 'There is no draft to publish.' }).then(() => 'handled')
      published = draft
      draft = null
      publishedAt = new Date().toISOString()
      if (opts.rebuildFails) return { ...resource(), deployment: null, message: 'Published. The site rebuild could not be queued; it will retry automatically.' }
      return { ...resource(), deployment: { id: 5, status: 'queued' } }
    }
    return undefined
  })
  return calls
}

const puts = (calls: Call[]) => calls.filter((c) => c.method === 'PUT' && c.path === '/v1/forms/contact/draft')

test('add a Phone field and save the draft', async ({ page }) => {
  const calls = await mockForms(page)
  await page.goto('/forms/contact')
  await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible()

  await page.getByRole('button', { name: 'Add field' }).click()
  await page.getByLabel('Label', { exact: true }).fill('Phone')
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('phone')
  await expect(page.getByTestId('field-row-phone')).toContainText('Phone') // the list follows in-place edits
  await page.getByLabel('Type', { exact: true }).selectOption('tel')

  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.getByText(/Draft saved .* by Ed Itor/)).toBeVisible()

  const body = puts(calls).at(-1)!.body
  const phone = body.config.fields.find((f: any) => f.name === 'phone')
  expect(phone).toMatchObject({ name: 'phone', type: 'tel', label: 'Phone', required: false, visible: true, step: 1 })
})

test('publish posts to /publish and the bar shows Published', async ({ page }) => {
  const calls = await mockForms(page)
  await page.goto('/forms/contact')
  await page.getByLabel('Form title').fill('Contact us')
  await page.getByRole('button', { name: 'Publish changes' }).click()

  await expect(page.getByText('Published just now', { exact: true })).toBeVisible()
  await expect(page.getByRole('status')).toContainText('The site is rebuilding')
  expect(puts(calls)).toHaveLength(1) // unsaved edits are saved as a draft first
  expect(calls.some((c) => c.method === 'POST' && c.path === '/v1/forms/contact/publish')).toBe(true)
  await expect(page.getByRole('button', { name: 'Publish changes' })).toBeDisabled()
})

test('drag company below message and the saved order matches', async ({ page }) => {
  const calls = await mockForms(page)
  await page.goto('/forms/contact')

  const handle = page.getByRole('button', { name: 'Drag Company or brand' })
  const target = page.getByTestId('field-row-message')
  await expect(handle).toBeVisible()
  const from = (await handle.boundingBox())!
  const to = (await target.boundingBox())!
  await page.mouse.move(from.x + from.width / 2, from.y + from.height / 2)
  await page.mouse.down()
  for (let i = 1; i <= 12; i++) {
    await page.mouse.move(from.x + from.width / 2, from.y + (to.y + to.height * 0.8 - from.y) * (i / 12))
  }
  await page.mouse.up()

  await expect(page.getByTestId('field-list').getByTestId(/^field-row-/)).toHaveCount(5)
  const order = await page.getByTestId(/^field-row-/).evaluateAll((els) => els.map((e) => e.getAttribute('data-testid')))
  expect(order).toEqual(['field-row-name', 'field-row-email', 'field-row-message', 'field-row-company', 'field-row-consent'])

  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.getByText(/Draft saved/)).toBeVisible()
  expect(puts(calls).at(-1)!.body.config.fields.map((f: any) => f.name)).toEqual(['name', 'email', 'message', 'company', 'consent'])
})

test('move buttons reorder with the keyboard', async ({ page }) => {
  const calls = await mockForms(page)
  await page.goto('/forms/contact')
  await page.getByRole('button', { name: 'Move Company or brand down' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.getByText(/Draft saved/)).toBeVisible()
  expect(puts(calls).at(-1)!.body.config.fields.map((f: any) => f.name)).toEqual(['name', 'email', 'message', 'company', 'consent'])
})

test('locked fields cannot be hidden or deleted', async ({ page }) => {
  await mockForms(page)
  await page.goto('/forms/contact')
  await expect(page.getByRole('checkbox', { name: 'Show Email' })).toBeDisabled()
  await page.getByTestId('field-row-email').getByRole('button', { name: 'Edit Email' }).click()
  await expect(page.getByRole('button', { name: 'Delete field' })).toBeDisabled()
})

test("the server's 422 is shown next to the field", async ({ page }) => {
  await mockForms(page, { draftError: { message: 'The fields.0.label field is required.', errors: { 'fields.0.label': ['Label is too long.'] } } })
  await page.goto('/forms/contact')
  await page.getByLabel('Form title').fill('Contact 2')
  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.getByText('Label is too long.')).toBeVisible()
})

test('when the rebuild could not be queued, the API message is shown', async ({ page }) => {
  await mockForms(page, { rebuildFails: true })
  await page.goto('/forms/contact')
  await page.getByLabel('Form title').fill('Contact us')
  await page.getByRole('button', { name: 'Publish changes' }).click()
  await expect(page.getByRole('status')).toHaveText('Published. The site rebuild could not be queued; it will retry automatically.')
})

test('leaving with unsaved changes asks first', async ({ page }) => {
  await mockForms(page)
  await page.goto('/forms/contact')
  await page.getByLabel('Form title').fill('Changed')
  let message = ''
  page.once('dialog', (d) => { message = d.message(); return d.dismiss() })
  await page.getByRole('link', { name: '← Forms' }).click()
  await expect.poll(() => message).toBe('You have unsaved changes. Leave anyway?')
  await expect(page).toHaveURL(/\/forms\/contact$/)
})

test('typing a locked name into a new field keeps focus and selection and never locks it', async ({ page }) => {
  const calls = await mockForms(page)
  await page.goto('/forms/contact')
  await page.getByRole('button', { name: 'Add field' }).click()
  await page.getByLabel('Label', { exact: true }).fill('Second email')
  const name = page.getByLabel('Name', { exact: true })
  await name.fill('')
  await name.pressSequentially('email')
  await expect(name).toBeFocused()
  await expect(page.getByText('"email" is reserved for the locked field.')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Delete field' })).toBeEnabled()
  await name.pressSequentially('Secondary')
  await expect(name).toBeFocused()
  await expect(name).toHaveValue('emailSecondary')
  await expect(page.getByTestId('field-row-emailSecondary').getByRole('button', { name: 'Edit Second email' })).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByRole('button', { name: 'Delete field' })).toBeEnabled()
  await expect(page.getByRole('checkbox', { name: 'Show Email' })).toBeDisabled()

  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.getByText(/Draft saved/)).toBeVisible()
  const sent = puts(calls).at(-1)!.body.config.fields
  expect(sent.map((f: any) => f.name)).toEqual(['name', 'emailSecondary', 'email', 'company', 'message', 'consent'])
  expect(sent.find((f: any) => f.name === 'emailSecondary').locked).toBeUndefined()
  expect(JSON.stringify(sent)).not.toMatch(/__id|clientId/)
  // still selected and editable after the server copy replaces the local one
  await expect(page.getByLabel('Name', { exact: true })).toHaveValue('emailSecondary')
})

test('a never-published form cannot discard to nothing, and a custom form can be deleted', async ({ page }) => {
  const calls = await mockForms(page, { neverPublished: true })
  await page.goto('/forms/contact')
  await expect(page.getByRole('button', { name: 'Discard draft' })).toBeDisabled()
  await expect(page.getByText('Nothing is published yet, so there is no version to go back to.')).toBeVisible()
  await page.getByRole('button', { name: 'Delete form' }).click()
  await page.getByRole('dialog').getByRole('button', { name: 'Delete form' }).click()
  await expect(page).toHaveURL(/\/forms$/)
  expect(calls.some((c) => c.method === 'DELETE' && c.path === '/v1/forms/contact')).toBe(true)
})

test('built-in forms offer no delete', async ({ page }) => {
  await mockForms(page)
  await page.goto('/forms/contact')
  await expect(page.getByRole('heading', { name: 'Contact' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Delete form' })).toHaveCount(0)
})

test('a resource with neither draft nor published content shows a fallback, not a blank page', async ({ page }) => {
  await mockSignedIn(page, editor, (c) => {
    if (c.path === '/v1/drafts') return []
    if (c.path === '/v1/forms/contact') return { key: 'contact', builtIn: false, published: null, draft: null, publishedVersion: 0, publishedAt: null, revisions: [] }
    return undefined
  })
  await page.goto('/forms/contact')
  await expect(page.getByRole('alert')).toContainText('This form has no content to edit')
})

test('a field added here is name-locked once published, also after a reload', async ({ page }) => {
  await mockForms(page)
  await page.goto('/forms/contact')
  await page.getByRole('button', { name: 'Add field' }).click()
  await page.getByLabel('Label', { exact: true }).fill('Phone')
  const name = page.getByLabel('Name', { exact: true })
  await expect(name).toHaveValue('phone')
  await expect(name).toBeEnabled() // unpublished: still editable

  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect(page.getByText(/Draft saved/)).toBeVisible()
  await expect(name).toBeEnabled() // saved but not published: still editable

  await page.getByRole('button', { name: 'Publish changes' }).click()
  await expect(page.getByText('Published just now', { exact: true })).toBeVisible()
  await expect(name).toBeDisabled()
  await page.getByLabel('Label', { exact: true }).fill('Mobile phone')
  await expect(name).toHaveValue('phone') // the label no longer drives a published name

  await page.reload()
  await page.getByTestId('field-row-phone').getByRole('button', { name: /^Edit / }).click()
  await expect(page.getByLabel('Name', { exact: true })).toBeDisabled()
})

test('admins see the notification channels from the API and can select one', async ({ page }) => {
  const calls = await mockForms(page, { asAdmin: true })
  await page.goto('/forms/contact')

  await expect(page.getByLabel('Team inbox')).toBeVisible()
  await expect(page.getByLabel('Sales Slack')).toBeVisible()
  await expect(page.getByText('No notification channels yet.')).toHaveCount(0)

  await page.getByLabel('Sales Slack').check()
  await page.getByRole('button', { name: 'Save draft' }).click()
  await expect.poll(() => puts(calls).length).toBe(1)
  expect(puts(calls)[0]!.body.config.notifyChannels).toEqual([9])
})
