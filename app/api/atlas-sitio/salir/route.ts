import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import { COOKIE_VISTA_PREVIA } from "@/atlas-sitio/cliente";

/* Sale de la vista previa y vuelve a lo publicado. */
export async function GET(request: NextRequest) {
  (await draftMode()).disable();
  const respuesta = NextResponse.redirect(new URL("/", request.url));
  respuesta.cookies.delete(COOKIE_VISTA_PREVIA);
  return respuesta;
}
