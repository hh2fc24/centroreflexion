import "server-only";

import { cookies, draftMode } from "next/headers";

import type { ContenidoSitio, EntradasSitio } from "./kit/contenido";

/*
 * Lee el contenido del sitio desde Atlas (servidor a servidor).
 * - Publicado: queda en caché con la etiqueta ETIQUETA; Atlas avisa al
 *   publicar (/api/atlas-sitio/revalidar) y, por si el aviso no llega, se
 *   refresca solo cada 10 minutos.
 * - Vista previa: si el dueño entró por «Ver borrador», lee el borrador sin caché.
 * Variables: ATLAS_SITIO_LLAVE y ATLAS_SITIO_SECRETO (las entrega
 * scripts/sitios/crear-sitio.mjs de Atlas). ATLAS_URL es opcional.
 */

const ATLAS = process.env.ATLAS_URL ?? "https://atlascrm.geimser.cl";
export const ETIQUETA = "atlas-sitio";
export const COOKIE_VISTA_PREVIA = "atlas_vista_previa";

/** Lo que ve un visitante (o el borrador si el dueño entró por «Ver borrador»). Solo en páginas y metadatos. */
export async function contenido(ruta: string | null): Promise<ContenidoSitio | null> {
  const { isEnabled } = await draftMode();
  const token = isEnabled ? (await cookies()).get(COOKIE_VISTA_PREVIA)?.value : undefined;
  return pedir(ruta, token);
}

/**
 * Solo lo publicado, sin mirar la vista previa. Para lo que corre al compilar
 * o sin visitante: generateStaticParams, sitemap, robots.
 */
export async function contenidoPublicado(ruta: string | null): Promise<ContenidoSitio | null> {
  return pedir(ruta, undefined);
}

async function pedir(ruta: string | null, token: string | undefined): Promise<ContenidoSitio | null> {
  const url = new URL("/api/sitios/contenido", ATLAS);
  if (ruta !== null) url.searchParams.set("ruta", ruta);
  return pedirJson<ContenidoSitio>(url, token, ruta ?? "el sitio");
}

/** Artículos de una colección (columnas, noticias…), del más nuevo al más viejo, con su texto. */
export async function entradas(coleccion: string): Promise<EntradasSitio | null> {
  const { isEnabled } = await draftMode();
  const token = isEnabled ? (await cookies()).get(COOKIE_VISTA_PREVIA)?.value : undefined;
  return pedirEntradas(coleccion, token);
}

/** Solo lo publicado: para generateStaticParams, sitemap y feeds. */
export async function entradasPublicadas(coleccion: string): Promise<EntradasSitio | null> {
  return pedirEntradas(coleccion, undefined);
}

async function pedirEntradas(coleccion: string, token: string | undefined): Promise<EntradasSitio | null> {
  const url = new URL("/api/sitios/entradas", ATLAS);
  url.searchParams.set("coleccion", coleccion);
  return pedirJson<EntradasSitio>(url, token, coleccion);
}

async function pedirJson<T>(url: URL, token: string | undefined, que: string): Promise<T | null> {
  const llave = process.env.ATLAS_SITIO_LLAVE;
  if (!llave) throw new Error("Falta ATLAS_SITIO_LLAVE en las variables del sitio.");
  const respuesta = await fetch(url, {
    headers: { "x-atlas-sitio": llave, ...(token ? { "x-atlas-vista-previa": token } : {}) },
    ...(token ? { cache: "no-store" as const } : { next: { tags: [ETIQUETA], revalidate: 600 } }),
  });
  if (respuesta.status === 404) return null;
  if (!respuesta.ok) throw new Error(`Atlas respondió ${respuesta.status} al pedir ${que}.`);
  return (await respuesta.json()) as T;
}

/** Ruta pedida por Next ([[...ruta]]) → ruta de Atlas ("/", "/servicios"). */
export function rutaDe(segmentos: string[] | undefined): string {
  return `/${(segmentos ?? []).join("/")}`;
}
