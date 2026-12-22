/**
 * config.ts — Fuente única de verdad para textos, precios y datos de contacto
 * de la landing de Mostrate.
 *
 * Editá SOLO este archivo para actualizar precios, copy, links de contacto,
 * servicios, templates, etc. Ningún componente hardcodea estos valores.
 */

/* ─────────────────────────────  PRECIOS  ───────────────────────────── */
/* Editá acá los precios. Ejemplos: "USD 200", "$150.000", "A consultar". */
export const pricing = {
  landing: "$ 250.000",
  landingPro: "$ 400.000",
  sistemaBase: "$ 600.000 a $ 1.000.000",
  sistemaPersonalizado: "Valor a convenir",
};

/* ─────────────────────────────  DATOS DE CONTACTO  ─────────────────── */
export const contact = {
  email: "info@mostrateonline.com",
  whatsapp: {
    // Número en formato internacional sin "+" ni espacios, ej: "5491122334455".
    // Dejar vacío si todavía no hay número (oculta el botón flotante).
    number: "5491173133205",
    // Cómo se muestra el número en la sección de contacto.
    display: "+54 9 11 7313-3205",
    // Mensaje precargado al abrir el chat.
    message: "Hola Mostrate, quiero hacer una consulta.",
    // Texto accesible del botón flotante.
    floatLabel: "Escribinos por WhatsApp",
  },
  // Formulario de contacto (envío con Resend, ver app/actions/contact.ts).
  form: {
    // Adonde llegan las consultas.
    to: "info@mostrateonline.com",
    // Remitente: tiene que ser del dominio verificado en Resend.
    from: "Formulario web <formularios@notificaciones.mostrateonline.com.ar>",
  },
};

