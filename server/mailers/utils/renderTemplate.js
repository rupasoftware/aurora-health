import { readFileSync } from 'node:fs'
import { defaultImageBase } from '../../../src/shared/utils/imageUrl.js'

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
const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }

export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character])
}

function interpolate(template, values, fragments = {}) {
  // Triple braces are reserved for rendered markup, never raw visitor input.
  return template.replace(/\{\{\{(\w+)\}\}\}|\{\{(\w+)\}\}/g, (_, fragment, field) => {
    if (fragment) return Object.hasOwn(fragments, fragment) ? fragments[fragment] : ''
    return Object.hasOwn(values, field) ? escapeHtml(values[field]) : ''
  })
}

export function renderTemplate(name, values, fragments) {
  const template = templates.get(name)
  if (!template) throw new Error(`Modelo de e-mail desconhecido: ${name}`)

  return interpolate(base, values, {
    header: interpolate(header, { logoUrl: defaultImageBase + '/brand/logo.png' }),
    content: interpolate(template, values, fragments),
    footer,
  })
}

export function renderTextTemplate(name, values) {
  const template = textTemplates.get(name)
  if (!template) throw new Error(`Modelo de texto desconhecido: ${name}`)
  return template.trimEnd().replace(/\r?\n/g, '\r\n')
    .replace(/\{\{(\w+)\}\}/g, (_, field) => Object.hasOwn(values, field) ? values[field] : '')
}
