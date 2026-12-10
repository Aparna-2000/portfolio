import { initI18n } from '@portfolio/i18n';
import { handlers, resetVms } from '@portfolio/mocks';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import i18n from 'i18next';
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

it('shows a green banner on create and a red banner on delete', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.type(screen.getByLabelText('Name'), 'api-server');
  await user.click(screen.getByRole('button', { name: 'Create' }));
  const created = await screen.findByRole('alert');
  expect(created).toHaveTextContent('Virtual machine api-server created.');
  expect(created).toHaveStyle({ backgroundColor: '#2e7d32' });

  await user.click(screen.getByRole('button', { name: 'Delete api-server' }));
  const deleted = await screen.findByText('Virtual machine api-server deleted.');
  expect(deleted.closest('[role="alert"]')).toHaveStyle({ backgroundColor: '#d32f2f' });

  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('shows no success banner when the delete fails', async () => {
  server.use(http.delete('*/api/vms/:id', () => new HttpResponse(null, { status: 500 })));
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.click(screen.getByRole('button', { name: 'Delete web-frontend' }));

  expect(await screen.findByText('The change could not be saved.')).toBeInTheDocument();
  expect(screen.queryByText('Virtual machine web-frontend deleted.')).not.toBeInTheDocument();
});

it('creates a machine with the chosen processor and size', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.type(screen.getByLabelText('Name'), 'ml-worker');
  await user.click(screen.getByRole('combobox', { name: 'Processor' }));
  await user.click(screen.getByRole('option', { name: 'Ampere Altra Q80-30 (ARM64)' }));
  await user.click(screen.getByRole('combobox', { name: 'Size' }));
  await user.click(screen.getByRole('option', { name: 'Large: 8 vCPU, 16 GB RAM' }));
  await user.click(screen.getByRole('button', { name: 'Create' }));

  const row = (await screen.findByText('ml-worker')).closest('tr');
  expect(row).toHaveTextContent('Ampere Altra Q80-30');
  expect(row).toHaveTextContent('ARM64');
  expect(row).toHaveTextContent('Large: 8 vCPU, 16 GB RAM');
});

it('shows starting and stopping while a machine changes state', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('billing-worker');
  const row = screen.getByText('billing-worker').closest('tr')!;

  await user.click(screen.getByRole('button', { name: 'Start billing-worker' }));
  await waitFor(() => expect(row).toHaveTextContent('Starting'));
  expect(screen.getByRole('button', { name: 'Delete billing-worker' })).toBeDisabled();
  await waitFor(() => expect(row).toHaveTextContent('Running'), { timeout: 3000 });

  await user.click(screen.getByRole('button', { name: 'Stop billing-worker' }));
  await waitFor(() => expect(row).toHaveTextContent('Stopping'));
  await waitFor(() => expect(row).toHaveTextContent('Stopped'), { timeout: 3000 });
}, 10_000);

it('restores the previous state when starting fails', async () => {
  server.use(http.patch('*/api/vms/:id', () => new HttpResponse(null, { status: 500 })));
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('billing-worker');

  await user.click(screen.getByRole('button', { name: 'Start billing-worker' }));

  expect(await screen.findByText('The change could not be saved.')).toBeInTheDocument();
  expect(screen.getByText('billing-worker').closest('tr')).toHaveTextContent('Stopped');
});

it('blocks an invalid or duplicate name and explains why', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');
  const name = screen.getByLabelText('Name');
  const create = screen.getByRole('button', { name: 'Create' });

  await user.click(create);
  expect(screen.getByText(/Use 3 to 30 lowercase letters/)).toBeInTheDocument();

  await user.type(name, 'web-frontend');
  expect(screen.getByText('That name is already in use.')).toBeInTheDocument();
  await user.click(create);
  expect(screen.getAllByRole('row')).toHaveLength(3);
});

it('keeps the typed name and reports the error when create fails', async () => {
  server.use(http.post('*/api/vms', () => new HttpResponse(null, { status: 500 })));
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.type(screen.getByLabelText('Name'), 'api-server{Enter}');

  expect(await screen.findByText('The change could not be saved.')).toBeInTheDocument();
  expect(screen.getByLabelText('Name')).toHaveValue('api-server');
});

it('shows the empty state after the last machine is deleted', async () => {
  const user = userEvent.setup();
  renderConsole();
  await user.click(await screen.findByRole('button', { name: 'Delete web-frontend' }));
  await user.click(await screen.findByRole('button', { name: 'Delete billing-worker' }));

  expect(await screen.findByText('No virtual machines yet.')).toBeInTheDocument();
});

it('recovers when Retry is chosen after a failed load', async () => {
  server.use(http.get('*/api/vms', () => new HttpResponse(null, { status: 500 }), { once: true }));
  const user = userEvent.setup();
  renderConsole();

  await user.click(await screen.findByRole('button', { name: 'Retry' }));

  expect(await screen.findByText('web-frontend')).toBeInTheDocument();
});

it('settles two machines that change state at the same time', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.click(screen.getByRole('button', { name: 'Stop web-frontend' }));
  await user.click(screen.getByRole('button', { name: 'Start billing-worker' }));

  await waitFor(
    () => {
      expect(screen.getByText('web-frontend').closest('tr')).toHaveTextContent('Stopped');
      expect(screen.getByText('billing-worker').closest('tr')).toHaveTextContent('Running');
    },
    { timeout: 4000 },
  );
}, 10_000);

it('replaces the banner with the latest message', async () => {
  const user = userEvent.setup();
  renderConsole();
  await user.click(await screen.findByRole('button', { name: 'Delete web-frontend' }));
  await screen.findByText('Virtual machine web-frontend deleted.');

  await user.type(screen.getByLabelText('Name'), 'api-server{Enter}');

  expect(await screen.findByText('Virtual machine api-server created.')).toBeInTheDocument();
  expect(screen.getAllByRole('alert')).toHaveLength(1);
});

it('shows the console in Japanese', async () => {
  await i18n.changeLanguage('ja');
  renderConsole();

  expect(await screen.findByRole('heading', { name: '仮想マシン' })).toBeInTheDocument();
  expect(screen.getByText('実行中')).toBeInTheDocument();
  await act(() => i18n.changeLanguage('en'));
});
