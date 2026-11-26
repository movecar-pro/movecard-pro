/**
 * ============================================================
 * CONTENIDO DE LA LANDING — fuente de datos tipada.
 * ------------------------------------------------------------
 * Hoy el contenido vive aquí como objetos TypeScript. Esto centraliza
 * todos los textos/CTAs de la home en un solo lugar (las secciones .astro
 * solo consumen estos datos, no llevan copy hardcodeado).
 *
 * 🔌 INTEGRACIÓN CMS (Decap / Netlify CMS) — pasos futuros:
 *   1. Define colecciones en /public/admin/config.yml (ej. "home").
 *   2. Guarda el contenido como Markdown/JSON en src/content/ y crea un
 *      `src/content.config.ts` con `defineCollection()` (Astro Content Layer).
 *   3. Reemplaza estos exports por `getEntry('home', 'index')` en las
 *      secciones. La forma de los datos ya está modelada abajo, así que
 *      el cambio es localizado y sin fricción.
 * ============================================================
 */

export const nav = {
  links: [
    { label: 'Inicio', href: '/' },
    { label: 'Nosotros', href: '/nosotros' },
    { label: 'Cómo Funciona', href: '/como-funciona' },
    { label: 'Precios / Planes', href: '/precios' },
  ],
  cta: 'Quiero postular',
};

/**
 * Enlace de conversión principal (WhatsApp). Lo usan los CTAs "Quiero
 * postular", "Comenzar ahora" y "Quiero ganar más". Cambiar aquí actualiza
 * todos esos botones a la vez.
 */
//export const WHATSAPP_URL = 'https://wa.me/56957918247';
export const WHATSAPP_URL = 'https://wa.link/e0k8uq';

export const hero = {
  eyebrow: 'Súmate a la plataforma de electromovilidad más moderna de Chile',
  // El span amber se resuelve en el componente; aquí marcamos la parte destacada.
  titleLead: 'Gana en promedio',
  titleHighlight: '$300.000',
  titleRest: 'líquidos a la semana. Sin auto propio.',
  subtitle: 'En una gran semana, nuestros mejores conductores han llegado a $450.000.',
  // P2: las cifras de ingreso son referenciales (base de cálculo por confirmar con Finanzas).
  note: 'Cifras referenciales, sin garantía de ingresos.',
  ctaPrimary: 'Quiero postular',
  ctaSecondary: 'Cómo funciona',
  bullets: ['Sin cuota de inscripción', 'Monitoreo de ingresos online', 'Emergencias 24/7'],
  image: { src: 'vehicles/vehicle-coolray.png', alt: 'Vehículo eléctrico Movecar.pro' },
};

export const trustStats = [
  { value: '$300.000', label: 'Promedio líquido semanal' },
  { value: 'Flota 2026', label: 'Vehículos nuevos' },
  { value: '24/7', label: 'Emergencias' },
];
// P2: nota bajo las stats — las cifras de ingreso no son una garantía.
export const trustNote = 'Cifras referenciales, sin garantía de ingresos.';

export const ventajas = {
  eyebrow: 'Ventajas de Movecar.pro',
  title: 'Muévete al futuro de la Electromovilidad',
  body: 'Maximiza tus ingresos con nuestra flota. Hoy, sin sorpresas ni letra chica.',
  cta: 'Comenzar ahora',
  badge: 'Mejor ingreso del mercado',
  highlights: [
    'Maximiza tus ingresos con nuestra flota',
    'Hasta $500.000 semanales',
    'Promedio $450.000',
  ],
};

export const simulador = {
  eyebrow: 'Calcula tu ingreso aproximado',
  title: '¿Cuánto puedes ganar con Movecar.pro?',
  body: 'Usa nuestro simulador interactivo para proyectar tus ingresos reales basadas en tu disponibilidad.',
  planes: ['MoveElectric AM', 'MoveElectric PM', 'Plan Bencina'],
  disclaimer: 'Sin compromiso. Postulación 100% online.',
  cta: 'Quiero postular',
  note: '*Las ingresos proyectadas son estimaciones referenciales basadas en patrones históricos y variables de mercado. No constituyen una garantía de ingresos futuras ni una recomendación de jornada de conducción.',
};

