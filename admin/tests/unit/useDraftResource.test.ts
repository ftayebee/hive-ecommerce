import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { useDraftResource } from '~/composables/useDraftResource'
import { API, clearCookies, stubNuxt, urlOf } from './helpers'

type Cfg = { title: string; fields: { name: string }[] }

const published: Cfg = { title: 'Contact', fields: [{ name: 'email' }] }

function resource(draft: Cfg | null = null) {
  return { key: 'contact', builtIn: true, published, draft, publishedVersion: 3, publishedAt: '2026-12-01T10:00:00Z', revisions: [] }
}

/** A tiny fake API for /v1/forms/contact with a server-side draft. */
function fakeApi() {
  let draft: Cfg | null = null
  return stubNuxt((url, opts) => {
    const method = String(opts?.method ?? 'GET').toUpperCase()
    if (url === '/v1/drafts') return draft ? [{ type: 'form', key: 'contact', title: draft.title, draftUpdatedAt: '2026-12-13T09:00:00Z', draftUpdatedBy: 'Ed' }] : []
    if (url === '/v1/forms/contact' && method === 'GET') return resource(draft)
    if (url === '/v1/forms/contact/draft' && method === 'PUT') { draft = opts!.body.config; return resource(draft) }
    if (url === '/v1/forms/contact/draft' && method === 'DELETE') { draft = null; return resource(null) }
    if (url === '/v1/forms/contact/publish' && method === 'POST') { draft = null; return { ...resource(null), deployment: { id: 9, status: 'queued' } } }
    if (url.startsWith('/v1/forms/contact/revisions/')) { draft = { ...published, title: 'Restored' }; return resource(draft) }
    throw new Error(`unmocked ${method} ${url}`)
  })
}

describe('useDraftResource', () => {
  beforeEach(() => { clearCookies(); document.cookie = 'XSRF-TOKEN=t; path=/' })
  afterEach(() => clearCookies())

  it('load() exposes published, draft and an editable copy (draft else published)', async () => {
    fakeApi()
    const r = useDraftResource<Cfg>('/v1/forms/contact')
    await r.load()
    expect(r.published.value).toEqual(published)
    expect(r.draft.value).toBeNull()
    expect(r.editable.value).toEqual(published)
    expect(r.editable.value).not.toBe(r.published.value) // a copy: edits never touch the published object
    expect(r.dirty.value).toBe(false)
  })

  it('dirty is true after a local edit and false after saveDraft, which PUTs to /draft', async () => {
    const { fetchMock } = fakeApi()
    const r = useDraftResource<Cfg>('/v1/forms/contact')
    await r.load()

    r.editable.value!.fields.push({ name: 'phone' })
    expect(r.dirty.value).toBe(true)

    await r.saveDraft(r.editable.value!)
    const put = fetchMock.mock.calls.find((c) => String(c[1]?.method).toUpperCase() === 'PUT')!
    expect(urlOf(put)).toBe(`${API}/v1/forms/contact/draft`)
    expect(put[1]!.body).toEqual({ config: { title: 'Contact', fields: [{ name: 'email' }, { name: 'phone' }] } })
    expect(r.draft.value?.fields.map((f) => f.name)).toEqual(['email', 'phone'])
    expect(r.dirty.value).toBe(false)
    expect(r.draftInfo.value).toEqual({ at: '2026-12-13T09:00:00Z', by: 'Ed' })
  })

  it('publish() POSTs to /publish and then reloads the resource', async () => {
    const { fetchMock } = fakeApi()
    const r = useDraftResource<Cfg>('/v1/forms/contact')
    await r.load()
    await r.saveDraft({ ...published, title: 'New title' })

    const before = fetchMock.mock.calls.length
    const res = await r.publish()
    const after = fetchMock.mock.calls.slice(before).map((c) => `${String(c[1]?.method ?? 'GET').toUpperCase()} ${c[0]}`)
    expect(after[0]).toBe('POST /v1/forms/contact/publish')
    expect(after).toContain('GET /v1/forms/contact')
    expect(after.indexOf('GET /v1/forms/contact')).toBeGreaterThan(0)
    expect(res).toMatchObject({ deployment: { id: 9 } })
    expect(r.draft.value).toBeNull()
    expect(r.dirty.value).toBe(false)
  })

  it('discard() DELETEs the draft and resets editable to published', async () => {
    const { fetchMock } = fakeApi()
    const r = useDraftResource<Cfg>('/v1/forms/contact')
    await r.load()
    await r.saveDraft({ ...published, title: 'Draft' })
    await r.discard()
    expect(fetchMock.mock.calls.some((c) => c[0] === '/v1/forms/contact/draft' && c[1]?.method === 'DELETE')).toBe(true)
    expect(r.editable.value).toEqual(published)
    expect(r.dirty.value).toBe(false)
  })

  it('restore(id) POSTs to the revision restore endpoint and loads the restored draft', async () => {
    const { fetchMock } = fakeApi()
    const r = useDraftResource<Cfg>('/v1/forms/contact')
    await r.load()
    await r.restore(42)
    expect(fetchMock.mock.calls.some((c) => c[0] === '/v1/forms/contact/revisions/42/restore' && c[1]?.method === 'POST')).toBe(true)
    expect(r.editable.value?.title).toBe('Restored')
  })
})
