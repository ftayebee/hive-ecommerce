import { expect, test } from '@playwright/test'
import { editor, mockSignedIn } from './mockAdmin'

const daily = Array.from({ length: 30 }, (_, i) => ({ date: `2026-11-${String(i + 1).padStart(2, '0')}`, count: i % 4 }))

test('dashboard shows KPIs, chart, latest leads, pending drafts and last deployment', async ({ page }) => {
  await mockSignedIn(page, editor, (c) => {
    if (c.path === '/v1/dashboard') {
      return {
        leads: { thisWeek: 12, lastWeek: 8, daily },
        latestSubmissions: [{ id: 3, form: 'contact', status: 'new', notes: null, page: null, data: { name: '<b>Eve</b>', email: 'eve@example.com' }, formVersion: 1, createdAt: '2026-12-12T10:00:00Z' }],
        pendingDrafts: 1,
        lastDeployment: { id: 4, status: 'success', reason: 'Form contact published', user: 'Ada Min', runUrl: null, message: null, createdAt: '2026-12-12T09:00:00Z', dispatchedAt: null, startedAt: null, finishedAt: '2026-12-12T09:03:00Z' },
      }
    }
    if (c.path === '/v1/drafts') return [{ type: 'form', key: 'contact', title: 'Contact', draftUpdatedAt: '2026-12-12T08:00:00Z', draftUpdatedBy: 'Ed Itor' }]
    return undefined
  })
  await page.goto('/')
  await expect(page.getByTestId('kpi-leads')).toContainText('12')
  await expect(page.getByTestId('kpi-leads')).toContainText('+50%')
  await expect(page.getByRole('img', { name: /Leads per day/ })).toBeVisible()
  await expect(page.getByText('<b>Eve</b>')).toBeVisible()
  await expect(page.getByRole('link', { name: /Contact/ }).filter({ hasText: 'Ed Itor' })).toHaveAttribute('href', '/forms/contact')
  await expect(page.getByTestId('last-deployment')).toContainText('Form contact published')
})