export const flota = {
  eyebrow: 'Flota',
  title: 'Los vehículos de nuestra flota',
  body: 'Todos incluyen seguro, mantención y soporte. Haz clic en un modelo para ver su ficha.',
  cta: 'Conocer la flota',
  // Los vehículos viven en el Content Layer (colección `fleet`, src/content/fleet/).
};

export const pasos = {
  eyebrow: 'Inscripción sin estrés',
  title: 'Inscríbete fácil. Sin cuota de inscripción.',
  body: 'Desde la inscripción hasta la entrega, hacemos un proceso simple para que empieces a generar ingresos rápido.',
  cta: 'Comenzar ahora',
  steps: [
    { day: 'Paso 1', title: 'Postula', body: 'Completa tus datos y la encuesta de perfil.' },
    { day: 'Paso 2', title: 'Evaluación', body: 'Revisamos tus documentos y antecedentes.' },
    { day: 'Paso 3', title: 'Entrevista', body: 'Nos conocemos y resolvemos tus dudas.' },
    {
      day: 'Paso 4',
      title: 'Onboarding',
      body: 'En 45 minutos firmas el contrato y te capacitamos en la App Movecar.',
    },
    {
      day: 'Paso 5',
      title: 'Entrega',
      body: 'Si quedas aprobado, esperas tu auto en lista hasta que haya uno disponible. La entrega es 48–72 h después del onboarding.',
    },
  ],
};

export const testimonios = {
  eyebrow: 'Testimonios',
  title: 'Conductores Felices',
  body: 'No lo decimos nosotros, lo dicen ellos.',
  // Etiqueta visible bajo el título: los testimonios son ilustrativos.
  label: 'Casos ilustrativos · cifras referenciales, sin garantía de ingresos',
  // 9 testimonios — carrusel: 3 por pasada en desktop, 1 a 1 en móvil.
  items: [
    {
      rating: 5,
      quote:
        'Llevamos meses trabajando con Movecar.pro y fue súper rápido. El monitoreo de una semana ya estaba en la plataforma.',
      name: 'Carlos B.',
      role: 'Santiago · 8 meses',
      income: '$430K/sem',
    },
    {
      rating: 4,
      quote:
        'Lo que más valoro es el soporte. Tuve un problema con mi mantención y el equipo respondió súper rápido.',
      name: 'María F.',
      role: 'Providencia · 1 año',
      income: '$450K/sem',
    },
    {
      rating: 5,
      quote:
        'Nada que reprochar. Todos los gastos están claros antes y la diferencia con otras plataformas es enorme.',
      name: 'Juan F.',
      role: 'Santiago · 4 meses',
      income: '$450K/sem',
    },
    {
      rating: 5,
      quote:
        'Empecé sin auto y en una semana ya estaba generando. El proceso fue claro de principio a fin.',
      name: 'Pedro G.',
      role: 'Maipú · 6 meses',
      income: '$420K/sem',
    },
    {
      rating: 5,
      quote:
        'La app me deja ver todo: ingresos, gastos y lo que recibo el jueves. Cero sorpresas.',
      name: 'Daniela R.',
      role: 'Quilicura · 4 meses',
      income: '$390K/sem',
    },
    {
      rating: 5,
      quote:
        'El auto eléctrico me bajó muchísimo los costos. Hoy gano más manejando lo mismo.',
      name: 'Andrés M.',
      role: 'Santiago · 1 año',
      income: '$385K/sem',
    },
    {
      rating: 4,
      quote:
        'Tenía dudas al principio, pero el equipo me acompañó por WhatsApp en cada paso.',
      name: 'Camila S.',
      role: 'La Florida · 5 meses',
      income: '$325K/sem',
    },
    {
      rating: 5,
      quote:
        'Si el auto falla te dan reemplazo al toque. No dejo de generar ni un día.',
      name: 'Rodrigo T.',
      role: 'Ñuñoa · 7 meses',
      income: '$340K/sem',
    },
    {
      rating: 5,
      quote:
        'Postulé 100% online y sin pagar nada para entrar. La garantía la fui pagando de mis ingresos.',
      name: 'Fernanda V.',
      role: 'Quilicura · 3 meses',
      income: '$410K/sem',
    },
  ],
};

