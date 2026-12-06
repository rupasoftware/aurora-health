import assert from 'node:assert/strict'
import { test } from 'node:test'
import { auditEmail } from '@emailens/engine'
import { formatContactEmail } from '../../src/domains/contact/application/formatContactEmail.js'
import { renderTemplate } from '../../src/shared/email/utils/renderTemplate.js'

const minimumScore = 95
const contact = {
  name: 'Ana Silva',
  topic: 'Serviços',
  specialty: 'Cardiologia',
  doctor: 'Dra. Maria',
  message: 'Gostaria de saber os horários de atendimento.\nObrigada!',
}
const templates = {
  'Contato com retorno por e-mail': formatContactEmail({
    ...contact, email: 'ana@example.com', replyByPhone: false,
  }).html,
  'Contato com retorno por telefone': formatContactEmail({
    ...contact, phone: '(11) 91234-5678', replyByPhone: true, replyTime: 'Manhã',
  }).html,
  'Confirmação': renderTemplate('confirmation', { title: 'Mensagem recebida', name: contact.name }),
}

for (const [name, html] of Object.entries(templates)) {
  test(name, async (t) => {
    const { compatibility } = await auditEmail(html, { targetingPolicy: 'strict' })
    const scores = Object.entries(compatibility.scores)
    assert.ok(scores.length, 'O Emailens não retornou notas por cliente de e-mail')

    const lowestScore = Math.min(...scores.map(([, result]) => result.score))
    t.diagnostic(`Menor nota: ${lowestScore}/100 em ${scores.length} clientes`)
    const failures = scores
      .filter(([, result]) => !Number.isFinite(result.score) || result.score < minimumScore)
      .map(([client, result]) => `${client}: ${result.score}/100`)
    assert.deepEqual(failures, [], `Nota mínima de ${minimumScore}/100 por cliente`)
  })
}
