import { rateLimitAtProxy } from '../config/env.js'
import { createSendContactMessage } from '../domains/contact/application/sendContactMessage.js'
import { createContactController } from '../domains/contact/controllers/contactController.js'
import { withErrorHandler } from '../middleware/errorHandler.js'
import { createRateLimiter } from '../middleware/rateLimiter.js'

export const contactPath = '/api/contact'

export function createContactHandler(env, Client) {
  const sendContactMessage = createSendContactMessage(env, Client)
  const allowRequest = rateLimitAtProxy(env) ? () => true : createRateLimiter()
  return withErrorHandler(createContactController(sendContactMessage, allowRequest))
}
