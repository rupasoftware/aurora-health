export function createRateLimiter({ limit = 5, windowMs = 60000 } = {}) {
  const requests = new Map()
  let clearAt = 0

  return (key) => {
    const now = Date.now()
    if (now >= clearAt) {
      for (const [client, entry] of requests) {
        if (now >= entry.expiresAt) requests.delete(client)
      }
      clearAt = now + windowMs
    }
    let entry = requests.get(key)
    if (!entry || now >= entry.expiresAt) {
      entry = { count: 0, expiresAt: now + windowMs }
      requests.set(key, entry)
    }
    if (entry.count >= limit) return false
    entry.count++
    return true
  }
}
