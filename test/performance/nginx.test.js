import assert from 'node:assert/strict'
import { get } from 'node:http'
import { test } from 'node:test'
import { gunzipSync } from 'node:zlib'

const origin = process.env.TEST_ORIGIN ?? 'http://127.0.0.1:8080'

function requestAsset(path, encoding) {
  return new Promise((resolve, reject) => {
    const request = get(new URL(path, origin), {
      headers: { 'accept-encoding': encoding },
      timeout: 5_000,
    }, async (response) => {
      try {
        const chunks = []
        for await (const chunk of response) chunks.push(chunk)
        resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks) })
      } catch (error) {
        reject(error)
      }
    })
    request.on('timeout', () => request.destroy(new Error(`Request timed out for ${path}`)))
    request.on('error', reject)
  })
}

test('Nginx compresses and caches versioned JavaScript and CSS', async () => {
  const page = await requestAsset('/', 'identity')
  assert.equal(page.status, 200)
  assert.equal(page.headers['cache-control'], 'no-cache')
  const html = page.body.toString()

  for (const extension of ['js', 'css']) {
    const asset = html.match(new RegExp(`(?:src|href)="(/assets/[^"/]+\\.${extension})"`))?.[1]
    assert.ok(asset, `The production page must reference a ${extension} asset`)

    const [compressed, plain] = await Promise.all([
      requestAsset(asset, 'gzip'),
      requestAsset(asset, 'identity'),
    ])
    assert.equal(compressed.status, 200, asset)
    assert.equal(plain.status, 200, asset)
    assert.equal(compressed.headers['content-encoding'], 'gzip', asset)
    assert.match(compressed.headers.vary ?? '', /\bAccept-Encoding\b/i, asset)
    assert.equal(compressed.headers['cache-control'], 'public, max-age=31536000, immutable', asset)
    assert.ok(compressed.body.length < plain.body.length, `Gzip must reduce the transfer size of ${asset}`)
    assert.deepEqual(gunzipSync(compressed.body), plain.body, asset)
  }
})
