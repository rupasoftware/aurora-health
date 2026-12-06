import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { chromium } from 'playwright'
import { launch } from 'chrome-launcher'
import lighthouse, { desktopConfig } from 'lighthouse'
import { routes } from '../../src/app/router/routes.js'
import { startAuditServer } from './audit-server.js'

const publicPaths = ['/', '/contato', ...routes.map(({ path }) => path).filter(path => !['/', '/contato'].includes(path))]
const categories = ['performance', 'accessibility', 'best-practices', 'seo']
const minimum = 95
const baseline = process.argv[2] === '--baseline' ? process.argv[3] : undefined
const output = resolve('.lighthouseci', baseline ? 'baseline' : 'pages')
const server = await startAuditServer(baseline)
const { origin } = server
const results = []
let browser
try {
  await mkdir(output, { recursive: true })
  browser = await launch({
    chromePath: process.env.CHROME_PATH || chromium.executablePath(),
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage'],
  })
  for (const path of publicPaths) {
    for (const device of ['mobile', 'desktop']) {
      const samples = !baseline && ['/', '/contato'].includes(path) ? 3 : 1
      for (let sample = 1; sample <= samples; sample++) {
        const key = (path.slice(1).replaceAll('/', '--') || 'home') + '-' + device + (sample > 1 ? `-${sample}` : '')
        try {
          const report = await lighthouse(origin + path, {
            port: browser.port,
            onlyCategories: categories,
            logLevel: 'error',
          }, device === 'desktop' ? desktopConfig : undefined)
          const scores = Object.fromEntries(categories.map((category) => [
            category, Math.floor(report.lhr.categories[category]?.score * 100 + 1e-8),
          ]))
          const issues = (report.lhr.runtimeError ? [report.lhr.runtimeError] : [])
          if (report.lhr.configSettings.formFactor !== device) issues.push('Perfil de dispositivo incorreto')
          results.push({ path, device, sample, scores, issues })
          await writeFile(resolve(output, key + '.json'), report.report)
          console.log(path, device, Object.values(scores).join('/'))
        } catch (error) {
          results.push({ path, device, sample, scores: {}, issues: [error.message] })
          console.error(path, device, error.message)
        }
        await writeFile(resolve(output, 'scores.json'), JSON.stringify(results, null, 2) + '\n')
      }
    }
  }
} finally {
  await browser?.kill()
  await server.close()
}

const failures = results.filter(({ scores, issues }) =>
  issues.length || categories.some((category) => !(scores[category] >= minimum)),
)
if (failures.length) {
  console.error(`${failures.length} de ${results.length} medições abaixo do critério de ${minimum}/100 ou com erro.`)
  if (!baseline) process.exitCode = 1
}
