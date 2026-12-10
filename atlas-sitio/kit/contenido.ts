/*
 * Kit de sitios editables de Altius: la forma del contenido.
 *
 * Lo mismo que guarda Atlas, lo que entrega /api/sitios/contenido y lo que
 * renderiza el sitio. Portable (ver campos.ts).
 */

import type { Campo, DatosBloque, Imagen } from "./campos";

export type Seccion = {
  /** Id estable de la sección dentro de la página. */
  id: string;
  tipo: string;
  visible: boolean;
  /** La puso Altius y el dueño solo la edita: no la mueve, oculta ni borra. */
  fija?: boolean;
  /**
   * Identifica una sección hecha a medida (bloque «especial»): el sitio decide
   * qué dibujar con ella. La pone Altius; el dueño no la cambia.
   */
  clave?: string;
  datos: DatosBloque;
};

export type Seo = { titulo?: string; descripcion?: string; imagen?: Imagen | null };

export type Ajustes = {
  nombre?: string;
  logo?: Imagen | null;
  telefono?: string;
  whatsapp?: string;
  correo?: string;
  direccion?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  linkedin?: string;
  youtube?: string;
};

/** Datos del negocio: valen para todo el sitio (encabezado, pie, contacto). */
export const CAMPOS_AJUSTES: readonly Campo[] = [
  { tipo: "texto", clave: "nombre", etiqueta: "Nombre del negocio", max: 80, requerido: true },
  { tipo: "imagen", clave: "logo", etiqueta: "Logo" },
  { tipo: "texto", clave: "telefono", etiqueta: "Teléfono", max: 20, formato: "telefono", placeholder: "+56 2 2345 6789" },
  { tipo: "texto", clave: "whatsapp", etiqueta: "WhatsApp", max: 20, formato: "telefono", placeholder: "+56 9 1234 5678" },
  { tipo: "texto", clave: "correo", etiqueta: "Correo", max: 120, formato: "correo" },
  { tipo: "texto", clave: "direccion", etiqueta: "Dirección", max: 160, placeholder: "Av. Providencia 1234, Providencia" },
  { tipo: "texto", clave: "instagram", etiqueta: "Instagram", max: 200, formato: "url", placeholder: "instagram.com/tunegocio" },
  { tipo: "texto", clave: "facebook", etiqueta: "Facebook", max: 200, formato: "url" },
  { tipo: "texto", clave: "tiktok", etiqueta: "TikTok", max: 200, formato: "url" },
  { tipo: "texto", clave: "linkedin", etiqueta: "LinkedIn", max: 200, formato: "url" },
  { tipo: "texto", clave: "youtube", etiqueta: "YouTube", max: 200, formato: "url" },
];

/** Cómo aparece cada página en Google y al compartirla. */
export const CAMPOS_SEO: readonly Campo[] = [
  {
    tipo: "texto",
    clave: "titulo",
    etiqueta: "Título en Google",
    max: 100,
    ayuda: "Lo que sale en azul en Google y en la pestaña del navegador. Google muestra unos 60 caracteres.",
  },
  {
    tipo: "parrafos",
    clave: "descripcion",
    etiqueta: "Descripción en Google",
    max: 300,
    ayuda: "Una o dos frases bajo el título en Google, que muestra unos 160 caracteres.",
  },
  { tipo: "imagen", clave: "imagen", etiqueta: "Imagen al compartir", proporcion: "1.91:1", ayuda: "La que aparece al mandar el enlace por WhatsApp o redes." },
];

// ---------------------------------------------------------------------------
// Colecciones: artículos, columnas, noticias. Cada entrada se publica sola.
// ---------------------------------------------------------------------------

export type Coleccion = {
  /** Clave estable (`columnas`). */
  clave: string;
  /** Cómo la ve el dueño: «Columnas». */
  nombre: string;
  /** «columna». */
  singular: string;
  /** Dónde vive cada entrada en el sitio: `/pensamiento-critico` → `/pensamiento-critico/<slug>`. */
  ruta: string;
  /** Categorías sugeridas al escribir. */
  categorias?: string[];
};

export type DatosEntrada = {
  titulo?: string;
  extracto?: string;
  autor?: string;
  autor_cargo?: string;
  categoria?: string;
  /** AAAA-MM-DD */
  fecha?: string;
  imagen?: Imagen | null;
  imagen_pie?: string;
  /** Párrafos separados por una línea en blanco. «## » subtítulo, «> » cita, «1. » o «- » lista. */
  cuerpo?: string;
};

export type EntradaPublica = DatosEntrada & { slug: string; coleccion: string; publicado_at: string | null };

/** Respuesta de /api/sitios/entradas. */
export type EntradasSitio = { coleccion: string; entradas: EntradaPublica[]; borrador: boolean };

