/** Only same-app paths are allowed as a post-login redirect (no //host or scheme). */
export function safeRedirect(value: unknown, fallback = '/'): string {
  const v = Array.isArray(value) ? value[0] : value
  if (typeof v !== 'string' || !v.startsWith('/') || v.startsWith('//') || v.startsWith('/\\')) return fallback
  if (['/login', '/two-factor'].some((p) => v === p || v.startsWith(`${p}?`))) return fallback
  return v
}
