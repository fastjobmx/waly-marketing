/** @type {import('next').NextConfig} */
const nextConfig = {
  // Exportación 100 % estática (carpeta /out) para Cloudflare Pages.
  // Los encabezados de caché y seguridad viven en public/_headers.
  output: "export",
  trailingSlash: false,
  reactStrictMode: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  transpilePackages: ["three"],
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
