import { lista, type DatosBloque } from "../campos";
import { Banda, Encabezado, Parrafos } from "./comun";

export function Preguntas({ datos }: { datos: DatosBloque }) {
  const items = lista(datos.items);
  return (
    <Banda>
      <div className="mx-auto max-w-3xl">
        <Encabezado titulo={datos.titulo} />
        <div className="divide-y divide-[color:var(--sitio-borde)] border-y border-[color:var(--sitio-borde)]">
          {items.map((item, indice) => (
            <details key={indice} className="group py-2">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-lg font-semibold">
                {String(item.pregunta ?? "")}
                <span aria-hidden="true" className="text-2xl leading-none text-[color:var(--sitio-primario)] transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <Parrafos texto={item.respuesta} className="pb-4 text-[color:var(--sitio-suave)]" />
            </details>
          ))}
        </div>
      </div>
    </Banda>
  );
}
