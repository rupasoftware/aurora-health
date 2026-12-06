import { cp, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { preview } from 'vite'

export async function startAuditServer(baseline) {
  const snapshot = baseline ? undefined : await mkdtemp(join(tmpdir(), 'aurora-audit-'))
  const host = '127.0.0.1'
  let server
  const close = async () => {
    try {
      await server?.close()
    } finally {
      if (snapshot) await rm(snapshot, { recursive: true, force: true })
    }
  }

  try {
    // Audit a single build even when another local check rebuilds dist.
    if (snapshot) await cp(resolve('dist'), snapshot, { recursive: true })
    server = await preview({
      ...(baseline ? { configFile: false } : {}),
      build: { outDir: snapshot ?? resolve(baseline) },
      preview: { host, port: 0 },
    })
    return { origin: `http://${host}:${server.httpServer.address().port}`, close }
  } catch (error) {
    await close()
    throw error
  }
}
