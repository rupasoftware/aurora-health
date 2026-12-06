import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { readdir, readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { routes } from '../../src/app/router/routes.js'
import { startAuditServer } from './audit-server.js'

const server = await startAuditServer()
const { origin } = server
const entry = resolve('node_modules/unlighthouse/bin/unlighthouse-ci.mjs')
const categories = ['performance', 'accessibility', 'best-practices', 'seo']

try {
  for (const device of ['mobile', 'desktop']) {
    const output = resolve('.unlighthouse', device)
    const child = spawn(process.execPath, [
      entry, '--site', origin,
      '--output-path', output, '--no-cache', '--' + device,
    ], { stdio: 'inherit' })
    const [code] = await once(child, 'exit')
    if (code !== 0) process.exitCode = 1

    const audited = new Set()
    for (const file of await readdir(output, { recursive: true }).catch(() => [])) {
      if (!file.endsWith('lighthouse.json')) continue
      const report = JSON.parse(await readFile(resolve(output, file), 'utf8'))
      const path = new URL(report.finalDisplayedUrl ?? report.finalUrl).pathname
      if (report.runtimeError || categories.some(category => !(report.categories[category]?.score >= 0.95))) {
        console.error('Unlighthouse', device, path, 'abaixo de 95 ou sem nota')
        process.exitCode = 1
      }
      audited.add(path)
    }
    const missing = routes.filter(({ path }) => !audited.has(path))
    if (missing.length) {
      console.error('Unlighthouse', device, 'sem relatório para:', missing.map(({ path }) => path).join(', '))
      process.exitCode = 1
    }
  }
} finally {
  await server.close()
}
