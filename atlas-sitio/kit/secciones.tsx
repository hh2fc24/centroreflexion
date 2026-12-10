/*
 * Dibuja las secciones de una página con los bloques del kit.
 *
 * El sitio puede reemplazar el dibujo de cualquier tipo con su propio
 * componente (`componentes={{ portada: MiPortada }}`) siempre que lea los
 * mismos datos; y pasar su componente de imagen (next/image). Un tipo que el
 * kit no conoce no se dibuja: un sitio viejo no se rompe si el catálogo crece.
 */

import type { ComponentType, ReactNode } from "react";

import type { DatosBloque } from "./campos";
import type { Ajustes, Seccion } from "./contenido";
import { Cifras } from "./bloques/cifras";
import { ImagenSimple, type ComponenteImagen, type ContextoBloque } from "./bloques/comun";
import { Contacto } from "./bloques/contacto";
import { Equipo } from "./bloques/equipo";
import { Especial } from "./bloques/especial";
import { Galeria } from "./bloques/galeria";
import { Llamado } from "./bloques/llamado";
import { Portada } from "./bloques/portada";
import { Preguntas } from "./bloques/preguntas";
import { Servicios } from "./bloques/servicios";
import { Testimonios } from "./bloques/testimonios";
import { TextoImagen } from "./bloques/texto-imagen";

export type PropsBloque = {
  datos: DatosBloque;
  ajustes: Ajustes;
  contexto: ContextoBloque;
  /** Id de la sección y, en las especiales, su clave. */
  seccion: { id: string; clave?: string };
};
export type ComponenteBloque = ComponentType<PropsBloque>;

export const COMPONENTES: Record<string, ComponenteBloque> = {
  portada: Portada,
  texto_imagen: TextoImagen,
  servicios: Servicios,
  cifras: Cifras,
  testimonios: Testimonios,
  equipo: Equipo,
  galeria: Galeria,
  preguntas: Preguntas,
  llamado: Llamado,
  contacto: Contacto,
  especial: Especial,
};

export function Secciones({
  secciones,
  ajustes,
  componentes,
  imagen = ImagenSimple,
  envolver,
}: {
  secciones: readonly Seccion[];
  ajustes: Ajustes;
  componentes?: Partial<Record<string, ComponenteBloque>>;
  imagen?: ComponenteImagen;
  /** Para la vista previa del portal: marca o resalta cada sección. */
  envolver?: (seccion: Seccion, contenido: ReactNode) => ReactNode;
}) {
  const mapa = { ...COMPONENTES, ...componentes };
  const dibujables = secciones.filter((seccion) => seccion.visible && mapa[seccion.tipo]);
  // @container: los bloques se acomodan al ancho de su contenedor (en el sitio,
  // la pantalla; en el portal, el marco de la vista previa).
  return (
    <div className="@container">
      {dibujables.map((seccion, indice) => {
        const Componente = mapa[seccion.tipo] as ComponenteBloque;
        // La primera sección lleva el h1 y carga su imagen sin esperar.
        const contenido = <Componente datos={seccion.datos} ajustes={ajustes} contexto={{ Imagen: imagen, primera: indice === 0 }} seccion={{ id: seccion.id, clave: seccion.clave }} />;
        return <div key={seccion.id} id={`seccion-${seccion.id}`}>{envolver ? envolver(seccion, contenido) : contenido}</div>;
      })}
    </div>
  );
}
