// Unit tests for the contact form validation and the generated email draft.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { prepareContactDraft } from '../../src/domains/contact/application/prepareContactDraft.js'
import { validateContact } from '../../src/domains/contact/domain/contactMessage.js'

// The phone is only validated when the visitor selects a phone reply.
test('valida o método de retorno ativo e rejeita perguntas em branco', () => {
  const fields = { name: 'Visitante', message: '   ', phone: '123', replyByPhone: false }
  assert.deepEqual(validateContact(fields), { message: 'Escreva uma pergunta.' })
  assert.deepEqual(validateContact({ ...fields, replyByPhone: true }), {
    message: 'Escreva uma pergunta.',
    phone: 'Informe um telefone com 7 a 15 dígitos.',
  })
})

// Every selected field should end up in the mailto: subject/body.
test('inclui os dados de contato escolhidos no rascunho de e-mail', () => {
  const draft = new URL(
    prepareContactDraft(
      {
        name: ' Ana & João ',
        replyByPhone: true,
        phone: '(11) 0000-0000',
        replyTime: 'Manhã',
        topic: 'Serviços',
        specialty: 'Ginecologia e Obstetrícia',
        message: ' Posso enviar uma pergunta? ',
      },
      'contato@aurora-health.example',
    ),
  )

  assert.equal(draft.protocol, 'mailto:')
  assert.equal(draft.pathname, 'contato@aurora-health.example')
  assert.equal(draft.searchParams.get('subject'), 'Pergunta à clínica: Serviços')
  assert.equal(
    draft.searchParams.get('body'),
    [
      'Nome: Ana & João',
      'Retorno por telefone: (11) 0000-0000',
      'Horário preferido para retorno: Manhã',
      'Especialidade: Ginecologia e Obstetrícia',
      '',
      'Posso enviar uma pergunta?',
    ].join('\r\n'),
  )
})
