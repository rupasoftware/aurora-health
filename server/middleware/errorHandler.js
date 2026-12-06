export function withErrorHandler(handler) {
  return async (request, response) => {
    try {
      await handler(request, response)
    } catch {
      if (response.headersSent) {
        response.destroy()
      } else {
        response.writeHead(500, { 'Cache-Control': 'no-store' }).end()
      }
    }
  }
}
