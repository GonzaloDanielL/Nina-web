import type { OperationPillar } from '../types/index.js';

export const operationsHeroData = {
  title: 'Origen y Brasas',
  description:
    'El resultado en el plato comienza mucho antes de encender el fuego: selección de origen, control térmico de las brasas y respeto por cada insumo peruano.',
};

export const operationPillars: OperationPillar[] = [
  {
    id: 'seleccion-cortes',
    title: 'Selección de Cortes',
    description:
      'Trabajamos con proveedores certificados para asegurar trazabilidad, marmoleo natural y consistencia en cada pieza que ingresa a nuestra cocina.',
    linkLabel: 'Ver cortes en la Carta',
    linkHref: '/carta',
    imageKey: 'corte',
    imageAlt: 'Corte de carne seleccionado listo para la parrilla',
  },
  {
    id: 'manejo-fuego',
    title: 'Manejo del Fuego',
    description:
      'Combinamos carbón vegetal de alta densidad y leña seca para mantener una brasa estable, libre de humos invasivos y con temperatura regulada por zonas.',
    linkLabel: 'Conocer nuestra cocina',
    linkHref: '/nuestra-cocina',
    imageKey: 'parrilla',
    imageAlt: 'Brasas encendidas bajo la parrilla de hierro',
  },
  {
    id: 'maridaje-barra',
    title: 'Barra y Maridaje',
    description:
      'Cada corte encuentra su equilibrio en nuestra cava de vinos y barra de autor, pensadas para acompañar la intensidad de la brasa sin opacarla.',
    linkLabel: 'Reservar mesa',
    linkHref: '/#reservas',
    imageKey: 'barra',
    imageAlt: 'Barra de bebidas y cava de Nina',
  },
];

export const traceabilityBlock = {
  title: 'Trazabilidad y Transparencia',
  description:
    'Mantenemos comunicación directa con nuestros productores y proveedores locales en Lima para asegurar frescura diaria en vegetales de estación, papas nativas y cortes seleccionados.',
  ctaLabel: 'Consultar al equipo de cocina',
  ctaHref: '/#contacto',
};

export const sustainabilityBlock = {
  title: 'Uso Responsable de Recursos',
  paragraphs: [
    'Optimizamos el rendimiento térmico de nuestras parrillas para reducir el consumo de carbón y leña por servicio, aprovechando el calor residual para cocciones lentas al rescoldo.',
    'Priorizamos insumos de temporada y empaques libres de plásticos de un solo uso en toda nuestra operación interna.',
  ],
};
