const path = require('path');
const { ModuleFederationPlugin } = require('webpack').container;
const common = require('../../webpack.common');

module.exports = (env = {}) => {
  const dev = Boolean(env.dev);
  const vmsUrl = process.env.VMS_URL || (dev ? 'http://localhost:3001' : 'remotes/vms');
  // remoteEntry.js keeps the same name on every release, so a cached copy would point to
  // files that no longer exist. A version in the address makes each release fetch its own.
  const version = process.env.GITHUB_SHA?.slice(0, 8) || Date.now();
  return common({
    dir: __dirname,
    outDir: path.resolve(__dirname, '../../dist'),
    port: 3000,
    mode: dev ? 'development' : 'production',
    plugins: [
      new ModuleFederationPlugin({
        name: 'shell',
        remotes: { vms: `vms@${vmsUrl}/remoteEntry.js?v=${version}` },
        shared: common.shared,
      }),
    ],
  });
};
