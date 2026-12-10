import "server-only";

import { cache } from "react";

import { contenido, entradas } from "@/atlas-sitio/cliente";
import { enlace, imagen, lista, parrafos, texto } from "@/atlas-sitio/kit/campos";
import { enlaceWhatsapp, type ContenidoSitio, type EntradaPublica, type Seccion } from "@/atlas-sitio/kit/contenido";
import type { Article } from "@/lib/data";
import { readPublishedDiskState, type PublishedDiskState } from "@/lib/server/publishedDisk";

/*
 * Lo que ve el público del sitio: el contenido de siempre (archivos del repo)
 * con lo que el equipo de CRC edita en Atlas encima.
 *
 * Desde Atlas vienen la portada (textos, orden y qué se muestra), los datos de
 * contacto y redes, y las columnas y reseñas. Lo demás (trabajos académicos,
 * menú, bandas fijas de la portada) sigue en el repo. Si Atlas no está
 * configurado o no responde, se usa el contenido del repo: el sitio nunca
 * queda en blanco.
 *
 * Atlas es la fuente de verdad de todo lo que entrega; el editor viejo de
 * /admin ya no cambia esas partes en el sitio público.
 */

type Rec = Record<string, unknown>;
type Block = Rec & { type?: string; visible?: boolean };
type Page = Rec & { id?: string; slug?: string; blocks?: Block[]; seo?: Rec };

/** Bloque del sitio ↔ sección de Atlas. */
const BLOQUE_DE = (seccion: Seccion): string | null => {
  if (seccion.tipo === "portada") return "legacy.hero";
  if (seccion.tipo === "servicios") return "legacy.servicesPreview";
  if (seccion.tipo === "equipo") return "legacy.founders";
  if (seccion.tipo === "testimonios") return "legacy.testimonials";
  if (seccion.tipo === "especial" && seccion.clave === "ultimas-columnas") return "legacy.latestArticles";
  if (seccion.tipo === "especial" && seccion.clave === "entrevistas") return "legacy.interviews";
  return null;
};

// Las fechas del sitio van como «05 Ago 2026», con el mes abreviado en español.
const MESES = ["Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic"];
const MESES_LARGOS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
// Columnas antiguas de las que solo se sabe el mes: se muestran «Noviembre 2021», como siempre.
const SOLO_MES = new Set(["la-libertad"]);

function fechaDelSitio(fecha: string | undefined, slug: string): string {
  const partes = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha ?? "");
  if (!partes) return "";
  const [, anio, mes, dia] = partes;
  if (SOLO_MES.has(slug)) return `${MESES_LARGOS[Number(mes) - 1]} ${anio}`;
  return `${dia} ${MESES[Number(mes) - 1]} ${anio}`;
}

const MENSAJE_WHATSAPP = "Hola, quisiera más información sobre el CRC.";
const TONOS = ["primary", "success", "secondary"] as const;

export const readPublicSiteState = cache(async (): Promise<PublishedDiskState> => {
  const { state } = await readPublishedDiskState();
  if (!process.env.ATLAS_SITIO_LLAVE) return state;
  try {
    const [inicio, columnas, resenas] = await Promise.all([contenido("/"), entradas("columnas"), entradas("resenas")]);
    return superponer(state, inicio, columnas?.entradas ?? null, resenas?.entradas ?? null);
  } catch (error) {
    console.error("[atlas] no respondió; se usa el contenido del repo:", error instanceof Error ? error.message : error);
    return state;
  }
});

function superponer(
  state: PublishedDiskState,
  inicio: ContenidoSitio | null,
  columnas: EntradaPublica[] | null,
  resenas: EntradaPublica[] | null,
): PublishedDiskState {
  const content = structuredClone((state.content ?? {}) as Rec);
  let pages = structuredClone((state.pages ?? []) as Page[]);

  if (inicio?.pagina) {
    // Atlas entrega solo las secciones visibles, en su orden.
    const visibles = inicio.pagina.secciones;
    for (const seccion of visibles) aplicarSeccion(content, seccion);

    pages = pages.map((page) => {
      if (page.id !== "home" && page.slug !== "") return page;
      const bloques = page.blocks ?? [];
      const orden = visibles.map(BLOQUE_DE).filter((tipo): tipo is string => !!tipo);
      const enAtlas = bloques
        .filter((bloque) => orden.includes(String(bloque.type)))
        .sort((a, b) => orden.indexOf(String(a.type)) - orden.indexOf(String(b.type)))
        .map((bloque) => ({ ...bloque, visible: true }));
      const resto = bloques.filter((bloque) => !orden.includes(String(bloque.type))).map((bloque) => ({ ...bloque, visible: false }));
      const seo = inicio.pagina!.seo;
      return {
        ...page,
        blocks: [...enAtlas, ...resto],
        seo: {
          ...(page.seo ?? {}),
          ...(texto(seo.titulo) ? { title: texto(seo.titulo), ogTitle: texto(seo.titulo) } : {}),
          ...(texto(seo.descripcion) ? { description: texto(seo.descripcion), ogDescription: texto(seo.descripcion) } : {}),
        },
      };
    });

    aplicarAjustes(content, inicio.sitio.ajustes);
  }

  const articles = structuredClone((state.articles ?? {}) as Rec);
  if (columnas) articles.columns = columnas.map(articulo);
  if (resenas) articles.reviews = resenas.map(articulo);

  return { ...state, content, pages, articles };
}

