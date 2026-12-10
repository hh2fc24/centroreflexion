import { lista, type DatosBloque } from "../campos";
import { Banda, EnlaceTexto, Encabezado, Foto, Parrafos, Titulo, type ContextoBloque } from "./comun";

export function Servicios({ datos, contexto }: { datos: DatosBloque; contexto: ContextoBloque }) {
  const items = lista(datos.items);
  return (
    <Banda tono="superficie">
      <Encabezado titulo={datos.titulo} bajada={datos.bajada} />
      <ul className="grid gap-5 @2xl:grid-cols-2 @4xl:grid-cols-3">
        {items.map((item, indice) => (
          <li key={indice} className="flex flex-col overflow-hidden rounded-[var(--sitio-radio)] border border-[color:var(--sitio-borde)] bg-[var(--sitio-fondo)]">
            <Foto valor={item.imagen} contexto={contexto} className="aspect-[4/3] w-full object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
            <div className="flex flex-1 flex-col p-6">
              <Titulo nivel={3}>{String(item.titulo ?? "")}</Titulo>
              <Parrafos texto={item.texto} className="mt-3 text-[color:var(--sitio-suave)]" />
              {typeof item.precio === "string" && item.precio.trim() && (
                <p className="mt-auto pt-5 text-lg font-semibold text-[color:var(--sitio-primario)]">{item.precio}</p>
              )}
              <EnlaceTexto valor={item.enlace} className="mt-auto pt-4" />
            </div>
          </li>
        ))}
      </ul>
    </Banda>
  );
}
