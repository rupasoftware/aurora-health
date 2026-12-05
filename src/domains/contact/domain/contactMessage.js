export function validateContact({ name, phone, replyByPhone, message }) {
  const errors = {}

  if (!name.trim()) errors.name = 'Informe seu nome.'
  if (!message.trim()) errors.message = 'Escreva uma pergunta.'
  if (replyByPhone) {
    const number = phone.trim()
    const digits = number.replace(/\D/g, '')
    if (!/^\+?[\d ()-]+$/.test(number) || digits.length < 7 || digits.length > 15) {
      errors.phone = 'Informe um telefone com 7 a 15 dígitos.'
    }
  }

  return errors
}
