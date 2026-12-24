const api = process.env.RENDER_API_URL?.trim().replace(/\/$/, '');
if (!api || !/^https:\/\/[a-z0-9-]+\.onrender\.com$/.test(api)) {
  throw new Error('Set RENDER_API_URL to the HTTPS Render service origin without /api.');
}

export const config = {
  framework: 'vite',
  rewrites: [
    { source: '/api/:path*', destination: api + '/api/:path*' },
    { source: '/uploads/:path*', destination: api + '/uploads/:path*' },
    { source: '/(.*)', destination: '/index.html' }
  ]
};
