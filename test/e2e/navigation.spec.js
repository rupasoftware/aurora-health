// End-to-end navigation checks for the public site (Playwright).
import { expect, test } from '@playwright/test'
import { routes } from '../../src/app/router/routes.js'

// Header links must stay usable from mobile to desktop widths.
test('mantém os controles do cabeçalho dentro da tela em larguras estreitas', async ({ page }) => {
  for (const width of [320, 360, 768, 1024, 1200]) {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('main h1')).toBeVisible()
    await page.evaluate('document.fonts.ready')
    const hero = page.locator('.ref-hero-photo')
    const expectedHero = width <= 600 ? 'family-consultation-mobile.webp' : 'family-consultation.webp'
    await expect.poll(() => hero.evaluate(image => new URL(image.currentSrc).pathname.split('/').pop()))
      .toBe(expectedHero)

    const header = page.locator('.mainmenu-area')
    const contact = header.getByRole('link', { name: 'Envie uma pergunta' })
    await expect(contact).toBeInViewport({ ratio: 1 })

    if (width < 768) {
      await header.getByRole('button', { name: 'Abrir ou fechar o menu' }).click()
      const currentLink = header.getByRole('link', { name: 'Início', exact: true })
      await expect(currentLink).toHaveCSS('color', 'rgb(0, 59, 70)')
      const aboutLink = header.getByRole('link', { name: 'Sobre nós', exact: true })
      await expect(aboutLink).toHaveCSS('color', 'rgb(25, 28, 29)')
      await aboutLink.hover()
      await expect(aboutLink).toHaveCSS('color', 'rgb(0, 59, 70)')
    } else {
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

// Every canonical route and alias must render content and load its assets.
test('abre todas as rotas migradas com conteúdo e recursos', async ({ page }) => {
  test.setTimeout(90000)
  const failures = []
  page.on('pageerror', (error) => failures.push(error.message))
  page.on('console', (message) => {
    if (['error', 'warning'].includes(message.type()) && /hydration/i.test(message.text())) failures.push(message.text())
  })
  page.on('response', (response) => {
    if (response.status() >= 400 && /^\/(legacy|vendors|fonts)\//.test(new URL(response.url()).pathname)) {
      failures.push(response.url())
    }
  })

  for (const route of routes) {
    for (const path of [route.path, ...(route.alias ?? [])]) {
      await page.goto(path, { waitUntil: 'domcontentloaded' })
      await expect(page.locator('main h1'), path).toBeVisible()
      await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
      await expect(page.locator('head > meta[name="description"]')).toHaveCount(1)
      await expect(page).toHaveTitle(
        route.meta.title === 'Aurora Health' ? 'Aurora Health' : route.meta.title + ' | Aurora Health',
      )
    }
  }

  const notFound = await page.goto('/unknown-page')
  expect(notFound.status()).toBe(404)
  await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible()
  expect(failures).toEqual([])
})

test('entrega o conteúdo principal de todas as rotas sem JavaScript', async ({ browser }) => {
  test.setTimeout(90000)
  const context = await browser.newContext({ javaScriptEnabled: false })
  try {
    const page = await context.newPage()
    for (const { path } of routes) {
      const response = await page.goto(path, { waitUntil: 'domcontentloaded' })
      expect(response.status(), path).toBe(200)
      await expect(page.locator('main h1'), path).toBeVisible()
    }
  } finally {
    await context.close()
  }
})

// The services submenu should pre-fill the matching specialty in the contact form.
test('abre uma especialidade pelo menu e preenche o contexto do formulário', async ({ page, isMobile }) => {
  await page.goto('/')
  if (isMobile) await page.getByRole('button', { name: 'Abrir ou fechar o menu' }).click()

  const navigation = page.getByRole('navigation', { name: 'Menu principal' })
  const services = navigation.getByRole('button', { name: 'Serviços', exact: true })
  await expect(navigation.getByRole('link', { name: 'Serviços', exact: true })).toHaveCount(0)
  await services.click()
  await expect(page).toHaveURL(/\/$/)
  await expect(services).toHaveAttribute('aria-expanded', 'true')
  await services.click()
  await expect(services).toHaveAttribute('aria-expanded', 'false')
  await services.press('Enter')
  await page.getByRole('navigation').getByRole('link', { name: 'Ver todas as especialidades' }).click()
  await expect(page).toHaveURL(/\/servicos$/)
  await expect(page.getByRole('heading', { name: 'Nossos serviços', level: 1 })).toBeVisible()

  if (isMobile) await page.getByRole('button', { name: 'Abrir ou fechar o menu' }).click()
  await services.press('Enter')
  await page.getByRole('navigation').getByRole('link', { name: 'Cardiologia' }).click()
  await expect(page).toHaveURL(/\/servicos\/detalhes\/cardiologia$/)
  await page.locator('main').locator('a[href*="especialidade=cardiologia"]').first().click()
  await expect(page.getByLabel('Especialidade (opcional)')).toHaveValue('37')
  await expect(page.getByLabel('Assunto')).toHaveValue('Serviços')
  await page.getByLabel('Como prefere receber a resposta?').selectOption('phone')
  await expect(page.getByLabel('Seu e-mail')).toBeHidden()
  await expect(page.getByLabel('Seu telefone')).toBeEnabled()
})

// Reviews, gallery lightbox, and the doctor carousel on the home/about pages.
test('alterna relatos, abre a galeria e navega pelos cartões de médicos', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('button', { name: 'Próximos perfis' }).click()
  await expect(page.getByRole('button', { name: 'Perfis anteriores' })).toBeEnabled()
  await page.getByRole('button', { name: 'Mostrar avaliação de exemplo 2' }).click()
  await expect(page.getByText('Patrícia L. M.')).toBeVisible()

  await page.getByRole('link', { name: /Saiba mais sobre nós/ }).click()
  await page.getByRole('button', { name: 'Abrir Recepção' }).click()
  const gallery = page.getByRole('dialog', { name: 'Galeria' })
  await expect(gallery).toBeVisible()
  await gallery.getByRole('button', { name: 'Próxima foto' }).click()
  await expect(gallery.getByRole('img')).toHaveAccessibleName('Consultório médico imagem ilustrativa')
  await page.keyboard.press('Escape')
  await expect(gallery).toBeHidden()
})

// Doctor profiles should preserve their context when navigating to contact.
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
  await page.getByRole('link', { name: 'Ver perfil completo: Dra. Fernanda Oliveira Costa' }).click()
  await expect(page.getByRole('heading', { name: 'Dra. Fernanda Oliveira Costa', level: 1 })).toBeVisible()
  await expect(page.getByRole('link', { name: 'Ver perfil completo: Dr. Carlos Eduardo Silva' })).toBeVisible()
  await page.getByRole('link', { name: 'Pergunte sobre este perfil' }).click()
  await expect(page.getByLabel('Profissional (opcional)')).toHaveValue('12')
  await expect(page.getByLabel('Assunto')).toHaveValue('Médicos')
})

