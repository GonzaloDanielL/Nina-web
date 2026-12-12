import type { SiteMetadata, NavigationItem, ScheduleRow } from '../types/index.js';

export const siteMetadata: SiteMetadata = {
  name: 'Nina — Restaurante de Parrillas',
  shortName: 'NINA',
  tagline: 'Fuego, brasas y cortes seleccionados en Lima, Perú.',
  description:
    'Nina es un restaurante de parrillas en Lima dedicado a la cocción precisa sobre brasas, cortes de primera selección y hospitalidad minimalista.',
  location: 'Lima, Perú',
  address: 'Av. La Mar 1140, Miraflores',
  phone: '+51 999 888 777',
  email: 'nina@gmail.com',
  pressEmail: 'nina@gmail.com',
  careersEmail: 'nina@gmail.com',
  instagramHandle: '@nina.parrillas',
  instagramUrl: '#contacto',
  parkingNote: 'Estacionamiento y valet disponibles en Av. La Mar 1140, Miraflores.',
  accessNote: 'Acceso principal a nivel de calle. Se recomienda reserva previa para servicio de cena.',
  mapQuery: 'Lima, Peru',
};

export const mainNavigation: NavigationItem[] = [
  { label: 'Inicio', href: '/' },
  { label: 'Carta', href: '/carta' },
  { label: 'Nuestra Cocina', href: '/nuestra-cocina' },
  { label: 'Origen y Brasas', href: '/origen-y-brasas' },
];

export const secondaryNavigation: NavigationItem[] = [
  { label: 'Propuesta de Carta', href: '/#propuesta' },
  { label: 'Reservas', href: '/#reservas' },
  { label: 'Salón Privado', href: '/#espacios' },
  { label: 'Horarios y Ubicación', href: '/#contacto' },
];

export const scheduleRows: ScheduleRow[] = [
  { service: 'Almuerzo', days: 'Mar – Dom', hours: '12:30 – 16:00' },
  { service: 'Cena', days: 'Mar – Sáb', hours: '19:00 – 23:30' },
  { service: 'Lunes', days: 'Cerrado', hours: 'Mantenimiento de brasas' },
];
