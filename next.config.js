// Soporte opcional para Next.js Multi Zones: si se sirve bajo una ruta de otro
// dominio (p.ej. tudominio.com/brand-builder), define NEXT_PUBLIC_BASE_PATH.
// Vacío por defecto → deploy independiente en su propia URL (sin cambios).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

module.exports = nextConfig;
