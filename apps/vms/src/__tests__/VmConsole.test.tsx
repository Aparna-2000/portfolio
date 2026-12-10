import { VM_TEXT, JA_VM_TEXT, fill } from '@portfolio/i18n/testText';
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

  await user.type(screen.getByLabelText(VM_TEXT.NAME), 'api-server');
  await user.click(screen.getByRole('button', { name: VM_TEXT.CREATE }));
  expect(await screen.findByText('api-server')).toBeInTheDocument();

  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.DELETE, { name: 'api-server' }) }));
  await waitFor(() => expect(screen.queryByText('api-server')).not.toBeInTheDocument());
});

it('shows an error state when the API fails', async () => {
  server.use(http.get('*/api/vms', () => new HttpResponse(null, { status: 500 })));
  renderConsole();
  expect(await screen.findByText(VM_TEXT.LOAD_ERROR)).toBeInTheDocument();
});

it('shows a green banner on create and a red banner on delete', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.type(screen.getByLabelText(VM_TEXT.NAME), 'api-server');
  await user.click(screen.getByRole('button', { name: VM_TEXT.CREATE }));
  const created = await screen.findByRole('alert');
  expect(created).toHaveTextContent(fill(VM_TEXT.BANNER.CREATED, { name: 'api-server' }));
  expect(created).toHaveStyle({ backgroundColor: '#2e7d32' });

  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.DELETE, { name: 'api-server' }) }));
  expect(await screen.findByText(fill(VM_TEXT.BANNER.DELETED, { name: 'api-server' }))).toBeInTheDocument();
  expect(screen.getByRole('alert')).toHaveStyle({ backgroundColor: '#d32f2f' });

  await user.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('alert')).not.toBeInTheDocument();
});

it('shows no success banner when the delete fails', async () => {
  server.use(http.delete('*/api/vms/:id', () => new HttpResponse(null, { status: 500 })));
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.DELETE, { name: 'web-frontend' }) }));

  expect(await screen.findByText(VM_TEXT.SAVE_ERROR)).toBeInTheDocument();
  expect(screen.queryByText(fill(VM_TEXT.BANNER.DELETED, { name: 'web-frontend' }))).not.toBeInTheDocument();
});

it('creates a machine with the chosen processor and size', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.type(screen.getByLabelText(VM_TEXT.NAME), 'ml-worker');
  await user.click(screen.getByRole('combobox', { name: VM_TEXT.CPU }));
  await user.click(screen.getByRole('option', { name: 'Ampere Altra Q80-30 (ARM64)' }));
  await user.click(screen.getByRole('combobox', { name: VM_TEXT.SIZE }));
  await user.click(
    screen.getByRole('option', {
      name: fill(VM_TEXT.SIZE_SPEC, { label: VM_TEXT.SIZES.LARGE, vcpu: 8, memory: 16 }),
    }),
  );
  await user.click(screen.getByRole('button', { name: VM_TEXT.CREATE }));

  const row = await screen.findByRole('row', { name: /ml-worker/ });
  expect(row).toHaveTextContent('Ampere Altra Q80-30');
  expect(row).toHaveTextContent('ARM64');
  expect(row).toHaveTextContent(fill(VM_TEXT.SIZE_SPEC, { label: VM_TEXT.SIZES.LARGE, vcpu: 8, memory: 16 }));
});

it('shows starting and stopping while a machine changes state', async () => {
  const user = userEvent.setup();
  renderConsole();
  const row = await screen.findByRole('row', { name: /billing-worker/ });

  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.START, { name: 'billing-worker' }) }));
  await waitFor(() => expect(row).toHaveTextContent(VM_TEXT.STARTING));
  expect(
    screen.getByRole('button', { name: fill(VM_TEXT.DELETE, { name: 'billing-worker' }) }),
  ).toBeDisabled();
  await waitFor(() => expect(row).toHaveTextContent(VM_TEXT.RUNNING), { timeout: 3000 });

  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.STOP, { name: 'billing-worker' }) }));
  await waitFor(() => expect(row).toHaveTextContent(VM_TEXT.STOPPING));
  await waitFor(() => expect(row).toHaveTextContent(VM_TEXT.STOPPED), { timeout: 3000 });
}, 10_000);

