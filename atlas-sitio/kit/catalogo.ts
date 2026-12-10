/*
 * Catálogo de bloques de los sitios de Altius.
 *
 * Cada tipo de sección que se desarrolla para un sitio queda registrado acá,
 * con sus campos, y desde ese momento lo puede usar cualquier sitio nuevo. Es
 * la biblioteca que crece con cada proyecto: antes de crear un bloque nuevo se
 * revisa si uno de estos ya sirve (tal cual, con otra variante o con un campo
 * más). Reglas para agregar o cambiar bloques: skill «altius-sitio-editable».
 *
 * Nunca se renombra ni se le cambia el tipo a una clave publicada: los sitios
 * ya guardados la usan. Los campos nuevos entran opcionales.
 */

import type { Campo } from "./campos";

export type Bloque = {
  tipo: string;
  nombre: string;
  /** Una línea: para qué sirve. La ve el dueño al agregar una sección. */
  descripcion: string;
  /** Nombre de un icono de lucide-react (solo lo usa el portal). */
  icono: string;
  campos: readonly Campo[];
  /**
   * Solo lo pone Altius al armar el sitio; el dueño lo edita, ordena u oculta,
   * pero no lo ve en «Agregar sección».
   */
  soloAltius?: boolean;
};

const boton = (clave: string, etiqueta: string): Campo => ({
  tipo: "enlace",
  clave,
  etiqueta,
  ayuda: "Texto del botón y adónde lleva: una página del sitio (/contacto), WhatsApp, teléfono o una web.",
});

