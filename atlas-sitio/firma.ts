import "server-only";

import { createHmac, timingSafeEqual } from "node:crypto";

/* Misma firma que Atlas (src/lib/sitios/firma.ts). No cambiar una sin la otra. */

export function firmar(secreto: string, contenido: string): string {
  return createHmac("sha256", secreto).update(contenido).digest("base64url");
}

export function firmaValida(secreto: string, contenido: string, firma: string): boolean {
  const esperada = Buffer.from(firmar(secreto, contenido));
  const recibida = Buffer.from(firma);
  return esperada.length === recibida.length && timingSafeEqual(esperada, recibida);
}

/** El token de vista previa es `<base64url(sitio.expira)>.<firma>`; acá solo se revisa firma y vencimiento (Atlas revisa el sitio). */
export function tokenVistaPreviaVigente(token: string, secreto: string, ahora = Date.now()): boolean {
  const [carga, firma] = token.split(".");
  if (!carga || !firma) return false;
  const texto = Buffer.from(carga, "base64url").toString("utf8");
  if (!firmaValida(secreto, texto, firma)) return false;
  const expira = Number(texto.split(".")[1]);
  return Number.isFinite(expira) && expira * 1000 > ahora;
}
