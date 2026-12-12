import heroBrasas from '../assets/images/hero-brasas.jpg';
import equipoParrilla from '../assets/images/equipo-parrilla.jpg';
import salonPanoramico from '../assets/images/salon-panoramico.jpg';
import corteParrilla from '../assets/images/corte-parrilla.jpg';
import salonPrivado from '../assets/images/salon-privado.jpg';
import barraCava from '../assets/images/barra-cava.jpg';
import type { ImageMetadata } from 'astro';

export const siteImages = {
  hero: heroBrasas,
  parrilla: heroBrasas,
  equipo: equipoParrilla,
  salon: salonPanoramico,
  corte: corteParrilla,
  privado: salonPrivado,
  barra: barraCava,
} as const satisfies Record<string, ImageMetadata>;

export type SiteImageKey = keyof typeof siteImages;