export const CATALOGO = [
  {
    tipo: "portada",
    nombre: "Portada",
    descripcion: "La primera sección: título grande, una bajada, imagen y botón.",
    icono: "PanelTop",
    campos: [
      { tipo: "texto", clave: "antetitulo", etiqueta: "Texto sobre el título", max: 90 },
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 160, requerido: true },
      {
        tipo: "texto",
        clave: "titulo_destacado",
        etiqueta: "Parte del título en otro color",
        max: 60,
        ayuda: "Copia aquí, tal cual, las palabras del título que quieres destacar. Déjalo vacío si no.",
      },
      { tipo: "parrafos", clave: "bajada", etiqueta: "Bajada", max: 280 },
      { tipo: "imagen", clave: "imagen", etiqueta: "Imagen", proporcion: "16:9" },
      boton("boton", "Botón principal"),
      boton("boton_secundario", "Botón secundario"),
      {
        tipo: "opcion",
        clave: "estilo",
        etiqueta: "Diseño",
        defecto: "lado",
        opciones: [
          { valor: "lado", etiqueta: "Imagen al lado" },
          { valor: "fondo", etiqueta: "Imagen de fondo" },
        ],
      },
    ],
  },
  {
    tipo: "texto_imagen",
    nombre: "Texto con imagen",
    descripcion: "Un título y párrafos junto a una foto. Para «quiénes somos» o explicar algo.",
    icono: "LayoutPanelLeft",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90, requerido: true },
      { tipo: "parrafos", clave: "texto", etiqueta: "Texto", max: 1500, ayuda: "Deja una línea en blanco para separar párrafos." },
      { tipo: "imagen", clave: "imagen", etiqueta: "Imagen", proporcion: "4:3" },
      boton("boton", "Botón"),
      {
        tipo: "opcion",
        clave: "lado",
        etiqueta: "Imagen a la",
        defecto: "derecha",
        opciones: [
          { valor: "derecha", etiqueta: "Derecha" },
          { valor: "izquierda", etiqueta: "Izquierda" },
        ],
      },
    ],
  },
  {
    tipo: "servicios",
    nombre: "Servicios",
    descripcion: "Tarjetas con lo que ofreces: nombre, descripción y, si quieres, precio y foto.",
    icono: "LayoutGrid",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90 },
      { tipo: "parrafos", clave: "bajada", etiqueta: "Bajada", max: 280 },
      {
        tipo: "lista",
        clave: "items",
        etiqueta: "Servicios",
        singular: "servicio",
        min: 1,
        max: 12,
        campos: [
          { tipo: "texto", clave: "titulo", etiqueta: "Nombre", max: 60, requerido: true },
          { tipo: "parrafos", clave: "texto", etiqueta: "Descripción", max: 300 },
          { tipo: "texto", clave: "precio", etiqueta: "Precio", max: 30, placeholder: "Desde $25.000" },
          { tipo: "imagen", clave: "imagen", etiqueta: "Foto", proporcion: "4:3" },
          { tipo: "enlace", clave: "enlace", etiqueta: "Botón", ayuda: "Opcional: adónde lleva la tarjeta (/servicios/terapia, WhatsApp…)." },
        ],
      },
    ],
  },
  {
    tipo: "cifras",
    nombre: "Cifras",
    descripcion: "Números que dan confianza: años, clientes, atenciones.",
    icono: "ChartNoAxesColumn",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90 },
      {
        tipo: "lista",
        clave: "items",
        etiqueta: "Cifras",
        singular: "cifra",
        min: 1,
        max: 4,
        campos: [
          { tipo: "texto", clave: "valor", etiqueta: "Número", max: 12, requerido: true, placeholder: "+2.000" },
          { tipo: "texto", clave: "etiqueta", etiqueta: "Qué es", max: 50, requerido: true, placeholder: "pacientes atendidos" },
        ],
      },
    ],
  },
  {
    tipo: "testimonios",
    nombre: "Testimonios",
    descripcion: "Lo que dicen tus clientes, con su nombre.",
    icono: "Quote",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90 },
      { tipo: "parrafos", clave: "bajada", etiqueta: "Bajada", max: 280 },
      {
        tipo: "lista",
        clave: "items",
        etiqueta: "Testimonios",
        singular: "testimonio",
        min: 1,
        max: 24,
        campos: [
          { tipo: "parrafos", clave: "cita", etiqueta: "Lo que dijo", max: 400, requerido: true },
          { tipo: "texto", clave: "nombre", etiqueta: "Nombre", max: 60, requerido: true },
          { tipo: "texto", clave: "detalle", etiqueta: "Detalle", max: 60, placeholder: "Cliente desde 2024" },
        ],
      },
    ],
  },
  {
    tipo: "equipo",
    nombre: "Equipo",
    descripcion: "Las personas detrás del negocio, con foto y cargo.",
    icono: "Users",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90 },
      { tipo: "parrafos", clave: "bajada", etiqueta: "Bajada", max: 280 },
      {
        tipo: "lista",
        clave: "items",
        etiqueta: "Personas",
        singular: "persona",
        min: 1,
        max: 16,
        campos: [
          { tipo: "texto", clave: "nombre", etiqueta: "Nombre", max: 60, requerido: true },
          { tipo: "texto", clave: "cargo", etiqueta: "Cargo", max: 90 },
          { tipo: "parrafos", clave: "descripcion", etiqueta: "Descripción", max: 400 },
          { tipo: "imagen", clave: "foto", etiqueta: "Foto", proporcion: "4:5" },
          { tipo: "enlace", clave: "enlace", etiqueta: "Enlace", ayuda: "Opcional: a su perfil o a una página del sitio." },
        ],
      },
    ],
  },
  {
    tipo: "galeria",
    nombre: "Galería",
    descripcion: "Fotos de tu local, tus trabajos o tus productos.",
    icono: "Images",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90 },
      {
        tipo: "lista",
        clave: "items",
        etiqueta: "Fotos",
        singular: "foto",
        min: 1,
        max: 24,
        campos: [{ tipo: "imagen", clave: "imagen", etiqueta: "Foto", proporcion: "1:1", requerido: true }],
      },
    ],
  },
  {
    tipo: "preguntas",
    nombre: "Preguntas frecuentes",
    descripcion: "Preguntas y respuestas que se abren al tocarlas.",
    icono: "MessageCircleQuestionMark",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90 },
      {
        tipo: "lista",
        clave: "items",
        etiqueta: "Preguntas",
        singular: "pregunta",
        min: 1,
        max: 20,
        campos: [
          { tipo: "texto", clave: "pregunta", etiqueta: "Pregunta", max: 140, requerido: true },
          { tipo: "parrafos", clave: "respuesta", etiqueta: "Respuesta", max: 800, requerido: true },
        ],
      },
    ],
  },
  {
    tipo: "llamado",
    nombre: "Llamado a la acción",
    descripcion: "Una franja destacada con una frase y un botón. Va bien al final.",
    icono: "Megaphone",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90, requerido: true },
      { tipo: "parrafos", clave: "texto", etiqueta: "Texto", max: 280 },
      boton("boton", "Botón"),
    ],
  },
  {
    tipo: "contacto",
    nombre: "Contacto",
    descripcion: "Cómo llegar y cómo hablarte. Usa los datos del negocio.",
    icono: "MapPin",
    campos: [
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 90 },
      { tipo: "parrafos", clave: "texto", etiqueta: "Texto", max: 400 },
      {
        tipo: "parrafos",
        clave: "horario",
        etiqueta: "Horario",
        max: 300,
        placeholder: "Lunes a viernes de 9:00 a 19:00\nSábado de 10:00 a 14:00",
        ayuda: "Una línea por cada tramo.",
      },
      {
        tipo: "opcion",
        clave: "mapa",
        etiqueta: "Mapa",
        defecto: "si",
        opciones: [
          { valor: "si", etiqueta: "Mostrar mapa" },
          { valor: "no", etiqueta: "Sin mapa" },
        ],
      },
    ],
  },
  {
    tipo: "especial",
    nombre: "Sección especial",
    descripcion: "Una sección hecha a medida por Altius (videos, entrevistas, listados). Aquí editas sus textos.",
    icono: "Sparkles",
    soloAltius: true,
    campos: [
      { tipo: "texto", clave: "antetitulo", etiqueta: "Texto sobre el título", max: 60 },
      { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 120 },
      { tipo: "parrafos", clave: "bajada", etiqueta: "Bajada", max: 400 },
      { tipo: "enlace", clave: "enlace", etiqueta: "Enlace", ayuda: "Opcional: por ejemplo «Ver todas las columnas»." },
    ],
  },
] as const satisfies readonly Bloque[];

export type TipoBloque = (typeof CATALOGO)[number]["tipo"];

const POR_TIPO = new Map<string, Bloque>(CATALOGO.map((bloque) => [bloque.tipo, bloque]));

export function bloqueDe(tipo: string): Bloque | null {
  return POR_TIPO.get(tipo) ?? null;
}

/** Los bloques que el dueño de un sitio puede agregar (null: todos). */
export function bloquesPermitidos(permitidos: readonly string[] | null | undefined): Bloque[] {
  const agregables = (CATALOGO as readonly Bloque[]).filter((bloque) => !bloque.soloAltius);
  if (!permitidos) return agregables;
  const conjunto = new Set(permitidos);
  return agregables.filter((bloque) => conjunto.has(bloque.tipo));
}
