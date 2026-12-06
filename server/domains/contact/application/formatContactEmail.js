import * as renderer from '../../../mailers/utils/renderTemplate.js'
import { buildContactEmail } from './buildContactEmail.js'

export function formatContactEmail(contact) {
  return buildContactEmail(contact, renderer)
}
