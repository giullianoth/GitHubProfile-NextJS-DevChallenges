import { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
  
  // Opcional: Ativa o suporte ao React Compiler se não foi feito no setup
  experimental: {
    // @ts-expect-error - Propriedade válida no Next.js 15/React 19, mas pendente no Type Definition
    reactCompiler: true,
  },
};

module.exports = nextConfig;