function aplicarSeccion(content: Rec, seccion: Seccion) {
  const d = seccion.datos;
  switch (BLOQUE_DE(seccion)) {
    case "legacy.hero": {
      const ante = texto(d.antetitulo);
      const corte = ante.indexOf(" · ");
      const titulo = texto(d.titulo);
      const destacado = texto(d.titulo_destacado);
      const inicio = destacado ? titulo.indexOf(destacado) : -1;
      const primario = enlace(d.boton);
      const secundario = enlace(d.boton_secundario);
      content.hero = {
        ...(content.hero as Rec),
        badgePrefix: corte === -1 ? ante : ante.slice(0, corte),
        badgeHighlight: corte === -1 ? "" : ante.slice(corte + 3),
        titleBefore: inicio === -1 ? titulo : titulo.slice(0, inicio).trim(),
        titleHighlight: inicio === -1 ? "" : destacado,
        titleAfter: inicio === -1 ? "" : titulo.slice(inicio + destacado.length).trim(),
        subtitle: parrafos(d.bajada).join("\n\n"),
        primaryCtaLabel: primario?.texto ?? "",
        primaryCtaHref: primario?.href ?? "/",
        secondaryCtaLabel: secundario?.texto ?? "",
        secondaryCtaHref: secundario?.href ?? "/",
      };
      return;
    }
    case "legacy.servicesPreview": {
      const previas = ((content.homeServices as Rec)?.cards ?? []) as Rec[];
      content.homeServices = {
        ...(content.homeServices as Rec),
        cards: lista(d.items).map((item, indice) => {
          const destino = enlace(item.enlace);
          return {
            id: previas[indice]?.id ?? `svc-${indice + 1}`,
            tone: previas[indice]?.tone ?? TONOS[indice % TONOS.length],
            title: texto(item.titulo),
            description: parrafos(item.texto).join("\n\n"),
            ctaLabel: destino?.texto ?? "",
            href: destino?.href ?? "",
          };
        }),
      };
      return;
    }
    case "legacy.latestArticles": {
      const destino = enlace(d.enlace);
      content.homeLatest = { ...(content.homeLatest as Rec), title: texto(d.titulo), linkLabel: destino?.texto ?? "", linkHref: destino?.href ?? "" };
      return;
    }
    case "legacy.founders": {
      const previos = ((content.homeFounders as Rec)?.profiles ?? []) as Rec[];
      content.homeFounders = {
        ...(content.homeFounders as Rec),
        title: texto(d.titulo),
        profiles: lista(d.items).map((item, indice) => {
          const foto = imagen(item.foto);
          const destino = enlace(item.enlace);
          const previo = previos.find((perfil) => perfil.name === texto(item.nombre)) ?? previos[indice];
          return {
            id: previo?.id ?? `persona-${indice + 1}`,
            name: texto(item.nombre),
            role: texto(item.cargo),
            description: parrafos(item.descripcion).join("\n\n"),
            imageSrc: foto?.url ?? "",
            href: previo?.href ?? "/conocenos",
            ctaLabel: destino?.texto,
            ctaHref: destino?.href,
          };
        }),
      };
      return;
    }
    case "legacy.interviews": {
      content.homeInterviews = {
        ...(content.homeInterviews as Rec),
        eyebrow: texto(d.antetitulo),
        title: texto(d.titulo),
        subtitle: parrafos(d.bajada).join("\n\n"),
      };
      return;
    }
    case "legacy.testimonials": {
      content.homeTestimonials = { ...(content.homeTestimonials as Rec), title: texto(d.titulo), subtitle: parrafos(d.bajada).join("\n\n") };
      // Si la sección está visible en Atlas, sus testimonios están autorizados para publicarse.
      content.testimonials = lista(d.items).map((item, indice) => ({
        id: `t-${indice + 1}`,
        name: texto(item.nombre),
        category: texto(item.detalle),
        text: parrafos(item.cita).join("\n\n"),
        publishable: true,
      }));
      return;
    }
  }
}

function aplicarAjustes(content: Rec, ajustes: ContenidoSitio["sitio"]["ajustes"]) {
  const footer = { ...((content.footer ?? {}) as Rec) };
  const whatsapp = enlaceWhatsapp(ajustes.whatsapp, MENSAJE_WHATSAPP);
  if (ajustes.instagram) footer.instagramHref = ajustes.instagram;
  if (ajustes.youtube) footer.youtubeHref = ajustes.youtube;
  footer.linkedinHref = ajustes.linkedin || "#";
  if (whatsapp) footer.whatsappHref = whatsapp;
  if (ajustes.correo) footer.contactEmail = ajustes.correo;
  if (ajustes.direccion) footer.contactLocation = ajustes.direccion;
  content.footer = footer;
}

function articulo(entrada: EntradaPublica): Article {
  const foto = imagen(entrada.imagen);
  return {
    id: entrada.slug,
    title: texto(entrada.titulo),
    excerpt: parrafos(entrada.extracto).join(" "),
    author: texto(entrada.autor),
    ...(texto(entrada.autor_cargo) ? { authorRole: texto(entrada.autor_cargo) } : {}),
    date: fechaDelSitio(entrada.fecha, entrada.slug),
    category: texto(entrada.categoria),
    image: foto?.url ?? "",
    ...(foto?.alt ? { imageAlt: foto.alt } : {}),
    ...(texto(entrada.imagen_pie) ? { imageCaption: texto(entrada.imagen_pie) } : {}),
    content: parrafos(entrada.cuerpo),
  };
}
