import { parrafos, type DatosBloque } from "../campos";
import { enlaceWhatsapp, type Ajustes } from "../contenido";
import { Banda, Encabezado } from "./comun";

export function Contacto({ datos, ajustes }: { datos: DatosBloque; ajustes: Ajustes }) {
  const whatsapp = enlaceWhatsapp(ajustes.whatsapp);
  const telefono = ajustes.telefono?.replace(/[^0-9+]/g, "");
  const horario = parrafos(datos.horario).flatMap((bloque) => bloque.split("\n"));
  const mapa = datos.mapa !== "no" && ajustes.direccion;

  return (
    <Banda tono="superficie">
      <div className="grid gap-10 @4xl:grid-cols-2">
        <div>
          <Encabezado titulo={datos.titulo} bajada={datos.texto} />
          <dl className="space-y-5 text-lg">
            {ajustes.direccion && (
              <div>
                <dt className="text-sm font-semibold text-[color:var(--sitio-suave)]">Dirección</dt>
                <dd>{ajustes.direccion}</dd>
              </div>
            )}
            {horario.length > 0 && (
              <div>
                <dt className="text-sm font-semibold text-[color:var(--sitio-suave)]">Horario</dt>
                <dd>
                  {horario.map((linea, indice) => (
                    <span key={indice} className="block">
                      {linea}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {(telefono || ajustes.correo) && (
              <div>
                <dt className="text-sm font-semibold text-[color:var(--sitio-suave)]">Escríbenos o llámanos</dt>
                <dd className="flex flex-col">
                  {telefono && (
                    <a className="underline-offset-4 hover:underline" href={`tel:${telefono}`}>
                      {ajustes.telefono}
                    </a>
                  )}
                  {ajustes.correo && (
                    <a className="underline-offset-4 hover:underline" href={`mailto:${ajustes.correo}`}>
                      {ajustes.correo}
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-11 items-center justify-center rounded-[var(--sitio-radio)] bg-[var(--sitio-primario)] px-6 py-3 font-semibold text-[color:var(--sitio-primario-texto)] transition hover:opacity-90"
            >
              Escríbenos por WhatsApp
            </a>
          )}
        </div>
        {mapa && (
          <iframe
            title={`Mapa: ${ajustes.direccion}`}
            src={`https://www.google.com/maps?q=${encodeURIComponent(ajustes.direccion ?? "")}&output=embed`}
            className="min-h-80 w-full rounded-[var(--sitio-radio)] border border-[color:var(--sitio-borde)]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        )}
      </div>
    </Banda>
  );
}
