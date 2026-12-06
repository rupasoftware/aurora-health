import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseContact } from '../../../server/domains/contact/validators/contactValidator.js'
import { contactWithEmail, contactWithPhone } from '../../fixtures/contact.js'

test('normaliza o contato e valida apenas o canal de retorno escolhido', () => {
  assert.deepEqual(parseContact({ ...contactWithEmail, name: ' Ana Silva ', phone: '' }), {
    ...contactWithEmail, phone: '', replyTime: '',
  })
  assert.deepEqual(parseContact(contactWithPhone), contactWithPhone)
  assert.equal(parseContact({ ...contactWithEmail, email: 'invalido' }), undefined)
  assert.equal(parseContact({ ...contactWithPhone, phone: '123' }), undefined)
})
