import { lista, type DatosBloque } from "../campos";
import { Banda, EnlaceTexto, Encabezado, Foto, Parrafos, type ContextoBloque } from "./comun";

export function Equipo({ datos, contexto }: { datos: DatosBloque; contexto: ContextoBloque }) {
  const items = lista(datos.items);
  return (
    <Banda>
      <Encabezado titulo={datos.titulo} bajada={datos.bajada} />
      <ul className="grid grid-cols-2 gap-6 @3xl:grid-cols-3 @4xl:grid-cols-4">
        {items.map((item, indice) => (
          <li key={indice}>
            <Foto valor={item.foto} contexto={contexto} className="aspect-[4/5] w-full rounded-[var(--sitio-radio)] object-cover" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw" />
            <p className="mt-4 font-semibold">{String(item.nombre ?? "")}</p>
            {typeof item.cargo === "string" && item.cargo.trim() && <p className="text-sm text-[color:var(--sitio-suave)]">{item.cargo}</p>}
            <Parrafos texto={item.descripcion} className="mt-3 text-sm text-[color:var(--sitio-suave)]" />
            <EnlaceTexto valor={item.enlace} className="mt-1 text-sm" />
          </li>
        ))}
      </ul>
    </Banda>
  );
}
