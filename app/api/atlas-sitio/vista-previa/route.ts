import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import { COOKIE_VISTA_PREVIA } from "@/atlas-sitio/cliente";
import { tokenVistaPreviaVigente } from "@/atlas-sitio/firma";

/* El botón «Ver borrador en tu sitio» de Atlas abre esta ruta con un token firmado que dura una hora. */
export async function GET(request: NextRequest) {
  const token = request.nextUrl.searchParams.get("token") ?? "";
  const ruta = request.nextUrl.searchParams.get("ruta") ?? "/";
  const secreto = process.env.ATLAS_SITIO_SECRETO;
  if (!secreto) {
    return new NextResponse("La vista previa todavía no está activada en este sitio. Lo publicado se ve en unos minutos.", { status: 503 });
  }
  if (!tokenVistaPreviaVigente(token, secreto) || !/^\/[a-z0-9/-]*$/.test(ruta)) {
    return new NextResponse("El enlace de vista previa venció. Vuelve a abrirlo desde Atlas.", { status: 401 });
  }
  (await draftMode()).enable();
  const respuesta = NextResponse.redirect(new URL(ruta, request.url));
  respuesta.cookies.set(COOKIE_VISTA_PREVIA, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 });
  return respuesta;
}
