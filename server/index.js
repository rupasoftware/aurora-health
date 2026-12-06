import { createServer } from 'node:http'
import { contactPath, createContactHandler } from './routes/contact.routes.js'

const contact = createContactHandler(process.env)

createServer({ requestTimeout: 15000 }, (request, response) => {
  if (request.url?.split('?')[0] === contactPath) return contact(request, response)
  response.writeHead(404).end()
}).listen(3000, '0.0.0.0')
