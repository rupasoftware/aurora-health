export const serverEnvPrefixes = ['MAILTRAP_', 'CONTACT_EMAIL_', 'CONTACT_RATE_LIMIT_']

export function rateLimitAtProxy(env) {
  return env.CONTACT_RATE_LIMIT_AT_PROXY === '1'
}