/** Link de wa.me al número de `contact.whatsapp`, con el mensaje precargado. */
export function whatsappUrl() {
  const { number, message } = contact.whatsapp;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/* ─────────────────────────────  SITIO / MARCA  ─────────────────────── */
export const site = {
  name: "Mostrate",
  url: "https://mostrateonline.com.ar",
  // El logo se pinta como: [first][accent] → "mos" + "trate" (acento en color)
  logo: { first: "mos", accent: "trate" },
  description:
    "Creamos, renovamos y mejoramos páginas web y sistemas para negocios y pymes de Argentina, con diseño personalizado y acompañamiento.",
};

/* ─────────────────────────────  NAV  ───────────────────────────────── */
export const nav = {
  links: [
    { label: "Servicios", href: "/#servicios", newTab: false, inFooter: true },
    { label: "Plantillas", href: "/biblioteca-templates", newTab: true, inFooter: false },
    { label: "Cómo trabajamos", href: "/#como-trabajamos", newTab: false, inFooter: true },
    { label: "Precios", href: "/#precios", newTab: false, inFooter: true },
    { label: "Preguntas frecuentes", href: "/#faq", newTab: false, inFooter: true },
  ],
  cta: { label: "Hablemos", href: "/#contacto" },
};

/* ─────────────────────────────  HERO  ──────────────────────────────── */
export const hero = {
  eyebrow: "PÁGINAS WEB HECHAS A TU MEDIDA",
  // El título se arma en 3 partes; "highlight" toma el color de acento.
  title: {
    before: "Tu página web, ",
    highlight: "sin vueltas.",
    after: "",
  },
  subtitle:
    "Mostrá tu negocio con una web profesional, adaptada a tu estilo y lista para que tus clientes te encuentren.",
  actions: {
    primary: { label: "Explorar diseños", href: "/biblioteca-templates" },
    secondary: { label: "Contarnos tu idea", href: "#contacto" },
  },
  preview: {
    label: "Previsualización de los cuatro modelos en computadora y celular",
    selector: "Elegir modelo de la portada",
  },
};

/* ─────────────────────────────  SERVICIOS  ─────────────────────────── */
export const servicios = {
  label: "Qué ofrecemos",
  title: ["Todo lo que necesitás", "para estar online"],
  subtitle: "Nosotros nos encargamos de todo el proceso, vos solo te ocupás de tu negocio.",
  items: [
    {
      icon: "diseno" as const,
      title: "Diseño personalizado",
      desc: "Armamos una web con la identidad de tu empresa, con tus colores, tu contenido y tu estilo.",
    },
    {
      icon: "hosting" as const,
      title: "Tu lugar en internet",
      desc: "Nos ocupamos de publicar tu página y mantenerla disponible en tu propio dominio.",
    },
    {
      icon: "responsive" as const,
      title: "Se ve bien en cualquier pantalla",
      desc: "Tus clientes van a poder navegarla cómodamente desde el celular, la tablet o la computadora.",
    },
    {
      icon: "mantenimiento" as const,
      title: "Mantenimiento",
      desc: "Cambios de contenido, actualizaciones y soporte.",
    },
  ],
};

/* ─────────────────────────────  TEMPLATES  ─────────────────────────── */
export const templates = {
  label: "Plantillas",
  title: ["Elegís el diseño,", "nosotros lo adaptamos"],
  subtitle:
    "Cuatro diseños pensados para distintos rubros. Mismo proceso, resultado único para cada cliente.",
  cta: "Ver demo en vivo",
  items: [
    {
      slug: "profesional",
      name: "Profesional",
      previewAddress: "estudiorivas.com",
      desc: "Ideal para contadores, abogados, consultores.",
      tag: "Servicios profesionales",
    },
    {
      slug: "comercio",
      name: "Comercio",
      previewAddress: "casabonita.com.ar",
      desc: "Para tiendas, locales, productos físicos.",
      tag: "Comercio local",
    },
    {
      slug: "gastronomia",
      name: "Gastronomía",
      previewAddress: "cantinasorrento.com.ar",
      desc: "Restaurantes, cafés, deliveries, catering.",
      tag: "Gastronomía",
    },
    {
      slug: "bienestar",
      name: "Bienestar",
      previewAddress: "nucleotraining.com.ar",
      desc: "Gimnasios, nutricionistas, psicólogos, coaches.",
      tag: "Salud y bienestar",
    },
  ],
};

/* ─────────────────────────────  PRECIOS (SECCIÓN)  ─────────────────── */
export const precios = {
  label: "Precios",
  title: "Sin letras chicas",
  subtitle: "Elegí el plan que mejor se adapte a lo que necesitás.",
  plans: [
    {
      name: "Landing",
      price: pricing.landing,
      features: [
        "1 página sin espacio para cargar o modificar contenido",
        "1 año de hosting y dominio gratis",
        "3 meses de soporte bonificados",
        "Entrega en 7 días hábiles",
        "Hasta 7 secciones",
      ],
    },
    {
      name: "Landing Pro",
      price: pricing.landingPro,
      features: [
        "Hasta 5 páginas sin espacio para cargar o modificar contenido",
        "1 año de hosting y dominio gratis",
        "3 meses de soporte bonificados",
        "Entrega en 10 días hábiles",
      ],
    },
    {
      name: "Sistema base",
      price: pricing.sistemaBase,
      features: [
        "Sistema personalizado con posibilidad de agregar, quitar y modificar contenido",
        "1 año de hosting y dominio gratis",
        "4 meses de soporte bonificados",
      ],
    },
    {
      name: "Sistema personalizado",
      price: pricing.sistemaPersonalizado,
      features: [
        "Sistema personalizado con funciones a determinar según la lógica de negocio de cada cliente",
        "1 año de hosting y dominio gratis",
        "6 meses de soporte",
        "Entrega a convenir",
      ],
    },
  ],
};

/* ──────────────────────── CÓMO TRABAJAMOS ─────────────────────────── */
export const comoTrabajamos = {
  label: "Cómo trabajamos",
  title: "Tu web en 4 pasos",
  subtitle: "Te acompañamos desde la primera idea hasta la publicación.",
  items: [
    { number: "01", title: "Nos contás", desc: "Conocemos lo que ofrecés y qué necesitás comunicar." },
    { number: "02", title: "Lo desarrollamos", desc: "Tomamos lo que nos contaste y empezamos a darle forma a tu página." },
    { number: "03", title: "Lo revisamos juntos", desc: "Te mostramos cómo quedó para ajustar los detalles antes de publicarla." },
    { number: "04", title: "Lo publicamos", desc: "Dejamos la web online, lista para potenciar tu negocio." },
  ],
};

/* ───────────────────────────── FAQ ────────────────────────────────── */
export const faq = {
  label: "Preguntas frecuentes",
  title: "Antes de empezar",
  subtitle: "Las respuestas a las dudas más comunes sobre el proceso.",
  items: [
    { question: "¿Qué información necesito preparar?", answer: "Una descripción de tu negocio, servicios o productos, datos de contacto e imágenes. Si algo falta, te ayudamos a ordenarlo." },
    { question: "¿Necesito tener un dominio?", answer: "No, nosotros nos encargamos de registrarlo y dejarlo funcionando con tu página." },
    { question: "¿La página se puede ver en el celular?", answer: "Sí, cada diseño se adapta para poder usarlo en teléfonos, tablets y computadoras." },
    { question: "¿Puedo cambiar textos o fotos una vez que quedó publicada?", answer: "Sí, todos los planes incluyen desde 3 meses de soporte bonificado." },
    { question: "¿Cuánto demora?", answer: "El plazo depende del servicio que elijas y de que cuentes con el contenido necesario para armar la web." },
  ],
};

/* ─────────────────────────────  CONTACTO (SECCIÓN)  ────────────────── */
export const contacto = {
  label: "Contacto",
  title: "¿Arrancamos?",
  subtitle: "Contanos un poco sobre tu negocio y te respondemos a la brevedad.",
  // Rótulos de los datos de contacto (los valores salen de `contact`).
  infoLabels: {
    email: "Email",
    whatsapp: "WhatsApp",
  },
  form: {
    name: { label: "Nombre", placeholder: "Tu nombre o el de tu negocio" },
    email: { label: "Email", placeholder: "tucorreo@ejemplo.com" },
    message: {
      label: "Mensaje",
      placeholder: "Contanos brevemente qué necesitás...",
    },
    submit: "Enviar consulta",
    sending: "Enviando...",
    // Leyenda debajo del botón; el link lleva a /privacidad.
    privacyNotice: { before: "Al enviar la consulta aceptás el", link: "aviso de privacidad" },
    success: "¡Gracias! Recibimos tu consulta y te respondemos a la brevedad.",
    // Campo trampa anti-spam: oculto para personas, los bots lo completan.
    honeypot: "website",
    errors: {
      name: "Ingresá tu nombre.",
      email: "Ingresá un email válido.",
      messageShort: "Contanos qué necesitás (al menos 10 caracteres).",
      message: "El mensaje puede tener hasta 2000 caracteres.",
      spam: "No pudimos enviar la consulta. Esperá unos segundos y probá de nuevo.",
      send: "No pudimos enviar la consulta. Probá de nuevo o escribinos por mail.",
    },
  },
};

/* ─────────────────────────────  FOOTER  ────────────────────────────── */
export const footer = {
  text: `© ${new Date().getFullYear()} Mostrate · Hecho con cuidado en Buenos Aires`,
  privacyLabel: "Aviso de privacidad",
};

/* ─────────────────────────────  AVISO DE PRIVACIDAD  ───────────────── */
/*
 * Texto base de la Ley N° 25.326, adaptado del kit (catalog/sections/privacy).
 * No es asesoramiento legal: queda pendiente de revisión por un abogado.
 * Si se suma un proveedor que procese datos (otro mail, analytics, cookies,
 * captcha), hay que nombrarlo acá y actualizar `lastUpdated`.
 */
export const privacidad = {
  label: "Legal",
  closeLabel: "Cerrar aviso de privacidad",
  title: "Aviso de privacidad",
  lastUpdated: "2026-12-20",
  lastUpdatedLabel: "Última actualización: 20 de diciembre de 2026",
  sections: [
    {
      heading: "Quién es responsable de tus datos",
      paragraphs: [
        `El responsable de los datos personales que se recolectan en este sitio es Mostrate. Para cualquier consulta sobre tus datos podés escribir a ${contact.email}.`,
      ],
    },
    {
      heading: "Qué datos recolectamos y para qué",
      paragraphs: [
        "Cuando completás el formulario de contacto recolectamos tu nombre, tu email y el mensaje que nos escribís.",
        "Usamos esos datos únicamente para responder tu consulta. No los usamos para enviarte publicidad ni los vendemos o cedemos a terceros.",
      ],
    },
    {
      heading: "Quién más procesa tus datos",
      paragraphs: [
        "Para que el sitio funcione usamos proveedores que pueden procesar tus datos en servidores ubicados fuera de la Argentina: el servicio de hosting del sitio, el servicio que envía los mensajes del formulario por email y el de nuestro correo electrónico. Solo procesan los datos para prestarnos ese servicio.",
        "El sitio no usa cookies ni herramientas de medición de visitas.",
      ],
    },
    {
      heading: "Cuánto tiempo guardamos tus datos",
      paragraphs: [
        "Guardamos tus datos mientras sea necesario para responder tu consulta y dar seguimiento a la conversación. Podés pedirnos que los borremos en cualquier momento.",
      ],
    },
    {
      heading: "Tus derechos",
      paragraphs: [
        `Podés pedir acceso, rectificación, actualización o supresión de tus datos escribiendo a ${contact.email}. Te vamos a responder dentro de los plazos que fija la Ley N° 25.326 de Protección de los Datos Personales.`,
        "El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley N° 25.326.",
        "La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
      ],
    },
  ],
};

const variableSinUsar = 1;
