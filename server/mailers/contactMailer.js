import { createEmailService } from './services/emailService.js'

export function createContactMailer(env, Client) {
  const sendEmail = createEmailService(env, Client)
  return (message, replyTo) => sendEmail({ ...message, replyTo })
}
