import { createEmailService } from '../../../shared/email/services/emailService.js'
import { formatContactEmail } from '../application/formatContactEmail.js'

export function createEmailDelivery(env, Client) {
  const sendEmail = createEmailService(env, Client)
  return (contact) => sendEmail(() => ({
    ...formatContactEmail(contact),
    ...(contact.replyByPhone ? {} : { reply_to: { email: contact.email } }),
  }))
}
