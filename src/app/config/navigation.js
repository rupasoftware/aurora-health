import { services } from '../../domains/services/domain/services.js'
import { doctors } from '../../domains/doctors/domain/doctors.js'

export const navigationItems = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'Sobre nós' },
  {
    id: 'services',
    path: '/servicos',
    label: 'Serviços',
    children: services.map((service) => ({ path: '/servicos/detalhes/' + service.id, label: service.label })),
  },
  {
    id: 'doctors',
    path: '/medicos',
    label: 'Médicos',
    children: doctors.map((doctor) => ({ path: '/medicos/detalhes/' + doctor.id, label: doctor.label })),
    childrenOnCurrentRoute: true,
  },
  { path: '/blog', label: 'Blog' },
  { path: '/contato', label: 'Fale conosco' },
]
