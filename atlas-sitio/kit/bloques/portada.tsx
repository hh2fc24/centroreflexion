import type { DatosBloque } from "../campos";
import { Boton, Foto, Parrafos, Titulo, TituloConDestacado, type ContextoBloque } from "./comun";

export function Portada({ datos, contexto }: { datos: DatosBloque; contexto: ContextoBloque }) {
  const fondo = datos.estilo === "fondo" && !!datos.imagen;
  const textos = (
    <div className={fondo ? "max-w-2xl" : ""}>
      {typeof datos.antetitulo === "string" && datos.antetitulo.trim() && (
        <p className={`mb-4 text-sm font-semibold uppercase tracking-wider ${fondo ? "text-white/80" : "text-[color:var(--sitio-primario)]"}`}>
          {datos.antetitulo}
        </p>
      )}
      <Titulo nivel={contexto.primera ? 1 : 2}>
        <TituloConDestacado titulo={datos.titulo} destacado={datos.titulo_destacado} />
      </Titulo>
      <Parrafos texto={datos.bajada} className={`mt-5 text-lg @2xl:text-xl ${fondo ? "text-white/85" : "text-[color:var(--sitio-suave)]"}`} />
      <div className="mt-8 flex flex-wrap gap-3">
        <Boton valor={datos.boton} variante={fondo ? "claro" : "primario"} />
        <Boton valor={datos.boton_secundario} variante="secundario" />
      </div>
    </div>
  );

  if (fondo) {
    return (
      <section className="relative isolate overflow-hidden bg-[var(--sitio-texto)] text-white font-[family-name:var(--sitio-fuente-texto)]">
        <Foto valor={datos.imagen} contexto={contexto} className="absolute inset-0 -z-10 size-full object-cover opacity-55" sizes="100vw" />
        <div className="mx-auto flex min-h-[70vh] w-full max-w-6xl items-center px-5 py-24 @2xl:px-8">{textos}</div>
      </section>
    );
  }

  return (
    <section className="bg-[var(--sitio-fondo)] text-[color:var(--sitio-texto)] font-[family-name:var(--sitio-fuente-texto)]">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 @2xl:px-8 @2xl:py-24 @4xl:grid-cols-2">
        {textos}
        <Foto valor={datos.imagen} contexto={contexto} className="aspect-[4/3] w-full rounded-[var(--sitio-radio)] object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
      </div>
    </section>
  );
}
