const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  app.use(
    '/api/football',
    createProxyMiddleware({
      target: 'https://samettopaloglu.com',
      changeOrigin: true,
      pathRewrite: { '^/api/football': '/futbol.php' },
      secure: true,
    })
  );
};
