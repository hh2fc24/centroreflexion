import type { DatosBloque } from "../campos";
import { Banda, Boton, Parrafos, Titulo } from "./comun";

export function Llamado({ datos }: { datos: DatosBloque }) {
  return (
    <Banda tono="primario">
      <div className="mx-auto max-w-3xl text-center">
        <Titulo>{String(datos.titulo ?? "")}</Titulo>
        <Parrafos texto={datos.texto} className="mt-4 text-lg opacity-90" />
        <div className="mt-8">
          <Boton valor={datos.boton} variante="claro" />
        </div>
      </div>
    </Banda>
  );
}
