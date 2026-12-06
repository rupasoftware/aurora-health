import { services } from '@/domains/services/data/services.js'

// Primary navigation. The services submenu is derived from the service catalog.
export const navigationItems = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'Sobre nós' },
  {
    id: 'services',
    path: '/servicos',
    label: 'Serviços',
    overviewLabel: 'Ver todas as especialidades',
    children: services.map((service) => ({
      path: '/servicos/detalhes/' + service.slug,
      label: service.label,
      icon: service.icon,
    })),
  },
  { path: '/medicos', label: 'Médicos' },
  { path: '/blog', label: 'Blog' },
  { path: '/contato', label: 'Fale conosco' },
]
