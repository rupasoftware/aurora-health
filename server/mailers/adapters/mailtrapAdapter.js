import { MailtrapClient } from 'mailtrap'

export function createMailtrapAdapter(options, Client = MailtrapClient) {
  const client = new Client(options)
  return async ({ from, to, replyTo, ...content }) => {
    const result = await client.send({
      ...content,
      from: { email: from },
      to: [{ email: to }],
      ...(replyTo ? { reply_to: { email: replyTo } } : {}),
    })
    return result.success === true
  }
}
