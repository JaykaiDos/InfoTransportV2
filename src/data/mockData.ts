import { BusLine, Alert } from '../types';

export const busLines: BusLine[] = [
  {
    id: '102',
    name: 'Línea 102',
    company: 'Chaco Corrientes',
    status: 'Normal',
    eta: '4 min',
    nextStop: 'Instituto Barranqueras',
    lat: -27.4692,
    lng: -58.9367,
    color: 'bg-sky-500'
  },
  {
    id: '107',
    name: 'Línea 107',
    company: 'El Chaqueño',
    status: 'Demorado',
    eta: '14 min',
    nextStop: 'Terminal de Ómnibus',
    lat: -27.4606,
    lng: -58.9636,
    color: 'bg-blue-500'
  },
  {
    id: '105',
    name: 'Línea 105',
    company: 'Nuestra Señora de la Nube',
    status: 'Normal',
    eta: '8 min',
    nextStop: 'Plaza 25 de Mayo',
    lat: -27.4567,
    lng: -58.9876,
    color: 'bg-cyan-500'
  },
  {
    id: '110',
    name: 'Línea 110',
    company: 'Chaco Corrientes',
    status: 'Normal',
    eta: '2 min',
    nextStop: 'Shopping del Sol',
    lat: -27.4489,
    lng: -58.9512,
    color: 'bg-indigo-500'
  },
  {
    id: '101',
    name: 'Línea 101',
    company: 'El Chaqueño',
    status: 'Demorado',
    eta: '22 min',
    nextStop: 'Av. 9 de Julio',
    lat: -27.4634,
    lng: -58.9789,
    color: 'bg-violet-500'
  }
];

export const initialAlerts: Alert[] = [
  {
    id: 'alert-1',
    type: 'warning',
    title: 'Desvío por inundación',
    description: 'Av. 9 de Julio entre Mendoza y Salta. Tránsito lento.',
    timestamp: new Date(),
    affectedLines: ['101', '107']
  },
  {
    id: 'alert-2',
    type: 'danger',
    title: 'Paro general de transporte',
    description: 'Medidas de fuerza gremiales. Consultar horarios actualizados.',
    timestamp: new Date(Date.now() - 3600000),
    affectedLines: ['102', '105', '107', '110']
  }
];

export const premiumOffer = {
  title: 'InfoTransport Premium',
  description: 'Alertas predictivas en tiempo real',
  price: '$3000/mes',
  priceComparison: 'Menos de lo que gastás en 2 boletos',
  features: [ 
    'Notificaciones push de contingencias',
    'Tiempo de llegada estimado más preciso',
    'Alertas de saturación de unidades',
    'Historial de incidencias por línea',
    'Sin anuncios',
    'Soporte prioritario'
  ]
};
