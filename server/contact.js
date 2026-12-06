import { Buffer } from 'node:buffer'
import { createEmailDelivery } from '../src/domains/contact/adapters/emailDelivery.js'
import { contactForm } from '../src/domains/contact/content.js'
import { validateContact } from '../src/domains/contact/domain/contactMessage.js'

const emailPattern = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i
const fieldLimits = { name: 100, email: 254, phone: 26, replyTime: 20, topic: 50, specialty: 100, doctor: 100, message: 1500 }
const bodyLimit = 16384
const deliveryStatus = { sent: 204, unconfigured: 503, failed: 502 }

function parseContact(input) {
  if (!input || typeof input.replyByPhone !== 'boolean') return
  const fields = { replyByPhone: input.replyByPhone }
  for (const [field, limit] of Object.entries(fieldLimits)) {
    const value = input[field] ?? ''
    if (typeof value !== 'string' || value.length > limit) return
    fields[field] = value.trim()
  }
  if (!Object.values(contactForm.topics).includes(fields.topic)) return
  if (fields.replyTime && !contactForm.replyTimes.includes(fields.replyTime)) return
  if (!fields.replyByPhone && !emailPattern.test(fields.email)) return
  if (Object.keys(validateContact(fields)).length === 0) return fields
}

export const contactPath = '/api/contact'

export function createContactHandler(env, Client) {
  const sendContactEmail = createEmailDelivery(env, Client)

  return async (request, response) => {
    const finish = (status) => response.writeHead(status, { 'Cache-Control': 'no-store' }).end()
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST')
      return finish(405)
    }
    if (request.headers['sec-fetch-site'] === 'cross-site') return finish(403)
    if (request.headers['content-type']?.split(';')[0].trim() !== 'application/json') return finish(415)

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

    const delivery = await sendContactEmail(fields)
    return finish(deliveryStatus[delivery])
  }
}
