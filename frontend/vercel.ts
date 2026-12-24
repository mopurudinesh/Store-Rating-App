export const config = {
  framework: 'vite',
  rewrites: [
    { source: '/api/:path*', destination: 'https://store-rating-api-zn9w.onrender.com/api/:path*' },
    { source: '/uploads/:path*', destination: 'https://store-rating-api-zn9w.onrender.com/uploads/:path*' },
    { source: '/(.*)', destination: '/index.html' }
  ]
};