export const fortalezas = {
  eyebrow: 'Súbete al futuro y al compromiso con el planeta',
  title: 'Fortalezas de Nuestro Modelo',
  carImage: { src: 'vehicles/top-view.webp', alt: 'Vista superior de un auto de la flota Movecar.pro con las ventajas incluidas en el plan' },
  items: [
    // C7: el "Bono de Carga" ($100.000/mes) se retiró hasta que Finanzas/Legal publiquen bases y vigencia.
    {
      icon: 'fa-shield-halved',
      title: 'Seguro',
      body: 'Seguro con gestión de siniestros y deducible máximo de 10 UF por evento.',
    },
    {
      icon: 'fa-charging-station',
      title: 'Red de Carga',
      body: 'Red de carga libre. Carga donde quieras evitando filas y esperas.',
    },
    { icon: 'fa-mobile-screen', title: 'App Movecar', body: 'Monitorea en línea tus ingresos y gastos en tiempo real.' },
    {
      icon: 'fa-leaf',
      title: 'Bajo Gasto Eléctrico',
      body: 'Vehículos eléctricos de alta eficiencia y bajo consumo.',
    },
    {
      icon: 'fa-rotate',
      title: 'Auto Reemplazo',
      body: 'Si tu auto queda fuera de servicio por un siniestro cubierto, te entregamos uno de reemplazo según disponibilidad. Mientras no lo tengas, no pagas arriendo.',
    },
  ],
};

/* Ventajas de Movecar — 5 tarjetas (en desktop grilla, en móvil carrusel con dots). */
export const ventajasMovecar = {
  eyebrow: 'Ventajas de Movecar.pro',
  title: 'Muévete al futuro de la Electromovilidad',
  subtitle: 'Maximiza tus ingresos con nuestra flota. Hoy, sin sorpresas ni letra chica.',
  cta: 'Comenzar ahora',
  items: [
    {
      icon: 'fa-clock',
      title: 'Capitaliza tu esfuerzo: el auto puede ser tuyo',
      body: 'Compra tu auto: desde las 208 semanas a un valor preferente, y desde las 260 semanas por solo $100.',
      bullets: [],
    },
    {
      icon: 'fa-leaf',
      title: 'Planes de arriendo desde 1,9 UF + km',
      body: 'Elige entre nuestros planes: canon semanal desde 1,9 UF más el valor por km hasta el tope de tu plan, con las ventajas de cada uno.',
      bullets: [],
    },
    {
      icon: 'fa-headset',
      title: 'App Movecar, asistente y datos en tiempo real',
      body: 'Monitorea tus ingresos, costos y la operación de tu vehículo en tiempo real, con emergencias atendidas 24/7.',
      bullets: [],
    },
    {
      icon: 'fa-hand-holding-dollar',
      title: 'Garantía de $350.000 en cuotas',
      body: 'Paga la garantía al contado, o con un pie de $175.000 al recibir el auto más 3 cuotas semanales.',
      bullets: [],
    },
    {
      icon: 'fa-wallet',
      title: 'Elige tu turno',
      body: 'Arrienda en turno AM (06:00 a 18:00) o PM (18:00 a 06:00), en auto eléctrico o a combustión.',
      bullets: [],
    },
  ],
};

export const appPromo = {
  title: 'App Movecar',
  body: 'La única plataforma donde podrás revisar tus ingresos y gastos en línea junto con DATA-IA, con los datos para optimizar tus rutas y una liquidación semanal transparente: ves cada ingreso y cada descuento.',
  downloadLabel: 'Descarga tu app segura',
  // Aún sin links de tienda: se informa en lugar del botón "Descargar APP".
  note: 'Te enviamos el link de descarga de la app Movecar en tu proceso de ingreso.',
  // T3: sin badges ni "Próximamente" mientras no haya links reales de tienda.
  compatibleLabel: 'Se entrega en tu onboarding \n(te enviamos el link directo de descarga)',
  stores: [] as string[],
  // Pantallas de la app: coloca en public/assets/images/app/app-earnings.webp
  image: { src: 'app/app-earnings.webp', alt: 'App Movecar — pantalla de ingresos' },
};

