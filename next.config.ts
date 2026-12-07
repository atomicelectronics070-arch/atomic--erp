import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.join(__dirname),
  outputFileTracingExcludes: {
    '*': [
      'public/video/**/*',
      'public/docs/**/*',
      'scratch/**/*',
      'android/**/*',
      'ios/**/*',
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: "/",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0",
          },
          {
            key: "Pragma",
            value: "no-cache",
          },
          {
            key: "Expires",
            value: "0",
          },
        ],
      },
      {
        source: "/web",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0",
          },
          {
            key: "Pragma",
            value: "no-cache",
          },
          {
            key: "Expires",
            value: "0",
          },
        ],
      },
      {
        source: "/web/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0",
          },
          {
            key: "Pragma",
            value: "no-cache",
          },
          {
            key: "Expires",
            value: "0",
          },
        ],
      },
      {
        source: "/dashboard/scraper",
        headers: [
          {
            key: "Content-Security-Policy",
            value: "frame-src 'self' http://localhost:5173 http://localhost:5005;",
          },
        ],
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: "/scraper",
        destination: "/scraper/index.html",
      },
      {
        source: "/scraper/:path*",
        destination: "/scraper/:path*",
      },
      {
        source: "/propuestas/desarrollo/bocetos/aquapark",
        destination: "/propuestas/desarrollo/bocetos/aquapark/index.html",
      },
      {
        source: "/propuestas/desarrollo/bocetos/aquapark/propuesta",
        destination: "/propuestas/desarrollo/bocetos/aquapark/propuesta.html",
      },
      {
        source: "/scraper-api/:path*",
        destination: "http://localhost:5005/api/:path*",
      },
      {
        source: "/scraper-download/:path*",
        destination: "http://localhost:5005/:path*",
      },
      {
        source: "/prompts.pdf",
        destination: "/Prompts.pdf",
      },
      {
        source: "/atomic-studio-prompts.pdf",
        destination: "/Atomic-Studio-Prompts.pdf",
      },
    ]
  },
  async redirects() {
    return [
      {
        source: "/PROPUESTAS/DESARROLLO/BOCETOS/AQUAPARK",
        destination: "/propuestas/desarrollo/bocetos/aquapark",
        permanent: false,
      },
      {
        source: "/PROPUESTAS/DESARROLLO/BOCETOS/AQUAPARK/PROPUESTA",
        destination: "/propuestas/desarrollo/bocetos/aquapark/propuesta",
        permanent: false,
      },
      {
        source: "/blogs",
        destination: "/web/blogs",
        permanent: false,
      },
      {
        source: "/blog/prompts",
        destination: "/prompts",
        permanent: false,
      },
      {
        source: "/blogs/prompts",
        destination: "/prompts",
        permanent: false,
      },
      {
        source: "/post-1",
        destination: "/prompts",
        permanent: false,
      },
      {
        source: "/post-2",
        destination: "/web",
        permanent: false,
      },
      {
        source: "/web/blogs/guia-maquinas-de-bloques",
        destination: "/web/blogs",
        permanent: false,
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
    ],
  },
};

export default nextConfig;
