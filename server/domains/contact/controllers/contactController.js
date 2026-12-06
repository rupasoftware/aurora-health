import { Buffer } from 'node:buffer'
import { parseContact } from '../validators/contactValidator.js'

const bodyLimit = 16384
const deliveryStatus = { sent: 204, unconfigured: 503, failed: 502 }

export function createContactController(sendContactMessage, allowRequest) {
  return async (request, response) => {
    const finish = (status) => response.writeHead(status, { 'Cache-Control': 'no-store' }).end()
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST')
      return finish(405)
    }
    if (request.headers['sec-fetch-site'] === 'cross-site') return finish(403)
    if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') return finish(415)
    if (!allowRequest(request.socket.remoteAddress)) {
      response.setHeader('Retry-After', '60')
      return finish(429)
    }

    const chunks = []
    let size = 0
    let fields
    try {
      for await (const chunk of request.iterator({ destroyOnReturn: false })) {
        size += chunk.length
        if (size > bodyLimit) {
          response.setHeader('Connection', 'close')
          return finish(413)
        }
        chunks.push(chunk)
      }
      fields = parseContact(JSON.parse(Buffer.concat(chunks).toString('utf8')))
    } catch {
      return finish(400)
    }
    if (!fields) return finish(400)

    const delivery = await sendContactMessage(fields)
    return finish(deliveryStatus[delivery])
  }
}
