import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  images: {
    qualities: [75, 100],
  },
   async redirects() {
    return [
      {
        source: "/contactos",
        destination: "/contacto",
        permanent: true,
      },
      {
        source: "/sobre-nos",
        destination: "/perfil",
        permanent: true,
      },
      {
        source: "/contencioso",
        destination: "/areas-de-actuacao#direito-civil-e-contencioso",
        permanent: true,
      },
      {
        source: "/contratos-e-compliance",
        destination: "/areas-de-actuacao#contratos-e-arrendamentos",
        permanent: true,
      },
      {
        source: "/direito-bancario",
        destination: "/areas-de-actuacao#direito-bancario-e-financeiro",
        permanent: true,
      },
      {
        source: "/propriedade-industrial",
        destination: "/areas-de-actuacao#propriedade-intelectual-e-industrial",
        permanent: true,
      },
    ];
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
