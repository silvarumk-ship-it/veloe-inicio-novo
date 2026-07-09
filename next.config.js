/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  poweredByHeader: false,
  compress: true,

  // Configuração de imagens — libera e otimiza o carregamento
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
    unoptimized: true, // Desativa otimização para servir arquivos da pasta public diretamente
  },

  // Garante que todos os arquivos estáticos sejam acessíveis
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Adiciona cabeçalho para forçar reconhecimento dos tipos de arquivo
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },

  trailingSlash: false,
  assetPrefix: '',
  basePath: '',
};

module.exports = nextConfig;