// Legacy English paths and hash anchors must keep working.
test('preserva links legados com contexto e âncora de contato', async ({ page }) => {
  await page.goto('/contactus?doctor=12&specialty=38#contact-message')
  await expect(page.getByLabel('Profissional (opcional)')).toHaveValue('12')
  await expect(page.getByLabel('Especialidade (opcional)')).toHaveValue('38')
})

// Shared cards, header, and footer must stay consistent across pages.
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
  await page.goto('/blog')
  const listingArticle = page.locator('.editorial-article-card').first()
  const articleTitle = await listingArticle.getByRole('heading').innerText()
  const articleSummary = await listingArticle.locator('p').innerText()
  await expect(footer).toHaveText(footerText)
  await expect.poll(layoutWidths).toEqual(homeWidths)
  await listingArticle.getByRole('link').click()
  await expect(page.locator('main h1')).toHaveText(articleTitle)
  await expect(page.locator('main .home-lead')).toHaveText(articleSummary)
  await expect(page.locator('.editorial-guide-copy > section')).toHaveCount(3)

  await page.goto('/servicos')
  const listingService = page.locator('.home-service-card').filter({
    has: page.getByRole('heading', { name: 'Laboratório e Diagnóstico', exact: true }),
  })
  const serviceSummary = await listingService.locator('p').innerText()
  await page.goto('/servicos/detalhes/cardiologia')
  const relatedService = page.locator('.clinic-directory-related .home-service-card').filter({
    has: page.getByRole('heading', { name: 'Laboratório e Diagnóstico', exact: true }),
  })
  await expect(relatedService.locator('p')).toHaveText(serviceSummary)
  await expect(page.locator('.clinic-doctor-summary').getByRole('heading')).toHaveText('Dr. André Barbosa Souza')
  await expect(footer).toHaveText(footerText)
})

