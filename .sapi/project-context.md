# Contexto Vivo del Proyecto: Nina — Restaurante de Parrillas

## 1. Información del Negocio
- **Nombre Comercial:** Nina — Restaurante de Parrillas (`NINA`)
- **Rubro / Sector:** Gastronomía / Restaurantes / Parrillas (`gastronomia`)
- **Ubicación Geográfica:** Lima, Perú
- **Tipología:** Sitio Web Corporativo Multipágina (`@corporate`, Arquetipo 1: Atomic Light)
- **Estado de Verificación:** Proyecto de restaurante propio del usuario; sin registros públicos previos como parrilla en Lima (se distinguió de *Nina Restaurante* en Hotel Índigo Miraflores, que es cocina peruana contemporánea). Todos los datos duros pendientes llevan marcadores `[COMPLETAR_...]`.

## 2. Sistema de Diseño (60-30-10)
- **Estilo Visual:** Minimalista Limpio (`minimalista`)
- **Paleta Cromática (`src/styles/tokens.css`):**
  - **60% Fondo Neutro:** `--color-bg-main: #FAF8F5`
  - **30% Superficies y Texto:** `--color-bg-surface: #F2EFE9`, `--color-bg-surface-elevated: #EBE6DD`, `--color-primary: #1C1917`, `--color-secondary: #57534E`, `--color-border: #DFD9CE`
  - **10% Acento:** `--color-accent: #8C3B2B`, `--color-accent-hover: #732F22`
- **Tipografías (`@fontsource`):**
  - `--font-heading`: `Outfit` (pesos 300, 400, 500)
  - `--font-body`: `Plus Jakarta Sans` (pesos 300, 400, 500)

## 3. Arquitectura y Árbol de Componentes
- **Contratos y Datos:**
  - `src/types/index.ts`
  - `src/data/site-config.ts`, `src/data/home.ts`, `src/data/carta.ts`, `src/data/about.ts`, `src/data/operations.ts`
  - `src/utils/images.ts`
- **Nivel 1 (`src/components/ui/`):** `Button.astro`, `Container.astro` (`max-w-360`), `DividerBand.astro`, `Icon.astro`, `SectionHeading.astro`
- **Nivel 2 (`src/components/cards/`):** `DishCard.astro`, `PillarCard.astro`
- **Nivel 3 (`src/components/sections/`):** `HomeHeroSection.astro`, `HomeTeamSection.astro`, `HomePanoramaSection.astro`, `HomeMenuSection.astro`, `HomeReservationSection.astro`, `HomePrivateSpacesSection.astro`, `AboutHeroSection.astro`, `AboutSplitSection.astro`, `CartaCatalogSection.astro`, `OperationsHeroSection.astro`, `OperationsPillarsSection.astro`, `OperationsEditorialSection.astro`
- **Nivel 4 (`src/components/layout/`):** `BaseLayout.astro`, `Header.astro`, `Footer.astro`
- **Nivel 5 (`src/pages/`):**
  - `/` (`src/pages/index.astro`)
  - `/carta` (`src/pages/carta.astro`)
  - `/nuestra-cocina` (`src/pages/nuestra-cocina.astro`)
  - `/origen-y-brasas` (`src/pages/origen-y-brasas.astro`)

## 4. Pendientes de Información (`[COMPLETAR_...]`)
Reemplazar en `src/data/site-config.ts`, `src/data/home.ts`, `src/data/carta.ts` y `src/data/about.ts`:
- `[COMPLETAR_DIRECCION]` — Dirección física exacta en Lima y referencia de estacionamiento.
- `[COMPLETAR_TELEFONO]` — Número telefónico / WhatsApp de reservas y atención.
- `[COMPLETAR_EMAIL]` — Correo de contacto, reservas, prensa y carreras.
- `[COMPLETAR_HORARIO]` — Horarios reales de almuerzo y cena.
- `[COMPLETAR_PRECIO]` — Precios de los cortes, entradas, guarniciones y bebidas.

## 5. Recursos Visuales Generados (`src/assets/images/`)
- `src/assets/images/hero-brasas.jpg` — Primer plano de brasas y parrilla de hierro (usado en `HomeHeroSection`, `HomePrivateSpacesSection`, `OperationsHeroSection` y tarjetas de `Carta` / `Origen y Brasas`).
- `src/assets/images/equipo-parrilla.jpg` — Fotografía documental del equipo en cocina abierta (usado en `HomeTeamSection`, `AboutHeroSection` y `AboutSplitSection`).
- `src/assets/images/salon-panoramico.jpg` — Vista arquitectónica del salón principal (usado en `HomePanoramaSection`, `HomeReservationSection`, `AboutSplitSection` y `Carta`).
- `src/assets/images/corte-parrilla.jpg` — Fotografía editorial vertical de bife ancho sellado (usado en `HomeMenuSection`, `Carta` y `Origen y Brasas`).
- `src/assets/images/salon-privado.jpg` — Salón privado con mesa de madera (usado en `HomePrivateSpacesSection` y `AboutSplitSection`).
- `src/assets/images/barra-cava.jpg` — Barra minimalista y cava de vinos (usado en `HomePrivateSpacesSection`, `Carta` y `Origen y Brasas`).
