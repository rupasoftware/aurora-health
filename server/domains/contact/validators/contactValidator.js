import { contactForm } from '../../../../src/domains/contact/data/content.js'
import { validateContact } from '../../../../src/domains/contact/domain/contactMessage.js'

const emailPattern = /^[a-z\d.!#$%&'*+/=?^_`{|}~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i
const fieldLimits = { name: 100, email: 254, phone: 26, replyTime: 20, topic: 50, specialty: 100, doctor: 100, message: 1500 }

export function parseContact(input) {
  if (!input || typeof input.replyByPhone !== 'boolean' || (input.website != null && input.website !== '')) return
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
