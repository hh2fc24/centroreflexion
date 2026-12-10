import { lista, type DatosBloque } from "../campos";
import { Banda, Encabezado, Parrafos } from "./comun";

export function Testimonios({ datos }: { datos: DatosBloque }) {
  const items = lista(datos.items);
  return (
    <Banda tono="superficie">
      <Encabezado titulo={datos.titulo} bajada={datos.bajada} />
      <ul className="grid gap-5 @3xl:grid-cols-2 @4xl:grid-cols-3">
        {items.map((item, indice) => (
          <li key={indice}>
            <figure className="flex h-full flex-col rounded-[var(--sitio-radio)] border border-[color:var(--sitio-borde)] bg-[var(--sitio-fondo)] p-6">
              <blockquote className="flex-1 text-lg">
                <Parrafos texto={item.cita} />
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-semibold">{String(item.nombre ?? "")}</span>
                {typeof item.detalle === "string" && item.detalle.trim() && (
                  <span className="block text-sm text-[color:var(--sitio-suave)]">{item.detalle}</span>
                )}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Banda>
  );
}
