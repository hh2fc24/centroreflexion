import { lista, type DatosBloque } from "../campos";
import { Banda, Encabezado } from "./comun";

export function Cifras({ datos }: { datos: DatosBloque }) {
  const items = lista(datos.items);
  return (
    <Banda>
      <Encabezado titulo={datos.titulo} centrado />
      <dl className="grid gap-8 text-center @2xl:grid-cols-2 @4xl:grid-cols-4">
        {items.map((item, indice) => (
          <div key={indice} className="flex flex-col-reverse">
            <dt className="mt-2 text-[color:var(--sitio-suave)]">{String(item.etiqueta ?? "")}</dt>
            <dd className="font-[family-name:var(--sitio-fuente-titulos)] text-4xl font-semibold tracking-tight text-[color:var(--sitio-primario)] @2xl:text-5xl">
              {String(item.valor ?? "")}
            </dd>
          </div>
        ))}
      </dl>
    </Banda>
  );
}
