import { getEmailConfig } from '../../../config/email.js'
import { createRateLimiter } from '../../../middleware/rateLimiter.js'
import { buildContactEmail } from '../application/buildContactEmail.js'
import { parseContact } from '../validators/contactValidator.js'

const bodyLimit = 16384

export function createPagesContactHandler(renderer) {
  const allowClient = createRateLimiter()
  const allowDelivery = createRateLimiter({ limit: 20, windowMs: 3600000 })

  return async ({ request, env }) => {
    const respond = (status, headers) => new Response(null, { status, headers: { 'Cache-Control': 'no-store', ...headers } })
    if (request.method !== 'POST') return respond(405, { Allow: 'POST' })
    const origin = request.headers.get('Origin')
    if (request.headers.get('Sec-Fetch-Site') === 'cross-site' || (origin && origin !== new URL(request.url).origin)) return respond(403)
    if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json') return respond(415)
    if (Number(request.headers.get('Content-Length')) > bodyLimit) return respond(413)
    if (!allowClient(request.headers.get('CF-Connecting-IP') || 'local')) return respond(429, { 'Retry-After': '60' })

    const reader = request.body?.getReader()
    if (!reader) return respond(400)
    const buffer = new Uint8Array(bodyLimit)
    let size = 0
    let contact
    try {
      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        if (size + value.length > bodyLimit) {
          await reader.cancel()
          return respond(413)
        }
        buffer.set(value, size)
        size += value.length
      }
      contact = parseContact(JSON.parse(new TextDecoder().decode(buffer.subarray(0, size))))
    } catch {
      return respond(400)
    } finally {
      reader.releaseLock()
    }
    if (!contact) return respond(400)

    const config = getEmailConfig(env)
    if (!config) return respond(503)
    if (!allowDelivery('mailtrap')) return respond(429, { 'Retry-After': '3600' })
    try {
      const response = await fetch('https://sandbox.api.mailtrap.io/api/send/' + config.options.sandboxId, {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + config.options.token, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...buildContactEmail(contact, renderer),
          from: { email: config.from },
          to: [{ email: config.to }],
          ...(contact.replyByPhone ? {} : { reply_to: { email: contact.email } }),
        }),
        redirect: 'manual',
        signal: AbortSignal.timeout(15000),
      })
      return respond(response.ok && (await response.json()).success === true ? 204 : 502)
    } catch {
      return respond(502)
    }
  }
}
