import { describe, expect, it } from 'vitest'
import { safeRedirect } from '~/utils/redirect'

describe('safeRedirect', () => {
  it('keeps in-app paths and rejects anything that could leave the app', () => {
    expect(safeRedirect('/submissions?status=new')).toBe('/submissions?status=new')
    expect(safeRedirect(['/forms/contact'])).toBe('/forms/contact')
    expect(safeRedirect('https://evil.example')).toBe('/')
    expect(safeRedirect('//evil.example')).toBe('/')
    expect(safeRedirect('/\\evil.example')).toBe('/')
    expect(safeRedirect('/login')).toBe('/')
    expect(safeRedirect(undefined)).toBe('/')
  })
})
