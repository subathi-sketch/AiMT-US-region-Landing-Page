const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value: [
      "connect-src 'self'",
      "frame-src 'none'",
      "form-action 'none'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:",
      "worker-src 'self' blob:",
      "object-src 'none'",
    ].join('; '),
  },
  { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
];

export default {
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    return [
      { source: '/', destination: '/en', statusCode: 302 },
      { source: '/:locale(en|fr)/account', destination: '/:locale/login', statusCode: 302 },
    ];
  },
};
