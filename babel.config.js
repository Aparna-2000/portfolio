module.exports = (api) => ({
  presets: [
    // Jest needs CommonJS. Webpack keeps ES modules so that tree shaking works.
    ['@babel/preset-env', api.env('test') ? { targets: { node: 'current' } } : { modules: false }],
    ['@babel/preset-react', { runtime: 'automatic' }],
    '@babel/preset-typescript',
  ],
});
