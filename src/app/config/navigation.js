import { services } from '../../domains/services/domain/services.js'

export const navigationItems = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'Sobre nós' },
  {
    id: 'services',
    path: '/servicos',
    label: 'Serviços',
    children: services.map((service) => ({ path: '/servicos/detalhes/' + service.id, label: service.label })),
  },
  { path: '/medicos', label: 'Médicos' },
  { path: '/blog', label: 'Blog' },
  { path: '/contato', label: 'Fale conosco' },
]
