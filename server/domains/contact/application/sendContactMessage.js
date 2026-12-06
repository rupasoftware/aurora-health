import { createContactMailer } from '../../../mailers/contactMailer.js'
import { formatContactEmail } from './formatContactEmail.js'

export function createSendContactMessage(env, Client) {
  const sendEmail = createContactMailer(env, Client)
  return (contact) => sendEmail(formatContactEmail(contact), contact.replyByPhone ? undefined : contact.email)
}
