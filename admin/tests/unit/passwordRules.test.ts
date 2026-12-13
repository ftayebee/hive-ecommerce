import { describe, expect, it } from 'vitest'
import { passwordProblem } from '~/utils/password'

describe('passwordProblem', () => {
  it('requires at least 12 characters and a matching confirmation', () => {
    expect(passwordProblem('', '')).toBe('Enter a password of at least 12 characters.')
    expect(passwordProblem('short-pw-11', 'short-pw-11')).toBe('Use at least 12 characters.')
    expect(passwordProblem('twelve-chars', 'twelve-charz')).toBe('The two passwords do not match.')
    expect(passwordProblem('twelve-chars', 'twelve-chars')).toBeNull()
  })
})
