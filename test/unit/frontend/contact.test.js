import assert from 'node:assert/strict'
import { test } from 'node:test'
import { validateContact } from '../../../src/domains/contact/domain/contactMessage.js'

// The phone is only validated when the visitor selects a phone reply.
test('valida o método de retorno ativo e rejeita perguntas em branco', () => {
  const fields = { name: 'Visitante', message: '   ', phone: '123', replyByPhone: false }
  assert.deepEqual(validateContact(fields), { message: 'Escreva uma pergunta.' })
  assert.deepEqual(validateContact({ ...fields, replyByPhone: true }), {
    message: 'Escreva uma pergunta.',
    phone: 'Informe um telefone com 7 a 15 dígitos.',
  })
})
