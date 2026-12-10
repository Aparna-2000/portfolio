import { installDemoApi } from './installDemoApi';

it('serves the demo API without a server or service worker', async () => {
  installDemoApi();

  const response = await fetch('http://localhost/portfolio/api/vms');

  expect(response.status).toBe(200);
  expect(await response.json()).toHaveLength(2);
});
