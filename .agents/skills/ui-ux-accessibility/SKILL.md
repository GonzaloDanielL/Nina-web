---
name: ui-ux-accessibility
description: Estándares de UI, Leyes UX y Accesibilidad WCAG 2.2 AA filtrados para @corporate.
---

# **Lineamientos UI, UX y Accesibilidad Web (sapi)**

**Jerarquía de Prioridad:** Cuando exista `.sapi/design-blueprint.md`, sus bloques `[GENES_*]` y `[SECTION_*]` / `[PAGE_*]` tienen prioridad absoluta sobre espaciados, radios, bordes, antetítulos y distribución de columnas. Estas reglas actúan como respaldo estructural (en `/maquetar`, `/ordenar` o secciones nuevas) y como estándar obligatorio de color, responsividad, UX y accesibilidad.

## **UI-1. Espaciado, Grilla y Layout `[@global]`**

* **Escala de 8pt:** Usa incrementos estándar de Tailwind (`p-4`, `p-6`, `p-8`, `py-16`, `py-24`, `gap-6`, `gap-8`). Prohibido valores arbitrarios en corchetes (`p-[13px]`, `w-[311px]`).  
* **Ritmo y superficies (Respaldo):** Si no hay blueprint, usa `py-16 md:py-24` entre secciones y `p-6 md:p-8` dentro de tarjetas. Respeta el tratamiento de bordes, divisores (`border-b border-border`) y radios definidos en `[GENES_SURFACES]`.  
* **Grillas y Carrusel Móvil:** Sigue la distribución del blueprint. En móvil (`< md`), cuando una sección tenga **3 o más tarjetas**, renderízalas en una fila horizontal deslizable con `scroll-snap` (`flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 md:mx-0 md:px-0 md:grid md:overflow-visible`) con tarjetas `w-[85%] sm:w-[70%] shrink-0 snap-center md:w-auto`, en lugar de apilarlas verticalmente.  
* **Etiqueta `<body>` limpia:** En `BaseLayout`, mantén `<body class="antialiased">` sin `overflow-x-hidden` ni alturas fijas (`min-h-screen`, `h-screen`), ya que `tokens.css` aplica fondo, color y tipografía base.

## **UI-3. Sistema Cromático 60-30-10 y Tokens `[@global]`**

* **Proporción 60-30-10:** 60% fondo neutro (`bg-bg-main`), 30% superficies y texto (`bg-bg-surface`, `text-primary`), 10% acento exclusivo para CTAs y estados activos (`bg-accent`).  
* **Clases nativas @theme:** Usa siempre las utilidades compiladas por Tailwind v4 (`bg-bg-main`, `bg-bg-surface`, `text-primary`, `bg-accent`, `border-border`). Prohibido usar corchetes redundantes (`bg-[var(--color-...)]`) o colores hardcodeados (`slate-*`, `gray-*`, `blue-*`).  
* **Anti-clichés:** Prohibido degradados en texto (`bg-clip-text`), sombras neón saturadas y negro puro (`#000000`) sobre blanco puro (`#FFFFFF`).

## **UI-6. Elevación, Botones e Iconografía `[@global]`**

* **Z-index y elevación:** Sombras sutiles (`shadow-sm` / `shadow-md`) en claro y *Surface Tinting* en oscuro. Capas estrictas: contenido `z-0`, header `z-30`, menús `z-40`, modales/drawers `z-50`, toasts `z-60`.  
* **Jerarquía de acciones:** Máximo un botón primario (`bg-accent`) por sección; secundarios con borde (`border border-border`) y terciarios fantasma. Todo control interactivo debe incluir estados `hover:`, `active:scale-[0.98]`, `focus-visible:ring-2` y `disabled:opacity-50`.  
* **Iconos:** Una sola familia vectorial en todo el proyecto con trazo uniforme (`w-5 h-5` estándar, `w-6 h-6` destacado).

## **UI-8. Interacción Segura y Composición del Hero `[@global]`**

* **Sin ocultamiento por scroll:** Usa solo transiciones CSS ligeras (`motion-safe:transition-all motion-safe:duration-200`) en `:hover` y `:focus-visible`. Prohibido `opacity: 0` inicial o animaciones bloqueantes por scroll.  
* **Visibilidad inicial del Hero:** Mantén el titular `<h1>` conciso (idealmente ≤ 2 líneas en escritorio) para que titular, bajada y CTAs principales sean visibles en el primer pantallazo sin comprimir imágenes panorámicas inferiores.

## **UX-2. Carga Cognitiva, Conversión y Microcopy `[@global @landing @corporate @commerce @portfolio @dashboard]`**

* **Ley de Miller y Hick:** Máximo 5 enlaces de primer nivel en el `<nav>` principal y máximo 7 elementos por grupo en paneles o menús laterales. Formularios de contacto solo con campos esenciales.  
* **Conversión y Von Restorff:** Ubica los CTAs clave en Hero y cierre; en tablas de precios, destaca el plan recomendado con el color de acento (`10%`).  
* **Copy concreto:** Prohibido clichés genéricos (*"Llevamos tu negocio al siguiente nivel"*). Redacta propuestas de valor directas con datos reales del negocio.
