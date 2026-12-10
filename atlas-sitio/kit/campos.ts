/*
 * Kit de sitios editables de Altius: tipos de campo.
 *
 * Esta carpeta (src/sitios-kit) es portable: se copia tal cual a cada sitio
 * con `node scripts/sitios/exportar-kit.mjs <ruta-del-sitio>`. Nada acá puede
 * importar de Atlas (`@/…`), de Next ni de librerías: solo TypeScript y React.
 *
 * Un bloque declara sus campos con estos tipos. Con la misma declaración el
 * portal arma el formulario, el servidor valida lo que llega y el sitio sabe
 * qué forma tienen los datos.
 */

export type Imagen = { url: string; alt: string };
export type Enlace = { texto: string; href: string };

type Base = {
  /** Nombre del dato en el JSON (snake_case, nunca cambia una vez publicado). */
  clave: string;
  /** Cómo lo ve el dueño en el formulario. */
  etiqueta: string;
  /** Una línea de ayuda bajo el campo, solo si aporta. */
  ayuda?: string;
  requerido?: boolean;
};

export type CampoTexto = Base & {
  tipo: "texto";
  max: number;
  placeholder?: string;
  /** Se normaliza y valida como dirección web (https), teléfono, correo o fecha (AAAA-MM-DD). */
  formato?: "url" | "telefono" | "correo" | "fecha";
  /** Valores que se ofrecen al escribir (p. ej. las categorías del sitio); se puede escribir otro. */
  sugerencias?: readonly string[];
};
/** Texto en párrafos: una línea en blanco separa párrafos. Nunca HTML. */
export type CampoParrafos = Base & { tipo: "parrafos"; max: number; placeholder?: string };
export type CampoImagen = Base & { tipo: "imagen"; /** p. ej. "16:9", "1:1", "4:5" */ proporcion?: string };
export type CampoEnlace = Base & { tipo: "enlace" };
export type CampoOpcion = Base & {
  tipo: "opcion";
  opciones: readonly { valor: string; etiqueta: string }[];
  defecto: string;
};
export type CampoLista = Base & {
  tipo: "lista";
  /** Cómo se llama un elemento: «servicio», «pregunta», «foto». */
  singular: string;
  campos: readonly CampoSimple[];
  min: number;
  max: number;
};

export type CampoSimple = CampoTexto | CampoParrafos | CampoImagen | CampoEnlace | CampoOpcion;
export type Campo = CampoSimple | CampoLista;

export type ValorCampo = string | Imagen | Enlace | null | Record<string, unknown>[];
export type DatosBloque = Record<string, unknown>;

/** Valor vacío de un campo (para secciones nuevas y elementos nuevos de una lista). */
export function valorVacio(campo: Campo): unknown {
  switch (campo.tipo) {
    case "texto":
    case "parrafos":
      return "";
    case "imagen":
      return null;
    case "enlace":
      return null;
    case "opcion":
      return campo.defecto;
    case "lista":
      return [];
  }
}

export function datosVacios(campos: readonly Campo[]): DatosBloque {
  return Object.fromEntries(campos.map((campo) => [campo.clave, valorVacio(campo)]));
}

/** Párrafos de un texto: separa por líneas en blanco y descarta los vacíos. */
export function parrafos(texto: unknown): string[] {
  if (typeof texto !== "string") return [];
  return texto
    .split(/\n\s*\n/)
    .map((parrafo) => parrafo.trim())
    .filter(Boolean);
}

export function texto(valor: unknown): string {
  return typeof valor === "string" ? valor.trim() : "";
}

export function imagen(valor: unknown): Imagen | null {
  if (!valor || typeof valor !== "object") return null;
  const { url, alt } = valor as Partial<Imagen>;
  return typeof url === "string" && url ? { url, alt: typeof alt === "string" ? alt : "" } : null;
}

export function enlace(valor: unknown): Enlace | null {
  if (!valor || typeof valor !== "object") return null;
  const { texto: etiqueta, href } = valor as Partial<Enlace>;
  return typeof etiqueta === "string" && etiqueta.trim() && typeof href === "string" && href ? { texto: etiqueta.trim(), href } : null;
}

export function lista(valor: unknown): Record<string, unknown>[] {
  return Array.isArray(valor) ? valor.filter((item): item is Record<string, unknown> => !!item && typeof item === "object") : [];
}

/** Etiquetas de los campos obligatorios que están vacíos (incluye los de cada elemento de una lista). */
export function camposFaltantes(campos: readonly Campo[], datos: DatosBloque): string[] {
  const faltan: string[] = [];
  for (const campo of campos) {
    const valor = datos[campo.clave];
    if (campo.tipo === "lista") {
      const items = lista(valor);
      if (items.length < campo.min) faltan.push(campo.etiqueta);
      items.forEach((item, indice) => {
        for (const sub of camposFaltantes(campo.campos, item)) faltan.push(`${sub} (${campo.singular} ${indice + 1})`);
      });
      continue;
    }
    if (!campo.requerido) continue;
    const vacio =
      campo.tipo === "imagen" ? !imagen(valor) : campo.tipo === "enlace" ? !enlace(valor) : campo.tipo === "opcion" ? !valor : !texto(valor);
    if (vacio) faltan.push(campo.etiqueta);
  }
  return faltan;
}

/** Enlaces permitidos: rutas del sitio, anclas, https, teléfono, correo y WhatsApp. */
export function hrefPermitido(href: string): boolean {
  const valor = href.trim();
  if (!valor || valor.length > 500) return false;
  if (valor.startsWith("/") && !valor.startsWith("//")) return true;
  if (valor.startsWith("#")) return /^#[A-Za-z0-9_-]+$/.test(valor);
  if (/^tel:\+?[0-9 ()-]{6,20}$/.test(valor)) return true;
  if (/^mailto:[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return true;
  try {
    const url = new URL(valor);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Lo que tolera un enlace escrito a mano: «misitio.cl» → https, un número
 * chileno → tel:, un correo → mailto:. Lo demás se deja como vino y lo
 * rechaza la validación.
 */
export function normalizarHref(href: string): string {
  const valor = href.trim();
  if (!valor) return "";
  if (/^[^\s@/]+@[^\s@]+\.[^\s@]+$/.test(valor)) return `mailto:${valor.toLowerCase()}`;
  const digitos = valor.replace(/[^0-9+]/g, "");
  if (/^\+?[0-9 ()-]{8,}$/.test(valor) && digitos.replace("+", "").length >= 8 && !valor.includes(".")) {
    return `tel:${digitos.startsWith("+") ? digitos : digitos.length === 9 ? `+56${digitos}` : digitos}`;
  }
  if (/^(www\.)?[a-z0-9-]+(\.[a-z0-9-]+)+(\/.*)?$/i.test(valor)) return `https://${valor}`;
  if (valor.startsWith("http://")) return `https://${valor.slice(7)}`;
  return valor;
}