export const finalCta = {
  eyebrow: 'Cupos limitados',
  title: 'Empieza a generar ingresos esta semana',
  body: 'Incorpórate a Movecar.pro y maximiza tus ingresos con la mejor plataforma y flota del mercado. Obtén las mejores condiciones de arriendo pensadas en ti.',
  cta: 'Quiero ganar más',
  bullets: ['Datos seguros', 'Sin spam', 'Sin cuota de inscripción'],
};

export const footer = {
  tagline: 'La plataforma de electromovilidad para conductores en Chile.',
  columns: [
    {
      title: 'Plataforma',
      links: [
        { label: 'Cómo funciona', href: '/como-funciona' },
        { label: 'Flota', href: '/como-funciona#flota' },
        { label: 'Precios / Planes', href: '/precios' },
      ],
    },
    {
      title: 'Compañía',
      links: [
        { label: 'Nosotros', href: '/nosotros' },
        { label: 'Preguntas Frecuentes', href: '/precios/#faq' },
      ],
    },
    {
      title: 'Soporte',
      links: [
        { label: 'Ayuda', href: 'https://wa.me/56963228508' },
        { label: 'Postular', href: 'https://wa.link/e0k8uq' },
        { label: 'Contacto', href: 'https://wa.me/56963228508' },
      ],
    },
  ],
  // Redes sociales — 'icon' = clase Font Awesome brands.
  social: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/movecar-pro/',
      icon: 'fa-linkedin-in',
    },
    { label: 'Instagram', href: 'https://www.instagram.com/movecar.pro/', icon: 'fa-instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/movecar.pro/', icon: 'fa-facebook-f' },
  ],
  // Links legales: páginas con URL propia (QA C8).
  legal: [
    { label: 'Términos y condiciones', href: '/terminos-y-condiciones' },
    { label: 'Política de Privacidad', href: '/politica-de-privacidad' },
  ],
};

// Documentos legales (Términos y Privacidad): ver ./legal.ts
export { legalDocs } from './legal';

/* ============================================================
   PÁGINA: NOSOTROS
   ============================================================ */
