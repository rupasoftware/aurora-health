// Contact form validation rules. Returned messages are user-facing (pt-BR).
const PHONE_PATTERN = /^\+?[\d ()-]+$/
const MIN_PHONE_DIGITS = 7
const MAX_PHONE_DIGITS = 15

function isValidPhone(number) {
  const digits = number.replace(/\D/g, '')
  return PHONE_PATTERN.test(number) && digits.length >= MIN_PHONE_DIGITS && digits.length <= MAX_PHONE_DIGITS
}

export function validateContact({ name, phone, replyByPhone, message }) {
  const errors = {}

  if (!name.trim()) errors.name = 'Informe seu nome.'
  if (!message.trim()) errors.message = 'Escreva uma pergunta.'

  // Phone is only required when the visitor chooses a phone reply.
  if (replyByPhone && !isValidPhone(phone.trim())) {
    errors.phone = 'Informe um telefone com 7 a 15 dígitos.'
  }

  return errors
}
