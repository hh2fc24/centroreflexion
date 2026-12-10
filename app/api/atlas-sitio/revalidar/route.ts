import { revalidateTag } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";

import { ETIQUETA } from "@/atlas-sitio/cliente";
import { firmaValida } from "@/atlas-sitio/firma";

/* Atlas avisa acá cuando el dueño publica. Cuerpo firmado con ATLAS_SITIO_SECRETO; avisos de más de 5 minutos no sirven. */
export async function POST(request: NextRequest) {
  const secreto = process.env.ATLAS_SITIO_SECRETO;
  const cuerpo = await request.text();
  if (!secreto || !firmaValida(secreto, cuerpo, request.headers.get("x-atlas-firma") ?? "")) {
    return NextResponse.json({ error: "Firma inválida." }, { status: 401 });
  }
  let en = 0;
  try {
    en = Date.parse((JSON.parse(cuerpo) as { en?: string }).en ?? "");
  } catch {
    return NextResponse.json({ error: "Aviso inválido." }, { status: 400 });
  }
  if (!Number.isFinite(en) || Math.abs(Date.now() - en) > 5 * 60 * 1000) {
    return NextResponse.json({ error: "Aviso vencido." }, { status: 401 });
  }
  // Next 16: { expire: 0 } vence la caché de inmediato. En Next 15: revalidateTag(ETIQUETA).
  revalidateTag(ETIQUETA, { expire: 0 });
  return NextResponse.json({ ok: true });
}
