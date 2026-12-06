import { readFileSync } from 'node:fs'
import { createTemplateRenderer } from './templateRenderer.js'
export { escapeHtml } from './templateRenderer.js'

const base = readFileSync(new URL('../templates/layouts/base.html', import.meta.url), 'utf8')
const header = readFileSync(new URL('../templates/partials/header.html', import.meta.url), 'utf8')
const footer = readFileSync(new URL('../templates/partials/footer.html', import.meta.url), 'utf8')
const templates = new Map([
  ['contact', readFileSync(new URL('../templates/contact/notification.html', import.meta.url), 'utf8')],
  ['confirmation', readFileSync(new URL('../templates/confirmation/confirmation.html', import.meta.url), 'utf8')],
])
const textTemplates = new Map([
  ['contact', readFileSync(new URL('../templates/contact/notification.txt', import.meta.url), 'utf8')],
  ['confirmation', readFileSync(new URL('../templates/confirmation/confirmation.txt', import.meta.url), 'utf8')],
])
export const { renderTemplate, renderTextTemplate } = createTemplateRenderer({ base, header, footer, templates, textTemplates })
