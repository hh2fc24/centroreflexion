import { lista, type DatosBloque } from "../campos";
import { Banda, Encabezado, Foto, type ContextoBloque } from "./comun";

export function Galeria({ datos, contexto }: { datos: DatosBloque; contexto: ContextoBloque }) {
  const items = lista(datos.items);
  return (
    <Banda>
      <Encabezado titulo={datos.titulo} />
      <ul className="grid grid-cols-2 gap-3 @2xl:gap-4 @3xl:grid-cols-3">
        {items.map((item, indice) => (
          <li key={indice}>
            <Foto valor={item.imagen} contexto={contexto} className="aspect-square w-full rounded-[var(--sitio-radio)] object-cover" sizes="(min-width: 768px) 33vw, 50vw" />
          </li>
        ))}
      </ul>
    </Banda>
  );
}