export const about = {
  header: {
    eyebrow: 'Nosotros',
    title: 'Movemos a Chile hacia la electromovilidad',
    subtitle:
      'Somos la plataforma que le entrega a cada conductor un vehículo eléctrico o a combustión, con todo incluido, para que genere ingresos sin la carga de tener auto propio.',
  },
  // Sección 1 (hero): título + mosaico de rostros (placeholder).
  hero: {
    titleLead: 'Construimos',
    titleHighlight: 'oportunidades.',
    titleRest: 'No solo movilidad',
    paragraphs: [
      'Detrás de Movecar.pro hay un equipo que ha participado en la creación y escalamiento de compañías que han impactado a millones de personas en Latinoamérica.',
      'Hoy ponemos esa experiencia al servicio de una nueva generación de conductores, combinando tecnología, analítica avanzada y una obsesión permanente por generar valor que se ve.',
    ],
    cta: 'Quiero postular',
    // Imágenes (placeholders): mosaico de rostros + fondo tenue de manos.
    image: { src: 'team/team-mosaic.webp', alt: 'Comunidad de conductores Movecar.pro' },
    bg: 'backgrounds/nosotros.webp',
  },
  // Tercera sección: layout editorial "Más que arriendo de vehículos".
  modelo: {
    image1: { src: 'team/team.webp', alt: 'Equipo en sesión de fotos' },
    leftCol: [
      { kind: 'h', text: 'Más que un vehículo' },
      {
        kind: 'p',
        text: 'Los conductores no necesitan solamente un mejor auto. Necesitan un mejor aliado.',
      },
      {
        kind: 'p',
        text: 'Por eso creamos Movecar.pro: una plataforma pensada para ayudar a miles de conductores a generar ingresos y preocuparse menos de todo lo que ocurre fuera del volante.',
      },
      { kind: 'h', text: 'Todo lo que necesitas para generar ingresos' },
      {
        kind: 'p',
        text: 'Un vehículo es solo el comienzo.',
      },{
        kind: 'p',
        text: 'Movecar.pro reúne tecnología, soporte, ventajas del plan, analítica y servicios en un solo lugar, acompañando al conductor durante toda la operación de su vehículo para que pueda enfocarse en lo que realmente importa.',
      },
    ],
    rightCol: [
      { kind: 'h', text: 'La inteligencia detrás de cada decisión' },
      {
        kind: 'p',
        text: 'Cada kilómetro genera información.',
      },
      {
        kind: 'p',
        text: 'Movecar.pro utiliza inteligencia artificial para convertir esos datos en recomendaciones prácticas que ayudan a mejorar la operación del vehículo, optimizar el tiempo y aumentar la rentabilidad de cada turno.',
      },
      { kind: 'h', text: 'Construimos para quienes mueven las ciudades' },
      {
        kind: 'p',
        text: 'Somos emprendedores, tecnólogos y operadores. Sabemos que las mejores compañías no se construyen desde una oficina, sino entendiendo los problemas reales de las personas.',
      },
      {
        kind: 'p',
        text: 'Nuestra misión es simple: acompañar al conductor profesional con tecnología, excelencia operacional y una obsesión permanente por crear valor.',
      },
    ],
    image: { src: 'vehicles/flota.webp', alt: 'Flota Movecar.pro en estación de carga' },
  },
  mision: {
    eyebrow: 'Nuestra misión',
    title: 'Que manejar deje de ser un gasto y sea una ganancia',
    body: 'Nacimos para resolver el mayor problema del conductor de apps: el costo y el riesgo de operar un auto. Movecar.pro pone el vehículo, el seguro y la mantención; tú pones las ganas de generar ingresos.',
    cta: 'Quiero postular',
    highlights: [
      'Vehículos 100% eléctricos de alta eficiencia',
      'Incluye seguro, mantención y soporte',
      'Emergencias 24/7, soporte en horario publicado y app de monitoreo',
    ],
  },
  stats: [
    { value: '+1.200', label: 'Conductores activos' },
    { value: '98%', label: 'Satisfacción' },
    { value: '3', label: 'Ciudades en Chile' },
    { value: '24/7', label: 'Emergencias' },
  ],
  valores: {
    eyebrow: 'Nuestros valores',
    title: 'Cómo trabajamos',
    items: [
      { icon: 'fa-hand-holding-dollar', title: 'Transparencia', body: 'Cuentas claras, sin letra chica. Sabes exactamente cuánto generas y cuánto gastas.' },
      { icon: 'fa-leaf', title: 'Compromiso eco', body: 'Cada vehículo eléctrico es un paso hacia un transporte más limpio para todos.' },
      { icon: 'fa-people-group', title: 'Cercanía con los Movers', body: 'Nuestros Movers son el centro: los escuchamos y mejoramos el servicio con ellos.' },
      { icon: 'fa-headset', title: 'Cercanía', body: 'Soporte humano y rápido cuando lo necesitas, no un bot que te deja esperando.' },
      { icon: 'fa-shield-halved', title: 'Respaldo', body: 'Seguro con gestión de siniestros y auto de reemplazo (según póliza y disponibilidad).' },
      { icon: 'fa-rocket', title: 'Simpleza', body: 'Postulación 100% online, con un proceso claro de principio a fin.' },
    ],
  },
};

/* ============================================================
   PÁGINA: CÓMO FUNCIONA
   ============================================================ */
