import type { ImageMetadata } from 'astro';

export interface SiteMetadata {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  location: string;
  address: string;
  phone: string;
  email: string;
  pressEmail: string;
  careersEmail: string;
  instagramHandle: string;
  instagramUrl: string;
  parkingNote: string;
  accessNote: string;
  mapQuery: string;
}

export interface NavigationItem {
  label: string;
  href: string;
}

export interface ScheduleRow {
  service: string;
  days: string;
  hours: string;
}

export interface MenuHighlightItem {
  name: string;
  detail?: string;
  price: string;
}

export interface MenuCategoryGroup {
  title: string;
  items: MenuHighlightItem[];
}

export type DishCategory = 'Cortes' | 'Acompañamientos' | 'Entradas' | 'Bebidas';

export interface DishItem {
  id: string;
  name: string;
  category: DishCategory;
  description: string;
  cutOrigin?: string;
  price: string;
  orderIndex: number;
  imageKey: 'corte' | 'parrilla' | 'barra' | 'salon';
}

export interface EditorialSplitBlock {
  id: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
  ctaLabel?: string;
  ctaHref?: string;
  imagePosition: 'left' | 'right';
  imageKey: 'hero' | 'equipo' | 'salon' | 'corte' | 'privado' | 'barra' | 'parrilla';
  imageAlt: string;
  extraLink?: { label: string; href: string };
}

export interface OperationPillar {
  id: string;
  title: string;
  description: string;
  linkLabel: string;
  linkHref: string;
  imageKey: 'parrilla' | 'corte' | 'barra';
  imageAlt: string;
}
