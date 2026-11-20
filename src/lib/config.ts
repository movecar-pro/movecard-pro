/**
 * ============================================================
 * CONFIGURACIÓN GLOBAL DEL SITIO — feature flags y constantes.
 * Se lee desde variables de entorno (PUBLIC_* para que lleguen al
 * cliente). Ver .env.example. Todas tienen un default seguro para dev.
 * ============================================================
 */

/**
 * 🖼️  GESTIÓN DE IMÁGENES (requisito del brief).
 * Regla: si PUBLIC_USE_REAL_IMAGES está definida, manda ('true'/'false').
 * Si NO está definida, el default depende del entorno:
 *   · build de producción (Vercel/Netlify) → imágenes reales (no hay que
 *     recordar setear la variable en prod).
 *   · `astro dev` → placeholders (no necesitas assets reales para desarrollar).
 */
const REAL_IMAGES_FLAG = import.meta.env.PUBLIC_USE_REAL_IMAGES;
export const USE_REAL_IMAGES: boolean =
  REAL_IMAGES_FLAG === 'true' || (REAL_IMAGES_FLAG !== 'false' && import.meta.env.PROD);

/** Ruta base pública donde vivirán los assets de imagen. */
export const IMAGE_BASE = '/assets/images';

/**
 * 📊  ANALÍTICA / TRACKING.
 * Pega aquí (o en .env) el ID de Google Analytics 4. Si está vacío,
 * BaseLayout NO inyecta ningún script de tracking (ideal para dev/preview).
 * Ver el bloque <!-- ANALYTICS --> en src/layouts/BaseLayout.astro.
 */
export const GA_MEASUREMENT_ID: string = import.meta.env.PUBLIC_GA_ID ?? '';

/**
 * 🏷️  Google Tag Manager. Si está vacío, NO se inyecta GTM (así el preview
 * de Netlify para stakeholders no mide tráfico interno). Define PUBLIC_GTM_ID
 * SOLO en producción (Vercel): PUBLIC_GTM_ID=GTM-XXXXXXX.
 */
export const GTM_CONTAINER_ID: string = import.meta.env.PUBLIC_GTM_ID ?? '';

/**
 * 🔎  noindex. Cuando PUBLIC_NOINDEX=true, BaseLayout agrega
 * <meta name="robots" content="noindex"> — úsalo en el preview de Netlify
 * para que el sitio de staging no se indexe ni compita en Google.
 */
export const NOINDEX: boolean = import.meta.env.PUBLIC_NOINDEX === 'true';

/**
 * 🌐  URL canónica del sitio. En producción (Vercel) define PUBLIC_SITE_URL.
 * Default = dominio definitivo. Se le quita la barra final por prolijidad.
 */
const SITE_URL = (import.meta.env.PUBLIC_SITE_URL ?? 'https://movecar.pro').replace(/\/+$/, '');

/** Metadatos por defecto para <head>. */
export const SITE = {
  name: 'Movecar.pro',
  shortName: 'Movecar.pro',
  url: SITE_URL,
  defaultTitle: 'Movecar.pro — Genera ingresos sin auto propio',
  defaultDescription:
    'Arrienda un vehículo eléctrico o a combustión con seguro y mantención incluidos, y genera ingresos en tu turno. Postulación 100% online en Movecar.pro.',
  locale: 'es_CL',
  // T9: og-default.jpg no existe en el repo. Mientras no haya una imagen OG diseñada
  // (1200×630), se usa un auto de la flota. Cada página puede pasar su propia `image`.
  ogImage: `${IMAGE_BASE}/vehicles/jac-e-coolray.png`,
} as const;
