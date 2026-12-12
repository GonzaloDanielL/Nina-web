import type { MenuCategoryGroup } from '../types/index.js';

export const homeHeroData = {
  brandTitle: 'NINA',
  subtitle: 'Restaurante de Parrillas · Lima',
  imageAlt: 'Textura de brasas encendidas y parrilla artesanal en Nina',
};

export const homeTeamData = {
  title: 'Nuestra Cocina al Fuego',
  subtitle: 'Precisión en la brasa, respeto absoluto por el corte.',
  paragraphs: [
    'En Nina entendemos la parrilla como un oficio de paciencia y temperatura. Cada jornada comienza seleccionando cortes de ganado criado en pastura y encendiendo maderas nobles que aportan un ahumado limpio y equilibrado.',
    'Nuestro equipo de cocina trabaja frente al fuego abierto en Lima, cuidando los tiempos de reposo y sellado para que cada pieza llegue a la mesa en su punto exacto, acompañada de guarniciones de estación.',
  ],
  imageAlt: 'Equipo de parrilleros de Nina trabajando frente a las brasas',
};

export const homePanoramaData = {
  title: 'El Salón y la Brasa',
  description:
    'Concebido bajo una estética arquitectónica serena y sin estridencias, el comedor de Nina integra piedra natural, madera cálida y una parrilla abierta como corazón visual del espacio. La iluminación tenue y la acústica cuidada invitan a disfrutar de una sobremesa pausada en el corazón de Lima.',
  imageAlt: 'Vista panorámica del salón principal de Nina Restaurante de Parrillas',
};

export const homeMenuCategories: MenuCategoryGroup[] = [
  {
    title: 'Cortes a la Parrilla',
    items: [
      { name: 'Bife Ancho a las Brasas', detail: 'Corte jugoso con marmoleo equilibrado', price: 'S/ 98' },
      { name: 'Bife Angosto', detail: 'Sellado intenso y textura firme', price: 'S/ 89' },
      { name: 'Entraña Fina', detail: 'Cocción rápida a fuego vivo', price: 'S/ 94' },
      { name: 'Asado de Tira', detail: 'Cocción lenta sobre brasa suave', price: 'S/ 86' },
    ],
  },
  {
    title: 'Guarniciones y Entradas',
    items: [
      { name: 'Provoleta a la Parrilla', detail: 'Con orégano fresco y aceite de oliva', price: 'S/ 42' },
      { name: 'Papas Nativas al Rescoldo', detail: 'Con sal de Maras y mantequilla de hierbas', price: 'S/ 28' },
      { name: 'Vegetales de Estación a la Brasa', detail: 'Pimientos, espárragos y cebollas asadas', price: 'S/ 34' },
    ],
  },
];

export const homeMenuNote =
  'Todos nuestros precios incluyen IGV. Consulta con tu anfitrión por disponibilidad de cortes del día y términos de cocción.';

export const homeReservationData = {
  standardTitle: 'Reservas de Salón',
  standardLinkLabel: 'Solicitar reserva por teléfono o correo',
  standardPolicies: [
    'Recomendamos reservar con anticipación para asegurar mesa en turno de almuerzo o cena. Mantenemos una tolerancia de 15 minutos sobre la hora confirmada.',
    'Atención directa para consultas y confirmaciones en +51 999 888 777 o escribiendo a nina@gmail.com.',
  ],
  groupTitle: 'Mesas para Grupos y Eventos',
  groupDetails:
    'Para celebraciones, cenas corporativas o grupos de más de 8 personas, coordinamos menús cerrados de parrilla al centro de la mesa.',
  groupLinkLabel: 'Coordinar evento privado',
  imageAlt: 'Interior del comedor de Nina listo para el servicio de cena',
};

export const homePrivateSpacesData = {
  leftImageAlt: 'Salón privado de Nina con mesa larga de madera para cenas exclusivas',
  blocks: [
    {
      title: 'Salón Privado',
      paragraphs: [
        'Un espacio reservado e independiente del comedor principal, diseñado para reuniones ejecutivas o celebraciones familiares con servicio dedicado.',
        'Capacidad adaptable y propuesta personalizada de cortes compartidos y maridaje.',
      ],
      linkLabel: 'Consultar disponibilidad en nina@gmail.com',
      linkHref: '#contacto',
    },
    {
      title: 'Barra y Cava',
      paragraphs: [
        'Nuestra barra acompaña la experiencia de la brasa con coctelería clásica, destilados peruanos y una selección curada de vinos tintos de guarda.',
        'Disponible sin reserva previa sujeta a aforo del salón.',
      ],
      linkLabel: 'Ver propuesta de bebidas en la Carta',
      linkHref: '/carta',
    },
  ],
  topRightImageAlt: 'Cava de vinos seleccionados en Nina',
  bottomRightImageAlt: 'Barra minimalista de Nina Restaurante de Parrillas',
};
