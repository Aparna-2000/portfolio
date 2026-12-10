import { handlers } from '@portfolio/mocks';
import { QueryClient } from '@tanstack/react-query';
import { setupServer } from 'msw/node';
import { vmsQuery } from '../hooks/useVms';
import { prefetchVms } from '../prefetch';

const server = setupServer(...handlers);
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));
afterAll(() => server.close());

it('puts the machine list in the cache before the page opens', async () => {
  const client = new QueryClient();

  await prefetchVms(client);

  expect(client.getQueryData(vmsQuery.queryKey)).toHaveLength(2);
  client.clear();
});
