const path = require('path');
const { ModuleFederationPlugin } = require('webpack').container;
const common = require('../../webpack.common');

module.exports = (env = {}) => {
  const dev = Boolean(env.dev);
  const vmsUrl = process.env.VMS_URL || (dev ? 'http://localhost:3001' : 'remotes/vms');
  return common({
    dir: __dirname,
    outDir: path.resolve(__dirname, '../../dist'),
    port: 3000,
    mode: dev ? 'development' : 'production',
    plugins: [
      new ModuleFederationPlugin({
        name: 'shell',
        remotes: { vms: `vms@${vmsUrl}/remoteEntry.js` },
        shared: common.shared,
      }),
    ],
  });
};
