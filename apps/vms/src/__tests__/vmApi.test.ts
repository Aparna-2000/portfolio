import { vmApi } from '../api/vmApi';

afterEach(() => {
  delete process.env.API_URL;
});

it('calls the real API when API_URL is set', async () => {
  process.env.API_URL = 'https://api.example.test';
  const spy = jest.spyOn(window, 'fetch').mockResolvedValue(new Response('[]'));

  await vmApi.list();

  expect(spy).toHaveBeenCalledWith('https://api.example.test/api/vms', expect.anything());
  spy.mockRestore();
});

it('reports the status code of a failed request', async () => {
  const spy = jest.spyOn(window, 'fetch').mockResolvedValue(new Response(null, { status: 503 }));

  await expect(vmApi.remove(1)).rejects.toThrow('Request failed: 503');
  spy.mockRestore();
});
