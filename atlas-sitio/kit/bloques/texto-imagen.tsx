import type { DatosBloque } from "../campos";
import { Banda, Boton, Foto, Parrafos, Titulo, type ContextoBloque } from "./comun";

export function TextoImagen({ datos, contexto }: { datos: DatosBloque; contexto: ContextoBloque }) {
  const izquierda = datos.lado === "izquierda";
  return (
    <Banda>
      <div className="grid items-center gap-10 @4xl:grid-cols-2 @4xl:gap-16">
        <div className={izquierda ? "@4xl:order-2" : ""}>
          <Titulo>{String(datos.titulo ?? "")}</Titulo>
          <Parrafos texto={datos.texto} className="mt-5 text-lg text-[color:var(--sitio-suave)]" />
          <div className="mt-8">
            <Boton valor={datos.boton} />
          </div>
        </div>
        <Foto valor={datos.imagen} contexto={contexto} className="aspect-[4/3] w-full rounded-[var(--sitio-radio)] object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    </Banda>
  );
}
