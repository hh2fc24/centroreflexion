"use client";

import { createContext, useContext } from "react";

import type { PublishedDiskState } from "@/lib/server/publishedDisk";

/**
 * Contenido público que el servidor ya armó (repo + Atlas) para esta visita.
 * Los hooks lo prefieren sobre los stores cuando no se está editando en
 * /admin: así lo primero que se ve (y lo que lee Google) ya es lo publicado,
 * y cada visita lee lo suyo (un borrador en vista previa no se mezcla con otra).
 */
const PublicSiteContext = createContext<PublishedDiskState | null>(null);

export const PublicSiteProvider = PublicSiteContext.Provider;

export function usePublicSite(): PublishedDiskState | null {
  return useContext(PublicSiteContext);
}
