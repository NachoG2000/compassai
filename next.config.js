/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Warning: Permite el build aunque haya errores de linting
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Warning: Permite el build aunque haya errores de tipos
    ignoreBuildErrors: true,
  },
};

module.exports = nextConfig; 