export const comoFunciona = {
  header: {
    eyebrow: 'Cómo funciona',
    title: 'De la postulación a la calle, paso a paso',
    subtitle:
      'Un proceso simple y online, sin cuota de inscripción. Te acompañamos en cada paso hasta que recibes tu vehículo y empiezas a generar.',
  },
  // Hero de la página (foto de conductor + streaks).
  hero: {
    title: '¿Por qué Movecar.pro es tu mejor opción?',
    subtitle:
      'Movecar.pro combina tecnología, soporte humano y una flota preparada para que puedas enfocarte en tus ingresos.',
    ctaPrimary: 'Quiero postular',
    ctaSecondary: 'Cómo funciona',
    bullets: ['Sin cuota de inscripción', 'Monitoreo de ingresos online', 'Emergencias 24/7'],
    image: { src: 'lifestyle/driver-wheel.png', alt: 'Conductor Movecar.pro al volante' },
  },
  // Stepper horizontal "Cómo Funciona".
  flow: {
    eyebrow: 'Ingreso a Movecar.pro',
    title: 'Cómo Funciona',
    subtitle: 'Maximiza tus ingresos con una flota lista para trabajar y olvídate de los gastos imprevistos.',
    cta: 'Quiero postular',
    steps: [
      {
        label: 'Descubre tu Potencial',
        title: 'Calcula cuánto puedes generar por semana',
        items: [
          'Simula tus ingresos según tus horas de trabajo y el tipo de auto que elijas con nuestra calculadora.',
          'Datos reales de conductores activos en Movecar.pro: decides con datos transparentes, no con promesas.',
        ],
      },
      {
        label: 'Encuentra tu vehículo ideal',
        title: 'Compara y elige el plan que mejor se adapta a ti',
        items: [
          'Revisa nuestros modelos eléctricos y bencineros: calcula autonomía, consumo y equipamiento.',
          'Postula en un clic por WhatsApp: resuelve dudas en minutos, agenda tu entrevista y avanza sin trámites lentos ni filas.',
        ],
      },
      {
        label: 'Comienza',
        title: 'Cero sorpresas. \nCero letra chica',
        items: [
          'Sabrás exactamente cuánto pagas y qué incluye tu plan antes de firmar cualquier contrato.',
          'Revisa números cuando quieras: costos y liquidaciones disponibles siempre en App Movecar.',
        ],
      },
      {
        label: 'Crece con Movecar.pro',
        title: 'Manejas y cobras. \nNos encargamos del resto',
        items: [
          'Seguro, mantenciones periódicas, permisos y soporte operativo van por nuestra cuenta para que nada detenga tus turnos.',
          'Usa las herramientas de App Movecar para multiplicar tus ingresos.',
        ],
      },
    ],
  },
  faqEyebrow: 'Preguntas frecuentes',
  faqTitle: 'Resolvemos tus dudas',
  faqs: [
    {
      title: '¿Necesito tener auto propio?',
      subtitle: 'Requisitos',
      content: 'No. Movecar.pro te arrienda el vehículo (eléctrico o a combustión) con seguro y mantención incluidos en el canon semanal.',
    },
    {
      title: '¿Qué necesito para postular?',
      content:
        'Tener entre 23 y 65 años (entre 66 y 70 se evalúa con entrevista), licencia de conducir clase B vigente con al menos 3 años de antigüedad, cédula de identidad, certificado de antecedentes y hoja de vida del conductor al día, y una cuenta de Uber Driver activa. El detalle está en las Preguntas Frecuentes de la página de Precios.',
    },
    {
      title: '¿Cuánto puedo ganar?',
      content: 'Depende de tu disponibilidad. Usa el simulador para una estimación según tus días y horas de trabajo.',
    },
    {
      title: '¿Qué pasa si el auto falla?',
      content: 'Te entregamos un vehículo de reemplazo según póliza y disponibilidad. Si queda en taller y no hay reemplazo, no pagas arriendo esos días.',
    },
    {
      title: '¿Hay costos iniciales?',
      content: 'No hay cuota de inscripción. Solo pagas la garantía de $350.000, al contado o con un pie de $175.000 al recibir el auto más 3 cuotas semanales. El plan es semanal y el precio incluye seguro, mantención y soporte.',
    },
  ],
};

/* ============================================================
   PÁGINA: PRECIOS / PLANES
   ============================================================ */
