const path = require('path');
const { ModuleFederationPlugin } = require('webpack').container;
const common = require('../../webpack.common');

module.exports = (env = {}) => {
  const dev = Boolean(env.dev);
  return common({
    dir: __dirname,
    outDir: path.resolve(__dirname, '../../dist/remotes/vms'),
    port: 3001,
    mode: dev ? 'development' : 'production',
    plugins: [
      new ModuleFederationPlugin({
        name: 'vms',
        filename: 'remoteEntry.js',
        exposes: { './VmConsole': './src/VmConsole', './prefetch': './src/prefetch' },
        shared: common.shared,
      }),
    ],
  });
};
