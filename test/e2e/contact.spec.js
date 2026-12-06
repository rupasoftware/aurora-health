import { expect, test } from '@playwright/test'

test('envia o formulário de contato e mantém a pergunta quando há falha', async ({ page }) => {
  let status = 502
  await page.route('**/api/contact', async (route) => {
    expect(route.request().method()).toBe('POST')
    expect(route.request().postDataJSON()).toMatchObject({
      name: 'Ana', email: 'ana@example.com', message: 'Qual é o horário?', replyByPhone: false,
    })
    await route.fulfill({ status })
  })

  await page.goto('/contato')
  const message = page.getByLabel('Sua pergunta')
  const submit = page.getByRole('button', { name: 'Enviar mensagem' })
  const feedback = page.locator('.clinic-contact-panel [role="status"]')
  await page.getByLabel('Seu nome').fill('Ana')
  await page.getByLabel('Seu e-mail').fill('ana@example.com')
  await message.fill('Qual é o horário?')
  await submit.click()
  await expect(feedback).toContainText('Não foi possível enviar')
  await expect(feedback.locator('.fa-exclamation-circle')).toBeVisible()
  await expect(message).toHaveValue('Qual é o horário?')

  status = 204
  await submit.click()
  await expect(feedback).toContainText('Mensagem enviada')
  await expect(feedback.locator('.fa-check-circle-o')).toBeVisible()
  await expect(message).toHaveValue('')
})
