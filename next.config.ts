import type { NextConfig } from "next";

// ─────────────────────────────────────────────
// Links cortos con UTM (bio de Instagram, perfiles de LinkedIn)
// ─────────────────────────────────────────────
// Cada link corto redirige con 307 (temporal) a su destino con los UTM ya
// puestos. Temporal a propósito: el navegador no lo cachea para siempre, así
// que se puede cambiar el destino (p. ej. a la cohorte 2) sin cambiar el link
// publicado. Para agregar uno, suma una fila acá; `content` identifica la
// cuenta o persona que lo publica.
type ShortLink = {
  path: string;
  destination: string;
  source: string;
  medium: string;
  campaign: string;
  content: string;
};

const SEMINARIO_C1 = "/seminarios/desproteccion-infancia";

const SHORT_LINKS: ShortLink[] = [
  { path: "/ig/crc", destination: SEMINARIO_C1, source: "instagram", medium: "bio", campaign: "seminario-c1", content: "crc" },
  { path: "/ig/jc", destination: SEMINARIO_C1, source: "instagram", medium: "bio", campaign: "seminario-c1", content: "jc" },
  { path: "/in/hugo", destination: "/instituciones", source: "linkedin", medium: "perfil", campaign: "instituciones", content: "hugo" },
  { path: "/in/jc", destination: SEMINARIO_C1, source: "linkedin", medium: "perfil", campaign: "seminario-c1", content: "jc" },
  // Dirección que aparece en la placa final de los reels de la entrevista en Radio PAUTA.
  { path: "/entrevista", destination: "/prensa/juan-carlos-rauld-radio-pauta-desde-el-jardin-28-octubre-2026", source: "instagram", medium: "reel", campaign: "rauld-pauta", content: "placa-final" },
];

function shortLinkDestination(link: ShortLink) {
  const params = new URLSearchParams({
    utm_source: link.source,
    utm_medium: link.medium,
    utm_campaign: link.campaign,
    utm_content: link.content,
  });
  return `${link.destination}?${params.toString()}`;
}

const nextConfig: NextConfig = {
  // Llave del sitio en Atlas: solo permite leer lo ya publicado (público de todos
  // modos), por eso puede ir en el código. Si se carga ATLAS_SITIO_LLAVE en Vercel,
  // manda esa. El secreto (ATLAS_SITIO_SECRETO) NUNCA va aquí: sin él, los cambios
  // llegan en hasta 10 minutos y la vista previa del borrador no se abre.
  env: {
    ATLAS_SITIO_LLAVE: process.env.ATLAS_SITIO_LLAVE || "4e14fb009f3443db1e97d1d0f48483008aecd5d0c231d9cb",
  },
  reactCompiler: true,
  // Transiciones entre páginas con la View Transitions API (la portada de una
  // columna pasa del listado al artículo). Sin soporte del navegador, la
  // navegación funciona igual, sin animar.
  experimental: {
    viewTransition: true,
  },
  allowedDevOrigins: ["192.168.4.164"],
  turbopack: {
    root: process.cwd(),
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      // Supabase Storage – imágenes de cursos y avatares de la Academia CRC
      // El hostname real es: <project-id>.supabase.co
      // Se usa un wildcard para cubrir cualquier proyecto durante el desarrollo.
      {
        protocol: "https",
        hostname: "*.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  // Se evalúan antes que middleware.ts, así que los redireccionamientos del CMS
  // no los pisan.
  async redirects() {
    return SHORT_LINKS.map((link) => ({
      source: link.path,
      destination: shortLinkDestination(link),
      permanent: false,
    }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
