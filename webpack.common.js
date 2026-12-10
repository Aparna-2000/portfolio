const path = require('path');
const webpack = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');
const deps = require('./package.json').dependencies;

const asSingleton = (name, version = deps[name]) => ({ singleton: true, requiredVersion: version });

// One copy of each library that relies on React context, across host and remotes.
// The trailing slash shares only the MUI paths that are imported, so tree shaking still applies.
const SHARED = {
  react: asSingleton('react'),
  'react-dom': asSingleton('react-dom'),
  'react-router-dom': asSingleton('react-router-dom'),
  '@tanstack/react-query': asSingleton('@tanstack/react-query'),
  i18next: asSingleton('i18next'),
  'react-i18next': asSingleton('react-i18next'),
  '@emotion/react': asSingleton('@emotion/react'),
  '@emotion/styled': asSingleton('@emotion/styled'),
  '@mui/material/': {
    ...asSingleton('@mui/material/', deps['@mui/material']),
    version: require('@mui/material/package.json').version,
  },
};

module.exports = ({ dir, outDir, port, mode, plugins }) => ({
  mode,
  entry: path.join(dir, 'src/index.ts'),
  output: { path: outDir, publicPath: 'auto', filename: '[name].[contenthash:8].js' },
  resolve: { extensions: ['.tsx', '.ts', '.js'] },
  module: {
    rules: [
      {
        test: /\.tsx?$/,
        exclude: /node_modules/,
        use: { loader: 'babel-loader', options: { rootMode: 'upward' } },
      },
    ],
  },
  optimization: { splitChunks: { chunks: 'async' } },
  // Source maps are for development only, which keeps the published site small.
  devtool: mode === 'production' ? false : 'eval-cheap-module-source-map',
  devServer: { port, headers: { 'Access-Control-Allow-Origin': '*' }, static: path.join(dir, 'public') },
  plugins: [
    new webpack.DefinePlugin({ 'process.env.API_URL': JSON.stringify(process.env.API_URL || '') }),
    new HtmlWebpackPlugin({ template: path.join(dir, 'public/index.html') }),
    ...(mode === 'production'
      ? [
          new CopyPlugin({
            patterns: [
              {
                from: path.join(dir, 'public'),
                to: outDir,
                globOptions: { ignore: ['**/index.html'] },
                noErrorOnMissing: true,
              },
            ],
          }),
        ]
      : []),
    ...plugins,
  ],
});
module.exports.shared = SHARED;
