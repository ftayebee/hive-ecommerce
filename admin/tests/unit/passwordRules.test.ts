import { describe, expect, it } from 'vitest'
import { passwordProblem } from '~/utils/password'

describe('passwordProblem', () => {
  it('requires at least 7 characters and a matching confirmation', () => {
    expect(passwordProblem('', '')).toBe('Enter a password of at least 7 characters.')
    expect(passwordProblem('short6', 'short6')).toBe('Use at least 7 characters.')
    expect(passwordProblem('twelve-chars', 'twelve-charz')).toBe('The two passwords do not match.')
    expect(passwordProblem('twelve-chars', 'twelve-chars')).toBeNull()
  })
})
