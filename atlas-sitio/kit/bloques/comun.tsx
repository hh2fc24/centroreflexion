/*
 * Piezas comunes de los bloques. Todo el color, la tipografía y el radio salen
 * de las variables --sitio-* (ver contenido.ts → TEMA_POR_DEFECTO): el sitio
 * las define con su diseño y los bloques se ven como el sitio.
 *
 * Imagen usa <img> para que el kit sea portable; un sitio Next puede pasar su
 * propio componente de imagen a <Secciones imagen={…}>.
 */

import type { ComponentType, ReactNode } from "react";

import { enlace as leerEnlace, imagen as leerImagen, parrafos } from "../campos";

export type PropsImagen = { url: string; alt: string; className?: string; sizes?: string; prioridad?: boolean };
export type ComponenteImagen = ComponentType<PropsImagen>;

export function ImagenSimple({ url, alt, className, prioridad }: PropsImagen) {
  // eslint-disable-next-line @next/next/no-img-element -- kit portable; el sitio puede pasar next/image
  return <img src={url} alt={alt} className={className} loading={prioridad ? "eager" : "lazy"} decoding="async" />;
}

export type ContextoBloque = { Imagen: ComponenteImagen; primera: boolean };

export function Banda({ children, tono = "fondo", id }: { children: ReactNode; tono?: "fondo" | "superficie" | "primario"; id?: string }) {
  const fondo =
    tono === "primario"
      ? "bg-[var(--sitio-primario)] text-[color:var(--sitio-primario-texto)]"
      : tono === "superficie"
        ? "bg-[var(--sitio-superficie)] text-[color:var(--sitio-texto)]"
        : "bg-[var(--sitio-fondo)] text-[color:var(--sitio-texto)]";
  return (
    <section id={id} className={`${fondo} font-[family-name:var(--sitio-fuente-texto)]`}>
      <div className="mx-auto w-full max-w-6xl px-5 py-16 @2xl:px-8 @2xl:py-20">{children}</div>
    </section>
  );
}

export function Titulo({ children, nivel = 2, className = "" }: { children: ReactNode; nivel?: 1 | 2 | 3; className?: string }) {
  const tamano =
    nivel === 1 ? "text-4xl @2xl:text-5xl @4xl:text-6xl" : nivel === 2 ? "text-3xl @2xl:text-4xl" : "text-lg @2xl:text-xl";
  const Etiqueta = nivel === 1 ? "h1" : nivel === 2 ? "h2" : "h3";
  return (
    <Etiqueta className={`font-[family-name:var(--sitio-fuente-titulos)] font-semibold leading-tight tracking-tight text-balance ${tamano} ${className}`}>
      {children}
    </Etiqueta>
  );
}

export function Parrafos({ texto, className = "" }: { texto: unknown; className?: string }) {
  const lista = parrafos(texto);
  if (!lista.length) return null;
  return (
    <div className={`space-y-4 leading-relaxed ${className}`}>
      {lista.map((parrafo, indice) => (
        <p key={indice} className="whitespace-pre-line text-pretty">
          {parrafo}
        </p>
      ))}
    </div>
  );
}

export function Boton({ valor, variante = "primario" }: { valor: unknown; variante?: "primario" | "secundario" | "claro" }) {
  const datos = leerEnlace(valor);
  if (!datos) return null;
  const externo = /^https?:/.test(datos.href);
  const estilo =
    variante === "primario"
      ? "bg-[var(--sitio-primario)] text-[color:var(--sitio-primario-texto)] hover:opacity-90"
      : variante === "claro"
        ? "bg-[var(--sitio-primario-texto)] text-[color:var(--sitio-primario)] hover:opacity-90"
        : "border border-current hover:bg-black/5";
  return (
    <a
      href={datos.href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center justify-center rounded-[var(--sitio-radio)] px-6 py-3 text-base font-semibold transition ${estilo}`}
    >
      {datos.texto}
    </a>
  );
}

export function Foto({
  valor,
  contexto,
  className,
  sizes,
}: {
  valor: unknown;
  contexto: ContextoBloque;
  className: string;
  sizes?: string;
}) {
  const datos = leerImagen(valor);
  if (!datos) return null;
  const { Imagen } = contexto;
  return <Imagen url={datos.url} alt={datos.alt} className={className} sizes={sizes} prioridad={contexto.primera} />;
}

export function Encabezado({ titulo, bajada, centrado = false }: { titulo: unknown; bajada?: unknown; centrado?: boolean }) {
  const tieneTitulo = typeof titulo === "string" && titulo.trim();
  if (!tieneTitulo && !parrafos(bajada).length) return null;
  return (
    <div className={`mb-10 max-w-2xl ${centrado ? "mx-auto text-center" : ""}`}>
      {tieneTitulo && <Titulo>{titulo as string}</Titulo>}
      <Parrafos texto={bajada} className="mt-4 text-lg text-[color:var(--sitio-suave)]" />
    </div>
  );
}

/**
 * El título con una parte en el color primario. La parte se busca tal cual
 * dentro del título; si no está, el título va completo sin destacar.
 */
export function TituloConDestacado({ titulo, destacado }: { titulo: unknown; destacado: unknown }) {
  const completo = typeof titulo === "string" ? titulo : "";
  const parte = typeof destacado === "string" ? destacado.trim() : "";
  const inicio = parte ? completo.indexOf(parte) : -1;
  if (inicio === -1) return <>{completo}</>;
  return (
    <>
      {completo.slice(0, inicio)}
      <span className="text-[color:var(--sitio-primario)]">{parte}</span>
      {completo.slice(inicio + parte.length)}
    </>
  );
}

/** Enlace de texto («Ver más →») para tarjetas y listados. */
export function EnlaceTexto({ valor, className = "" }: { valor: unknown; className?: string }) {
  const datos = leerEnlace(valor);
  if (!datos) return null;
  const externo = /^https?:/.test(datos.href);
  return (
    <a
      href={datos.href}
      {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center gap-1 font-semibold text-[color:var(--sitio-primario)] underline-offset-4 hover:underline ${className}`}
    >
      {datos.texto} <span aria-hidden="true">→</span>
    </a>
  );
}
