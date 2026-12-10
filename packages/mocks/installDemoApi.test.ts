import { installDemoApi } from './installDemoApi';

it('serves the demo API without a server or service worker', async () => {
  installDemoApi();

  const response = await fetch('http://localhost/portfolio/api/vms');

  expect(response.status).toBe(200);
  expect(await response.json()).toHaveLength(2);
});

it('passes other requests on to the network', async () => {
  const network = jest.fn(() => Promise.resolve(new Response('from network')));
  window.fetch = network;
  installDemoApi();

  const response = await fetch('http://localhost/portfolio/logo.svg');

  expect(await response.text()).toBe('from network');
  expect(network).toHaveBeenCalledTimes(1);
});
