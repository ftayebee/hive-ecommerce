/** Mirrors the API rule (min 12, confirmed) so users see the problem before submitting. */
export const PASSWORD_MIN = 12

export function passwordProblem(password: string, confirmation: string): string | null {
  if (!password) return `Enter a password of at least ${PASSWORD_MIN} characters.`
  if (password.length < PASSWORD_MIN) return `Use at least ${PASSWORD_MIN} characters.`
  if (password !== confirmation) return 'The two passwords do not match.'
  return null
}
