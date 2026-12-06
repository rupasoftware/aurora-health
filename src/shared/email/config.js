export function getEmailConfig(env) {
  const token = env.MAILTRAP_API_TOKEN?.trim()
  const from = env.CONTACT_EMAIL_FROM?.trim()
  const to = env.CONTACT_EMAIL_TO?.trim()
  const mode = env.MAILTRAP_MODE?.trim() || 'sandbox'
  if (!token || !from || !to) return
  if (mode === 'production') return { options: { token }, from, to }
  if (mode !== 'sandbox') return

  const inbox = env.MAILTRAP_INBOX_ID?.trim()
  const sandboxId = Number(inbox)
  if (!/^\d+$/.test(inbox ?? '') || !Number.isSafeInteger(sandboxId) || sandboxId < 1) return
  return { options: { token, sandbox: true, sandboxId }, from, to }
}
