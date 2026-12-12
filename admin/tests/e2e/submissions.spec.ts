import { expect, test, type Page } from '@playwright/test'
import { editor, mockSignedIn, type Call } from './mockAdmin'

const rows = [
  { id: 12, form: 'contact', status: 'new', notes: null, page: 'https://hiveecommerce.com/contact', data: { name: '<img src=x onerror=alert(1)>', email: 'lead@example.com', message: 'Hello' }, formVersion: 3, createdAt: '2026-12-12T10:00:00Z' },
  { id: 11, form: 'growth-audit', status: 'contacted', notes: 'Called', page: null, data: { name: 'Bo', email: 'bo@example.com' }, formVersion: 1, createdAt: '2026-12-11T10:00:00Z' },
]

async function mockSubs(page: Page, opts: { failPatch?: number } = {}) {
  const calls = await mockSignedIn(page, editor, (c: Call, route) => {
    if (c.path === '/v1/forms') return [{ key: 'contact', title: 'Contact', builtIn: true, hasDraft: false, publishedAt: null, updatedBy: null }, { key: 'growth-audit', title: 'Growth audit', builtIn: true, hasDraft: false, publishedAt: null, updatedBy: null }]
    if (c.path === '/v1/submissions') {
      const status = c.query.get('status')
      const data = status ? rows.filter((r) => r.status === status) : rows
      return { data, meta: { current_page: 1, last_page: 1, per_page: 25, total: data.length } }
    }
    if (c.path === '/v1/submissions/export.csv') {
      return route.fulfill({ status: 200, contentType: 'text/csv', body: 'id,form\n12,contact\n' }).then(() => 'handled')
    }
    if (c.path === '/v1/submissions/12' && c.method === 'GET') return { data: { ...rows[0], fieldLabels: { name: 'Name', email: 'Email', message: 'How can we help?' } } }
    if (c.path === '/v1/submissions/13') return { data: { id: 13, form: 'contact', status: 'new', notes: null, page: null, data: null, formVersion: null, createdAt: null, fieldLabels: {} } }
    if (c.method === 'PATCH' && opts.failPatch && c.path === `/v1/submissions/${opts.failPatch}`) {
      return route.fulfill({ status: 500, contentType: 'application/json', body: '{"message":"Server Error"}' }).then(() => 'handled')
    }
    if (c.method === 'PATCH' && /^\/v1\/submissions\/\d+$/.test(c.path)) {
      const row = rows.find((r) => `/v1/submissions/${r.id}` === c.path)!
      return { data: { ...row, ...c.body, fieldLabels: { name: 'Name', email: 'Email', message: 'How can we help?' } } }
    }
    return undefined
  })
  return calls
}

test('filtering by status sends ?status=new', async ({ page }) => {
  const calls = await mockSubs(page)
  await page.goto('/submissions')
  await expect(page.getByRole('link', { name: 'lead@example.com' })).toBeVisible()
  // visitor data renders as text, never markup
  await expect(page.getByText('<img src=x onerror=alert(1)>')).toBeVisible()

  await page.getByLabel('Status', { exact: true }).selectOption('new')
  await expect.poll(() => calls.some((c) => c.path === '/v1/submissions' && c.query.get('status') === 'new')).toBe(true)
  await expect(page.getByRole('link', { name: 'bo@example.com' })).toHaveCount(0)
  await expect(page).toHaveURL(/status=new/)
})

test('search is debounced and sent as q', async ({ page }) => {
  const calls = await mockSubs(page)
  await page.goto('/submissions')
  await expect(page.getByRole('link', { name: 'lead@example.com' })).toBeVisible()
  await page.getByLabel('Search').pressSequentially('acme', { delay: 20 })
  await expect.poll(() => calls.filter((c) => c.path === '/v1/submissions' && c.query.get('q') === 'acme').length).toBe(1)
  expect(calls.filter((c) => c.path === '/v1/submissions' && (c.query.get('q') ?? '').length > 0 && c.query.get('q') !== 'acme')).toHaveLength(0)
})

test('changing status on the detail page sends PATCH', async ({ page }) => {
  const calls = await mockSubs(page)
  await page.goto('/submissions/12')
  await expect(page.getByText('How can we help?')).toBeVisible()
  await page.getByLabel('Status').selectOption('qualified')
  await expect.poll(() => calls.find((c) => c.method === 'PATCH' && c.path === '/v1/submissions/12')?.body).toEqual({ status: 'qualified' })

  await page.getByLabel('Notes').fill('Promising')
  await page.getByLabel('Notes').blur()
  await expect.poll(() => calls.filter((c) => c.method === 'PATCH').at(-1)?.body).toEqual({ notes: 'Promising' })
  await expect(page.getByRole('link', { name: 'Reply by email' })).toHaveAttribute('href', /^mailto:lead@example\.com\?/)
})

test('export CSV carries the current filters', async ({ page }) => {
  const calls = await mockSubs(page)
  await page.goto('/submissions?status=new&form=contact')
  await expect(page.getByRole('link', { name: 'lead@example.com' })).toBeVisible()
  const download = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Export CSV' }).click()
  expect((await download).suggestedFilename()).toMatch(/^submissions-.*\.csv$/)
  const exp = calls.find((c) => c.path === '/v1/submissions/export.csv')!
  expect(exp.query.get('status')).toBe('new')
  expect(exp.query.get('form')).toBe('contact')
})

test('bulk status change patches each selected row', async ({ page }) => {
  const calls = await mockSubs(page)
  await page.goto('/submissions')
  await page.getByRole('checkbox', { name: 'Select all' }).check()
  await page.getByLabel('Set status of selected').selectOption('spam')
  await page.getByRole('button', { name: 'Apply' }).click()
  await expect.poll(() => calls.filter((c) => c.method === 'PATCH').map((c) => c.path).sort()).toEqual(['/v1/submissions/11', '/v1/submissions/12'])
})

test('a partial bulk failure keeps the failed rows selected and says how many', async ({ page }) => {
  await mockSubs(page, { failPatch: 11 })
  await page.goto('/submissions')
  await page.getByRole('checkbox', { name: 'Select all' }).check()
  await page.getByLabel('Set status of selected').selectOption('spam')
  await page.getByRole('button', { name: 'Apply' }).click()
  await expect(page.getByRole('alert')).toHaveText('1 submission could not be updated. It is still selected.')
  await expect(page.getByRole('checkbox', { name: 'Select row 11' })).toBeChecked()
  await expect(page.getByRole('checkbox', { name: 'Select row 12' })).not.toBeChecked()
})

test('a search already in the URL does not reset the page', async ({ page }) => {
  const calls = await mockSubs(page)
  await page.goto('/submissions?q=acme')
  await expect(page.getByRole('link', { name: 'lead@example.com' })).toBeVisible()
  // in-app navigation (as back/forward does) to another search on page 2: the search box echoes q
  await page.evaluate(() => (document.querySelector('#__nuxt') as any).__vue_app__.config.globalProperties.$router.push('/submissions?q=other&page=2'))
  await expect(page.getByLabel('Search')).toHaveValue('other')
  await page.waitForTimeout(600) // longer than the 300 ms debounce
  await expect(page).toHaveURL(/q=other&page=2|page=2&q=other/)
  expect(calls.filter((c) => c.path === '/v1/submissions' && c.query.get('q') === 'other').every((c) => c.query.get('page') === '2')).toBe(true)
})

test('a submission with no data still renders', async ({ page }) => {
  await mockSubs(page)
  await page.goto('/submissions/13')
  await expect(page.getByRole('heading', { name: 'Submission #13' })).toBeVisible()
})
