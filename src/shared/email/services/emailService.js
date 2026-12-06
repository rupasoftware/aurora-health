import { MailtrapClient } from 'mailtrap'
import { getEmailConfig } from '../config.js'

export function createEmailService(env, Client = MailtrapClient) {
  const config = getEmailConfig(env)
  const client = config && new Client(config.options)

  return async (buildMessage) => {
    if (!client) return 'unconfigured'

    try {
      const result = await client.send({
        ...buildMessage(),
        from: { email: config.from },
        to: [{ email: config.to }],
      })
      return result.success === true ? 'sent' : 'failed'
    } catch {
      return 'failed'
    }
  }
}