// Home page visit steps and the FAQ preview links.
test('apresenta as etapas de atendimento e as dúvidas frequentes na home', async ({ page }) => {
  await page.goto('/')
  const steps = page.getByRole('region', { name: 'Como funciona o atendimento' })
  await expect(steps.getByRole('listitem')).toHaveCount(4)
  const faq = page.getByRole('region', { name: 'Perguntas frequentes' })
  const question = faq.locator('details').filter({ hasText: 'Quais são os horários de atendimento?' })
  await question.locator('summary').click()
  await expect(question.getByRole('link', { name: 'página de contato' })).toBeVisible()
  await faq.getByRole('link', { name: /Ver todas as perguntas/ }).click()
  await expect(page.getByRole('heading', { level: 1, name: 'Perguntas frequentes' })).toBeVisible()
})

// Listing banners should lead to the message panel on the contact page.
test('leva ao formulário pelos banners de serviços, médicos e blog', async ({ page }) => {
  for (const path of ['/servicos', '/medicos', '/blog']) {
    await page.goto(path)
    const banner = page.locator('main .contact-banner')
    await banner.getByRole('link', { name: 'Entrar em contato' }).click()
    await expect(page).toHaveURL(/\/contato#mensagem$/)
    await expect(page.locator('#mensagem form')).toBeVisible()
  }
})

// Home cards and directory cards should point to the same detail pages.
test('abre os mesmos destinos pelos cards da home e pelos diretórios', async ({ page }) => {
  await page.goto('/')
  const track = page.getByRole('list', { name: 'Perfis médicos ilustrativos' })
  const compactDoctor = track.getByRole('link', { name: /Dr. Carlos Eduardo Silva/ })
  const doctorPath = await compactDoctor.getAttribute('href')
  await compactDoctor.click()
  await expect(page.getByRole('heading', { level: 1, name: 'Dr. Carlos Eduardo Silva' })).toBeVisible()

  await page.goto('/sobre')
  const guide = page.getByRole('region', { name: 'Encontre o que você precisa' })
  await guide.getByRole('link', { name: /Conheça nossa equipe/ }).click()
  const doctors = page.getByRole('region', { name: 'Equipe médica' })
  await expect(doctors.getByRole('link', { name: 'Ver perfil completo: Dr. Carlos Eduardo Silva' }))
    .toHaveAttribute('href', doctorPath)

  await page.goto('/')
  const compactService = page.locator('.ref-services-list').getByRole('link').first()
  const servicePath = await compactService.getAttribute('href')
  const serviceTitle = await compactService.locator('strong').innerText()
  await compactService.press('Enter')
  await expect(page.getByRole('heading', { level: 1, name: serviceTitle, exact: true })).toBeVisible()
  await page.goto('/servicos')
  const services = page.getByRole('region', { name: 'Navegar nas especialidades' })
  const fullService = services.getByRole('link').filter({
    has: page.getByRole('heading', { name: serviceTitle, exact: true }),
  })
  await expect(fullService).toHaveAttribute('href', servicePath)
})
