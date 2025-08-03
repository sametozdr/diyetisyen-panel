/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    typedRoutes: true,
  },
  
  // Güvenlik headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // KVKK ve güvenlik için Content Security Policy
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' fonts.googleapis.com",
              "font-src 'self' fonts.gstatic.com",
              "img-src 'self' data: blob:",
              "connect-src 'self'",
              "frame-ancestors 'none'"
            ].join('; ')
          },
          // XSS koruması
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          // Content type sniffing engelleme
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          // Clickjacking koruması
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          // Referrer policy
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          // HTTPS zorunluluğu
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload'
          },
          // Permission policy
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ]
      }
    ]
  },

  // Güvenli redirectler
  async redirects() {
    return [
      {
        source: '/admin',
        destination: '/admin/dashboard',
        permanent: true,
      },
    ];
  },

  // PoweredBy header'ını gizle
  poweredByHeader: false,

  // Compress responses
  compress: true,

  // Image optimization
  images: {
    domains: ['localhost'],
    formats: ['image/webp', 'image/avif'],
  },

  // CORS yapılandırması
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      }
    ]
  },
};

module.exports = nextConfig; 