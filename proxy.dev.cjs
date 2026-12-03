// Forward local development requests to the existing authenticated DEV API.
// No fixtures, credential substitution, or production target.
module.exports = {
  '/dev-api/**': {
    target: 'https://api.gogiveanywhere.com',
    secure: true,
    changeOrigin: true,
    pathRewrite: { '^/dev-api': '/dev' },
  },
};
