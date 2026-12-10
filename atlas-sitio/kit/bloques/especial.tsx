import type { DatosBloque } from "../campos";
import { Banda, EnlaceTexto, Encabezado } from "./comun";

/**
 * Sección hecha a medida por Altius. El kit solo sabe dibujar sus textos; el
 * sitio pasa su propio componente (`componentes={{ especial: … }}`) y elige
 * qué mostrar según `clave` (entrevistas, últimas columnas, videos…).
 */
export function Especial({ datos }: { datos: DatosBloque }) {
  return (
    <Banda>
      {typeof datos.antetitulo === "string" && datos.antetitulo.trim() && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-[color:var(--sitio-primario)]">{datos.antetitulo}</p>
      )}
      <Encabezado titulo={datos.titulo} bajada={datos.bajada} />
      <EnlaceTexto valor={datos.enlace} />
    </Banda>
  );
}