it('restores the previous state when starting fails', async () => {
  server.use(http.patch('*/api/vms/:id', () => new HttpResponse(null, { status: 500 })));
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('billing-worker');

  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.START, { name: 'billing-worker' }) }));

  expect(await screen.findByText(VM_TEXT.SAVE_ERROR)).toBeInTheDocument();
  expect(screen.getByRole('row', { name: /billing-worker/ })).toHaveTextContent(VM_TEXT.STOPPED);
});

it('blocks an invalid or duplicate name and explains why', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');
  const name = screen.getByLabelText(VM_TEXT.NAME);
  const create = screen.getByRole('button', { name: VM_TEXT.CREATE });

  await user.click(create);
  expect(screen.getByText(VM_TEXT.VALIDATION.FORMAT)).toBeInTheDocument();

  await user.type(name, 'web-frontend');
  expect(screen.getByText(VM_TEXT.VALIDATION.DUPLICATE)).toBeInTheDocument();
  await user.click(create);
  expect(screen.getAllByRole('row')).toHaveLength(3);
});

it('keeps the typed name and reports the error when create fails', async () => {
  server.use(http.post('*/api/vms', () => new HttpResponse(null, { status: 500 })));
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.type(screen.getByLabelText(VM_TEXT.NAME), 'api-server{Enter}');

  expect(await screen.findByText(VM_TEXT.SAVE_ERROR)).toBeInTheDocument();
  expect(screen.getByLabelText(VM_TEXT.NAME)).toHaveValue('api-server');
});

it('shows the empty state after the last machine is deleted', async () => {
  const user = userEvent.setup();
  renderConsole();
  await user.click(
    await screen.findByRole('button', { name: fill(VM_TEXT.DELETE, { name: 'web-frontend' }) }),
  );
  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.DELETE, { name: 'billing-worker' }) }));

  expect(await screen.findByText(VM_TEXT.EMPTY)).toBeInTheDocument();
});

it('recovers when Retry is chosen after a failed load', async () => {
  server.use(http.get('*/api/vms', () => new HttpResponse(null, { status: 500 }), { once: true }));
  const user = userEvent.setup();
  renderConsole();

  await user.click(await screen.findByRole('button', { name: VM_TEXT.RETRY }));

  expect(await screen.findByText('web-frontend')).toBeInTheDocument();
});

it('settles two machines that change state at the same time', async () => {
  const user = userEvent.setup();
  renderConsole();
  await screen.findByText('web-frontend');

  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.STOP, { name: 'web-frontend' }) }));
  await user.click(screen.getByRole('button', { name: fill(VM_TEXT.START, { name: 'billing-worker' }) }));

  await waitFor(
    () => {
      expect(screen.getByRole('row', { name: /web-frontend/ })).toHaveTextContent(VM_TEXT.STOPPED);
      expect(screen.getByRole('row', { name: /billing-worker/ })).toHaveTextContent(VM_TEXT.RUNNING);
    },
    { timeout: 4000 },
  );
}, 10_000);

it('replaces the banner with the latest message', async () => {
  const user = userEvent.setup();
  renderConsole();
  await user.click(
    await screen.findByRole('button', { name: fill(VM_TEXT.DELETE, { name: 'web-frontend' }) }),
  );
  await screen.findByText(fill(VM_TEXT.BANNER.DELETED, { name: 'web-frontend' }));

  await user.type(screen.getByLabelText(VM_TEXT.NAME), 'api-server{Enter}');

  expect(await screen.findByText(fill(VM_TEXT.BANNER.CREATED, { name: 'api-server' }))).toBeInTheDocument();
  expect(screen.getAllByRole('alert')).toHaveLength(1);
});

it('shows the console in Japanese', async () => {
  await i18n.changeLanguage('ja');
  renderConsole();

  expect(await screen.findByRole('heading', { name: JA_VM_TEXT.TITLE })).toBeInTheDocument();
  expect(screen.getByText(JA_VM_TEXT.RUNNING)).toBeInTheDocument();
  await act(() => i18n.changeLanguage('en'));
});
