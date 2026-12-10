import { setupServer } from 'msw/node';
import { handlers, resetVms } from './handlers';

const server = setupServer(...handlers);
const API = 'http://localhost/api/vms';

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterEach(() => resetVms());
afterAll(() => server.close());

it('rejects a duplicate name with 409', async () => {
  const body = JSON.stringify({ name: 'web-frontend', cpu: 'xeon', size: 'small' });

  expect((await fetch(API, { method: 'POST', body })).status).toBe(409);
});

it('answers 404 when the machine does not exist', async () => {
  const body = JSON.stringify({ status: 'running' });

  expect((await fetch(`${API}/999`, { method: 'PATCH', body })).status).toBe(404);
}, 10_000);

it('gives the first machine id 1 when the list is empty', async () => {
  await fetch(`${API}/1`, { method: 'DELETE' });
  await fetch(`${API}/2`, { method: 'DELETE' });
  const body = JSON.stringify({ name: 'api-server', cpu: 'epyc', size: 'small' });

  const created = await (await fetch(API, { method: 'POST', body })).json();

  expect(created).toMatchObject({ id: 1, status: 'stopped' });
});
