import base from '../../server/mailers/templates/layouts/base.html'
import header from '../../server/mailers/templates/partials/header.html'
import footer from '../../server/mailers/templates/partials/footer.html'
import html from '../../server/mailers/templates/contact/notification.html'
import text from '../../server/mailers/templates/contact/notification.txt'
import { createTemplateRenderer } from '../../server/mailers/utils/templateRenderer.js'
import { createPagesContactHandler } from '../../server/domains/contact/controllers/pagesContactController.js'

export const onRequest = createPagesContactHandler(createTemplateRenderer({
  base,
  header,
  footer,
  templates: new Map([['contact', html]]),
  textTemplates: new Map([['contact', text]]),
}))
