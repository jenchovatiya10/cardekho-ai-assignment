import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ['@tanstack/react-query'],
  },
  compiler: {
    removeConsole: { exclude: ['error'] },
  },
}

export default nextConfig
