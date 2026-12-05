import { expect, test } from '@playwright/test'
import { routes } from '../../src/app/router/routes.js'

test('mantém os controles do cabeçalho dentro da tela em larguras estreitas', async ({ page }) => {
  for (const width of [320, 360, 768, 1024, 1200]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('main h1')).toBeVisible()
    await page.evaluate('document.fonts.ready')

    const header = page.locator('.mainmenu-area')
    const contact = header.getByRole('link', { name: 'Envie uma pergunta' })
    await expect(contact).toBeInViewport({ ratio: 1 })

    if (width >= 768) {
      const firstLink = header.getByRole('link', { name: 'Início', exact: true })
      const lastLink = header.getByRole('link', { name: 'Fale conosco', exact: true })
      await expect(lastLink).toBeInViewport({ ratio: 1 })
      await expect.poll(async () => {
        return Math.abs((await lastLink.boundingBox()).y - (await firstLink.boundingBox()).y)
      }, { message: `Os links devem ficar na mesma linha a ${width}px` }).toBeLessThan(2)
    }
  }

  await page.setViewportSize({ width: 768, height: 900 })
  await page.goto('/medicos')
  await expect(page.locator('main h1')).toBeVisible()
  const navigation = page.getByRole('navigation', { name: 'Menu principal' })
  const firstLink = navigation.getByRole('link', { name: 'Início', exact: true })
  const lastLink = navigation.getByRole('link', { name: 'Fale conosco', exact: true })
  await page.evaluate('document.fonts.ready')
  await expect.poll(async () => {
    return Math.abs((await lastLink.boundingBox()).y - (await firstLink.boundingBox()).y)
  }).toBeLessThan(2)

  await page.setViewportSize({ width: 320, height: 900 })
  await page.locator('.mainmenu-area').getByRole('link', { name: 'Envie uma pergunta' }).click()
  await expect(page).toHaveURL(/\/contato#mensagem$/)
})

test('abre todas as rotas migradas com conteúdo e recursos', async ({ page }) => {
  test.setTimeout(90000)
  const failures = []
  page.on('pageerror', (error) => failures.push(error.message))
  page.on('response', (response) => {
    if (response.status() >= 400 && new URL(response.url()).pathname.startsWith('/medics/')) {
      failures.push(response.url())
    }
  })

  for (const route of routes) {
    for (const path of [route.path, ...(route.alias ?? [])]) {
      await page.goto(path, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('main h1'), path).toBeVisible()
      await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
      await expect(page).toHaveTitle(
        route.meta.title === 'Aurora Health' ? 'Aurora Health' : route.meta.title + ' | Aurora Health',
      )
    }
  }

  await page.goto('/unknown-page')
  await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible()
  expect(failures).toEqual([])
})

test('abre uma especialidade pelo menu e preenche o contexto do formulário', async ({ page, isMobile }) => {
  await page.goto('/')
  if (isMobile) await page.getByRole('button', { name: 'Abrir ou fechar o menu' }).click()

  await page.getByRole('button', { name: 'Submenu de serviços' }).focus()
  await page.keyboard.press('Enter')
  await page.getByRole('navigation').getByRole('link', { name: 'Cardiologia' }).click()
  await expect(page).toHaveURL(/\/servicos\/detalhes\/37$/)
  await page.locator('main').locator('a[href*="especialidade=37"]').first().click()
  await expect(page.getByLabel('Especialidade (opcional)')).toHaveValue('37')
  await expect(page.getByLabel('Assunto')).toHaveValue('Serviços')
  await page.getByLabel('Como prefere receber a resposta?').selectOption('phone')
  await expect(page.getByLabel('Seu e-mail')).toBeHidden()
  await expect(page.getByLabel('Seu telefone')).toBeEnabled()
})