// Features incluidas en todos los planes (precio semanal "todo incluido").
export const pricing = {
  header: {
    eyebrow: 'Precios / Planes',
    title: 'Los planes más completos \ndel mercado',
    subtitle:
      'Una experiencia 360° pensada para maximizar tus ingresos: flota, tecnología, cobertura, ventajas del plan y acompañamiento real para que solo te preocupes de manejar.',
  },
  // Planes en 2 grupos. En desktop son tarjetas; en móvil, acordeones.
  groups: [
    {
      label: 'Planes MoveElectric',
      fuel: 'ev' as const,
      plans: [
        {
          id: 'electric-am',
          name: 'MoveElectric AM',
          badge: '100% Eléctrico',
          description:
            'Maximiza tus ingresos con bajo costo operativo. Ideal para complementar ingresos o trabajar de forma eficiente durante el día.',
          price: '2,79',
          period: 'UF/semanal',
          features: [
            'Sólo 0,0029 UF por km recorrido',
            'Pagas km solo hasta 1.100 km a la semana',
            'Turno: 06:00 a 18:00',
            'Seguro – 10 UF deducible por evento',
            'Auto de reemplazo según disponibilidad',
            'App Movecar, con monitoreo de ingresos, \nviajes, costos y ranking',
            'Opción de compra desde las 208 semanas; a $100 desde las 260',
          ],
          cta: 'Contratar',
        },
        {
          id: 'electric-pm',
          name: 'MoveElectric PM',
          badge: '100% Eléctrico',
          description:
            'Turno vespertino y nocturno en auto eléctrico (18:00 a 06:00): menor costo energético en los horarios de mayor demanda.',
          price: '3,49',
          period: 'UF/semanal',
          features: [
            'Sólo 0,00309 UF por km recorrido',
            'Pagas km solo hasta 1.100 km a la semana',
            'Turno: 18:00 a 06:00',
            'Seguro – 10 UF deducible por evento',
            'Auto de reemplazo según disponibilidad',
            'App Movecar, con monitoreo de ingresos, \nviajes, costos y ranking',
            'Opción de compra desde las 208 semanas; a $100 desde las 260',
          ],
          cta: 'Contratar',
        },
        {
          id: 'electric-full',
          name: 'Full Electric',
          badge: '100% Eléctrico',
          description:
            'Auto eléctrico exclusivo, disponible las 24 horas. La máxima libertad para trabajar a tu ritmo, sin turnos y con todo el potencial de ingresos.',
          price: '5,95',
          period: 'UF/semanal',
          features: [
            'Sólo 0,00389 UF por km recorrido',
            'Pagas km solo hasta 1.500 km a la semana',
            'Uso exclusivo del auto, 24 horas, sin turnos',
            'Seguro – 10 UF deducible por evento',
            'Auto de reemplazo según disponibilidad',
            'App Movecar, con monitoreo de ingresos, \nviajes, costos y ranking',
            'Opción de compra desde las 208 semanas; a $100 desde las 260',
          ],
          cta: 'Contratar',
        },
      ],
    },
    {
      label: 'Planes MoveGas',
      fuel: 'gas' as const,
      plans: [
        {
          id: 'gas-am',
          name: 'MoveGas AM',
          badge: 'Bencinero',
          description:
            'La forma más flexible y accesible de comenzar. Ideal para complementar ingresos con una baja inversión inicial.\n\n',
          price: '1,9',
          period: 'UF/semanal',
          features: [
            'Sólo 0,0028 UF por km recorrido',
            'Pagas km solo hasta 1.100 km a la semana',
            'Turno: 06:00 a 18:00',
            'Seguro – 10 UF deducible por evento',
            'Auto de reemplazo según disponibilidad',
            'App Movecar, con monitoreo de ingresos, \nviajes, costos y ranking',
            'Sin depender de carga eléctrica',
            'Opción de compra desde las 208 semanas; a $100 desde las 260',
          ],
          cta: 'Contratar',
        },
        {
          id: 'gas-pm',
          name: 'MoveGas PM',
          badge: 'Bencinero',
          description:
            'Libertad total para trabajar en horarios de alta demanda. Mayor autonomía y flexibilidad para maximizar ingresos sin depender de carga eléctrica.',
          price: '2,9',
          period: 'UF/semanal',
          features: [
            'Sólo 0,0029 UF por km recorrido',
            'Pagas km solo hasta 1.200 km a la semana',
            'Turno: 18:00 a 06:00',
            'Seguro – 10 UF deducible por evento',
            'Auto de reemplazo según disponibilidad',
            'App Movecar, con monitoreo de ingresos, \nviajes, costos y ranking',
            'Mayor potencial de ingresos',
            'Opción de compra desde las 208 semanas; a $100 desde las 260',
          ],
          cta: 'Contratar',
        },
        {
          id: 'gas-full',
          name: 'Full Gas',
          badge: 'Bencinero',
          description: 'Auto bencinero exclusivo, disponible las 24 horas. La máxima libertad para trabajar a tu ritmo, sin turnos y con todo el potencial de ingresos, sin depender de carga eléctrica.',
          price: '4,9',
          period: 'UF/semanal',
          features: [
            'Sólo 0,0033 UF por km recorrido',
            'Pagas km solo hasta 1.400 km a la semana',
            'Uso exclusivo del auto, 24 horas, sin turnos',
            'Seguro – 10 UF deducible por evento',
            'Auto de reemplazo según disponibilidad',
            'App Movecar, con monitoreo de ingresos, viajes, costos y ranking',
            'Sin depender de carga eléctrica',
            'Opción de compra desde las 208 semanas; a $100 desde las 260'
          ],
          cta: 'Contratar',
        },
      ],
    },
  ],
  // Franja reasegura ("Rápido, Transparente y Seguro").
  reassurance: {
    title: 'Rápido, Transparente y Seguro',
    body: 'Elige el plan que más te acomode. Te acompañamos desde el primer día.',
    items: [
      { icon: 'fa-bolt', title: 'Rápido', body: 'Postulación 100% online y ágil: en pocos días estás generando.' },
      { icon: 'fa-receipt', title: 'Transparente', body: 'Cuentas claras, sin letra chica: todo en tu liquidación semanal.' },
      { icon: 'fa-shield-halved', title: 'Seguro', body: 'Seguro con gestión de siniestros y emergencias atendidas 24/7.' },
    ],
  },
  // Tabla comparativa: MoveCar vs. competencia. Cada columna lleva una imagen
  // en el encabezado. En móvil solo se muestran 2 columnas (Beneficio + MoveCar).
  compare: {
    eyebrow: 'Compara',
    title: 'Asegura el mejor plan para lo que necesitas',
    subtitle:
      'No todos los planes de arriendo son iguales. Movecar.pro combina tecnología, cobertura y flexibilidad para ayudarte a generar más ingresos con uno de los planes más completos del mercado.',
    rowHead: 'Incluye',
    plans: [
      { name: 'Movecar.pro', img: 'plan/plan-movecar.png', brand: true },
      { name: 'Competidor 1', img: 'plan/plan1.png' },
      { name: 'Competidor 2', img: 'plan/plan2.png' },
      { name: 'Competidor 3', img: 'plan/plan3.png' },
    ],
    rows: [
      { label: 'Planes AM / PM diferenciados', values: ['Turnos AM y PM', true, false, false] },
      { label: 'Opción preferente de compra', values: ['Todos los planes', true, false, true] },
      {
        label: 'Cobertura eléctrica / gasolina',
        values: ['Eléctrico y gasolina\nCon tope', 'Solo eléctricos\nCon tope', 'Solo eléctricos\nCon tope', false],
      },
      {
        label: 'Seguro + deducibles preferenciales',
        values: [
          '10 UF máximo por evento',
          '10 UF daño menor / 30 UF pérdida total',
          '15 UF daño menor / 30 UF pérdida total',
          '15 UF daño menor / 30 UF pérdida total',
        ],
      },
      {
        label: 'Auto reemplazo / tiempos entrega',
        values: ['Según disponibilidad, sin arriendo mientras esperas', 'Según disponibilidad', false, 'Según disponibilidad'],
      },
      { label: 'App ingresos y gastos', values: [true, 'Básica', false, false] },
      { label: 'App + IA maximización ingresos', values: ['App Movecar', false, true, false] },
      { label: 'Flexibilidad en cuotas', values: ['Pie + 3 cuotas', 'Hasta 7 cuotas', false, false] },
      { label: 'Emergencias 24/7', values: [true, true, 'Solo técnico', true] },
      { label: 'Capacitación integrada App', values: ['Todos los modelos', false, false, false] },
      {
        label: 'Estaciones de carga',
        values: ['Libre (cualquiera)\nSin tiempos de espera', 'Red específica\nMayor tiempo de espera', 'Red específica\nMayor tiempo de espera', 'Libre'],
      },
    ],
  },
  help: {
    title: '¿Todavía con dudas?',
    body: 'Contacta a nuestro equipo de ventas y resolvemos todo antes de que postules.',
    cta: 'Contactar',
  },
};
