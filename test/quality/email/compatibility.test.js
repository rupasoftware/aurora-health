import assert from 'node:assert/strict'
import { test } from 'node:test'
import { checkEmailQuality, minimumScore } from '../../../scripts/quality/check-email-quality.js'
import { formatContactEmail } from '../../../server/domains/contact/application/formatContactEmail.js'
import { renderTemplate } from '../../../server/mailers/utils/renderTemplate.js'
import { contactWithEmail, contactWithPhone } from '../../fixtures/contact.js'

const templates = {
  'Contato com retorno por e-mail': formatContactEmail(contactWithEmail).html,
  'Contato com retorno por telefone': formatContactEmail(contactWithPhone).html,
  'Confirmação': renderTemplate('confirmation', { title: 'Mensagem recebida', name: contactWithEmail.name }),
}

for (const [name, html] of Object.entries(templates)) {
  test(name, async (t) => {
    const { clients, lowestScore, failures } = await checkEmailQuality(html)
    t.diagnostic(`Menor nota: ${lowestScore}/100 em ${clients} clientes`)
    assert.deepEqual(failures, [], `Nota mínima de ${minimumScore}/100 por cliente`)
  })
}