test('alterna relatos, abre a galeria e navega pelos cartões de médicos', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Próximos perfis' }).click()
  await expect(page.getByRole('button', { name: 'Perfis anteriores' })).toBeEnabled()
  await page.getByRole('button', { name: 'Mostrar avaliação de exemplo 2' }).click()
  await expect(page.getByText('Visitante Exemplo 02')).toBeVisible()

  await page.getByRole('button', { name: 'Abrir Recepção' }).click()
  const gallery = page.getByRole('dialog', { name: 'Galeria' })
  await expect(gallery).toBeVisible()
  await gallery.getByRole('button', { name: 'Próxima foto' }).click()
  await expect(gallery.getByRole('img')).toHaveAccessibleName('Consultório imagem ilustrativa')
  await page.keyboard.press('Escape')
  await expect(gallery).toBeHidden()
})

test('abre a equipe pelo menu e mantém o contexto do perfil ao navegar', async ({
  page,
  isMobile,
}) => {
  await page.goto('/')
  if (isMobile) await page.getByRole('button', { name: 'Abrir ou fechar o menu' }).click()
  await page
    .getByRole('navigation', { name: 'Menu principal' })
    .getByRole('link', { name: 'Médicos', exact: true })
    .click()
  await expect(page).toHaveURL(/\/medicos$/)
  await expect(page.getByRole('button', { name: 'Submenu de médicos', includeHidden: true })).toHaveCount(0)
  await page.getByRole('link', { name: 'Ver perfil completo: Perfil médico 02' }).click()
  await expect(page.getByRole('heading', { name: 'Perfil médico 02', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ver perfil completo: Perfil médico 01' })).toBeVisible()
  await page.getByRole('link', { name: 'Pergunte sobre este perfil' }).click()
  await expect(page.getByLabel('Profissional (opcional)')).toHaveValue('12')
  await expect(page.getByLabel('Assunto')).toHaveValue('Médicos')
})

test('preserva links legados com contexto e âncora de contato', async ({ page }) => {
  await page.goto('/contactus?doctor=12&specialty=38#contact-message')
  await expect(page.getByLabel('Profissional (opcional)')).toHaveValue('12')
  await expect(page.getByLabel('Especialidade (opcional)')).toHaveValue('38')
})

test('reutiliza cartões e mantém cabeçalho e rodapé consistentes entre páginas', async ({ page }) => {
  await page.goto('/')
  const footer = page.getByRole('contentinfo')
  const footerText = await footer.textContent()
  const layoutBlocks = page.locator('.top-bar-area > .container, .mainmenu-area > .container, .home-footer-grid')
  const layoutWidths = () => layoutBlocks.evaluateAll((blocks) =>
    blocks.map((block) => block.getBoundingClientRect().width),
  )
  const homeWidths = await layoutWidths()
  expect(homeWidths).toHaveLength(3)
  expect(homeWidths).toEqual(Array(3).fill(homeWidths[0]))
  const homeArticle = page.locator('.editorial-article-card').first()
  const articleTitle = await homeArticle.getByRole('heading').innerText()
  const articleSummary = await homeArticle.locator('p').innerText()

  await page.goto('/blog')
  const listingArticle = page.locator('.editorial-article-card').filter({ hasText: articleTitle })
  await expect(listingArticle.locator('p')).toHaveText(articleSummary)
  await expect(footer).toHaveText(footerText)
  await expect.poll(layoutWidths).toEqual(homeWidths)
  await listingArticle.getByRole('link').click()
  await expect(page.locator('main h1')).toHaveText(articleTitle)
  await expect(page.locator('main .home-lead')).toHaveText(articleSummary)
  await expect(page.locator('.editorial-guide-copy > section')).toHaveCount(3)

  await page.goto('/servicos')
  const listingService = page.locator('.home-service-card').filter({
    has: page.getByRole('heading', { name: 'Laboratório', exact: true }),
  })
  const serviceSummary = await listingService.locator('p').innerText()
  await page.goto('/servicos/detalhes/37')
  const relatedService = page.locator('.clinic-directory-related .home-service-card').filter({
    has: page.getByRole('heading', { name: 'Laboratório', exact: true }),
  })
  await expect(relatedService.locator('p')).toHaveText(serviceSummary)
  await expect(page.locator('.clinic-doctor-summary').getByRole('heading')).toHaveText('Perfil médico 07')
  await expect(footer).toHaveText(footerText)
})
