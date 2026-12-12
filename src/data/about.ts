import type { EditorialSplitBlock } from '../types/index.js';

export const aboutHeroData = {
  title: 'Nuestra Cocina',
  paragraphs: [
    'Nina nace en Lima con la convicción de devolver a la parrilla su esencia más pura: fuego bien trabajado, materia prima honesta y un entorno tranquilo donde la conversación fluye sin prisas.',
    'Cada detalle del servicio responde a una arquitectura minimalista: sin excesos visuales, dejando que el aroma del carbón y el sabor del corte hablen por sí mismos.',
  ],
};

export const aboutSplitBlocks: EditorialSplitBlock[] = [
  {
    id: 'sede',
    title: 'La Casa en Lima',
    subtitle: 'Horarios de Atención: Mar – Dom 12:30 – 16:00 | Mar – Sáb 19:00 – 23:30',
    paragraphs: [
      'Nuestro comedor está diseñado para recibirte en un ambiente cálido de líneas limpias, ubicado en Av. La Mar 1140, Miraflores.',
    ],
    ctaLabel: 'Ver Ubicación y Mapa',
    ctaHref: '/#contacto',
    imagePosition: 'right',
    imageKey: 'salon',
    imageAlt: 'Comedor principal de Nina en Lima',
  },
  {
    id: 'contacto-directo',
    title: 'Atención y Reservas',
    paragraphs: [
      'Gestionamos cada reserva de manera directa para cuidar la distribución del salón y los tiempos de nuestra cocina.',
      'Puedes comunicarte al +51 999 888 777 o escribirnos a nina@gmail.com para coordinar tu visita o consultar por requerimientos dietéticos.',
      'Revisa nuestras políticas de atención y horarios en la sección de reservas.',
    ],
    ctaLabel: 'Ir a Reservas',
    ctaHref: '/#reservas',
    imagePosition: 'left',
    imageKey: 'privado',
    imageAlt: 'Mesa preparada en Nina Restaurante de Parrillas',
  },
  {
    id: 'cava-maduracion',
    title: 'Cámara de Reposo y Brasa',
    paragraphs: [
      'Antes de tocar el hierro, nuestros cortes pasan por un control estricto de temperatura y humedad para garantizar terneza uniforme.',
      'Trabajamos con parrillas regulables en altura que nos permiten dominar tanto el sellado inicial como la cocción pausada.',
      'Conoce más sobre nuestro proceso en la sección de Origen y Brasas.',
    ],
    ctaLabel: 'Explorar Origen y Brasas',
    ctaHref: '/origen-y-brasas',
    imagePosition: 'right',
    imageKey: 'parrilla',
    imageAlt: 'Parrilla abierta y control de brasas en Nina',
  },
  {
    id: 'equipo-humano',
    title: 'Equipo de Parrilla y Sala',
    paragraphs: [
      'Detrás de cada servicio hay cocineros, parrilleros y anfitriones comprometidos con la hospitalidad cercana y precisa.',
    ],
    ctaLabel: 'Postular al Equipo',
    ctaHref: '/#contacto',
    imagePosition: 'left',
    imageKey: 'equipo',
    imageAlt: 'Equipo humano de Nina Restaurante de Parrillas',
  },
];
