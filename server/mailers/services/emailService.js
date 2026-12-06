import { getEmailConfig } from '../../config/email.js'
import { createMailtrapAdapter } from '../adapters/mailtrapAdapter.js'

export function createEmailService(env, Client) {
  const config = getEmailConfig(env)
  const send = config && createMailtrapAdapter(config.options, Client)

  return async (message) => {
    if (!send) return 'unconfigured'

    try {
      return await send({ ...message, from: config.from, to: config.to }) ? 'sent' : 'failed'
    } catch {
      return 'failed'
    }
  }
}