export function camposEntrada(categorias: readonly string[] = []): readonly Campo[] {
  return [
    { tipo: "texto", clave: "titulo", etiqueta: "Título", max: 200, requerido: true },
    {
      tipo: "parrafos",
      clave: "extracto",
      etiqueta: "Bajada",
      max: 400,
      requerido: true,
      ayuda: "Una o dos frases que invitan a leer. Se usa en el listado, en Google y al compartir.",
    },
    { tipo: "texto", clave: "autor", etiqueta: "Autor", max: 120, requerido: true },
    { tipo: "texto", clave: "autor_cargo", etiqueta: "Cargo del autor", max: 160 },
    { tipo: "texto", clave: "categoria", etiqueta: "Categoría", max: 60, sugerencias: categorias },
    { tipo: "texto", clave: "fecha", etiqueta: "Fecha", max: 10, formato: "fecha", requerido: true },
    { tipo: "imagen", clave: "imagen", etiqueta: "Imagen principal", proporcion: "16:9" },
    { tipo: "texto", clave: "imagen_pie", etiqueta: "Pie de la imagen", max: 200 },
    {
      tipo: "parrafos",
      clave: "cuerpo",
      etiqueta: "Texto",
      max: 80000,
      requerido: true,
      ayuda: "Deja una línea en blanco entre párrafos. «## » al inicio hace un subtítulo, «> » una cita y «1. » o «- » una lista.",
    },
  ];
}

/** Partes del cuerpo de una entrada, para dibujarlo sin HTML. */
export type ParteCuerpo =
  | { tipo: "parrafo"; texto: string }
  | { tipo: "subtitulo"; texto: string }
  | { tipo: "cita"; texto: string }
  | { tipo: "lista"; ordenada: boolean; items: string[] };

export function partesDelCuerpo(cuerpo: string | undefined): ParteCuerpo[] {
  const partes: ParteCuerpo[] = [];
  const bloques = (cuerpo ?? "")
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((bloque) => bloque.trim())
    .filter(Boolean);
  for (const bloque of bloques) {
    if (/^#{1,3} /.test(bloque)) {
      partes.push({ tipo: "subtitulo", texto: bloque.replace(/^#{1,3} /, "").trim() });
      continue;
    }
    if (bloque.startsWith("> ")) {
      partes.push({ tipo: "cita", texto: bloque.replace(/^> ?/gm, "").trim() });
      continue;
    }
    const lineas = bloque.split("\n");
    const ordenada = lineas.every((linea) => /^\d+[.)] /.test(linea));
    const vinetas = lineas.every((linea) => /^[-•*] /.test(linea));
    if (ordenada || vinetas) {
      const items = lineas.map((linea) => linea.replace(/^(\d+[.)]|[-•*]) /, "").trim());
      const anterior = partes[partes.length - 1];
      // Párrafos de lista consecutivos (un elemento por párrafo) forman una sola lista.
      if (anterior?.tipo === "lista" && anterior.ordenada === ordenada) anterior.items.push(...items);
      else partes.push({ tipo: "lista", ordenada, items });
      continue;
    }
    partes.push({ tipo: "parrafo", texto: bloque });
  }
  return partes;
}

/** Slug a partir de un título: minúsculas, sin tildes, palabras unidas por guiones. */
export function slugDe(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 100)
    .replace(/-+$/g, "");
}

export type PaginaPublica = { ruta: string; titulo: string; orden: number; actualizado_at: string | null };

/** Respuesta de /api/sitios/contenido. */
export type ContenidoSitio = {
  sitio: { nombre: string; dominio: string | null; ajustes: Ajustes; publicado_at: string | null };
  paginas: PaginaPublica[];
  pagina: { ruta: string; titulo: string; seo: Seo; secciones: Seccion[] } | null;
  borrador: boolean;
};

/**
 * Variables de tema que usan los bloques. El sitio las define en su CSS global
 * con su diseño; el portal las aplica a la vista previa desde sitios.tema.
 */
export const TEMA_POR_DEFECTO = {
  "--sitio-fondo": "#ffffff",
  "--sitio-superficie": "#f6f6f4",
  "--sitio-texto": "#16181d",
  "--sitio-suave": "#5b6170",
  "--sitio-borde": "#e4e4e0",
  "--sitio-primario": "#1f4fd6",
  "--sitio-primario-texto": "#ffffff",
  "--sitio-fuente-titulos": "inherit",
  "--sitio-fuente-texto": "inherit",
  "--sitio-radio": "14px",
} as const;

export type VariableTema = keyof typeof TEMA_POR_DEFECTO;

export function variablesDeTema(tema: Record<string, unknown> | null | undefined): Record<string, string> {
  const variables: Record<string, string> = { ...TEMA_POR_DEFECTO };
  for (const clave of Object.keys(TEMA_POR_DEFECTO)) {
    const valor = tema?.[clave];
    // Solo valores de CSS simples: colores, medidas y nombres de fuente.
    if (typeof valor === "string" && /^[#a-zA-Z0-9 ,.'"()%-]{1,120}$/.test(valor)) variables[clave] = valor;
  }
  return variables;
}

/** Secciones que se muestran: visibles y de un tipo que el kit conoce. */
export function seccionesVisibles(secciones: readonly Seccion[], conocidos: (tipo: string) => boolean): Seccion[] {
  return secciones.filter((seccion) => seccion.visible && conocidos(seccion.tipo));
}

/** Enlace a WhatsApp desde un número escrito como sea. */
export function enlaceWhatsapp(numero: string | undefined, mensaje?: string): string | null {
  const digitos = (numero ?? "").replace(/\D/g, "");
  if (digitos.length < 8) return null;
  const completo = digitos.length === 9 ? `56${digitos}` : digitos;
  return `https://wa.me/${completo}${mensaje ? `?text=${encodeURIComponent(mensaje)}` : ""}`;
}
