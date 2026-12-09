import { initI18n } from '@portfolio/i18n';
import { handlers, resetVms } from '@portfolio/mocks';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { setupServer } from 'msw/node';
import VmConsole from '../VmConsole';

const server = setupServer(...handlers);
beforeAll(async () => {
  server.listen({ onUnhandledRequest: 'error' });
  await initI18n();
});
afterEach(() => {
  server.resetHandlers();
  resetVms();
});
afterAll(() => server.close());

const renderConsole = () =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <VmConsole />
    </QueryClientProvider>,
  );

it('lists, creates and deletes a virtual machine', async () => {
  const user = userEvent.setup();
  renderConsole();
  expect(await screen.findByText('web-frontend')).toBeInTheDocument();

  await user.type(screen.getByLabelText('Name'), 'api-server');
  await user.click(screen.getByRole('button', { name: 'Create' }));
  expect(await screen.findByText('api-server')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: 'Delete api-server' }));
  await screen.findByText('web-frontend');
  expect(screen.queryByText('api-server')).not.toBeInTheDocument();
});

it('shows an error state when the API fails', async () => {
  server.use(http.get('*/api/vms', () => new HttpResponse(null, { status: 500 })));
  renderConsole();
  expect(await screen.findByText('Could not load virtual machines.')).toBeInTheDocument();
});
