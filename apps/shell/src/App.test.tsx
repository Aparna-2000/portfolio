import { initI18n } from '@portfolio/i18n';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { Root } from './Root';

const mockPrefetch = jest.fn(() => Promise.resolve());
// The remote is a separate build, so the host is tested against a stand-in.
jest.mock('vms/VmConsole', () => ({ __esModule: true, default: () => <p>remote console</p> }), {
  virtual: true,
});
jest.mock('vms/prefetch', () => ({ prefetchVms: () => mockPrefetch() }), { virtual: true });

// The home page also lists experience, so wait until its other sections have gone.
const expectExperiencePage = () =>
  waitFor(() => {
    expect(screen.queryByText('Academic journey')).not.toBeInTheDocument();
    expect(screen.getByText('Associate Software Engineer')).toBeInTheDocument();
  });

beforeAll(() => initI18n());
beforeEach(() => localStorage.clear());

const renderAt = (path: string) =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MemoryRouter initialEntries={[path]}>
        <Root />
      </MemoryRouter>
    </QueryClientProvider>,
  );

it('shows the home page and sets the document title and language', async () => {
  renderAt('/');

  expect(await screen.findByRole('heading', { level: 1, name: 'Aparna Ramadass' })).toBeInTheDocument();
  await waitFor(() => expect(document.documentElement.lang).toBe('en'));
  expect(document.title).not.toBe('');
});

it('opens the experience page and the remote console from the menu', async () => {
  const user = userEvent.setup();
  renderAt('/');

  await user.click(await screen.findByRole('link', { name: 'Experience' }));
  await expectExperiencePage();

  await user.click(screen.getByRole('link', { name: 'Cloud console demo' }));
  expect(await screen.findByText('remote console')).toBeInTheDocument();
});

it('prefetches the remote on hover, before any click', async () => {
  const user = userEvent.setup();
  renderAt('/');

  await user.hover(await screen.findByRole('link', { name: 'Cloud console demo' }));

  await waitFor(() => expect(mockPrefetch).toHaveBeenCalled());
});

it('stays usable when the remote cannot be prefetched', async () => {
  mockPrefetch.mockRejectedValueOnce(new Error('offline'));
  const user = userEvent.setup();
  renderAt('/');

  await user.hover(await screen.findByRole('link', { name: 'Cloud console demo' }));
  await user.click(screen.getByRole('link', { name: 'Experience' }));

  await expectExperiencePage();
});

it('switches between dark and light', async () => {
  const user = userEvent.setup();
  renderAt('/');

  await user.click(await screen.findByRole('button', { name: 'Switch between light and dark' }));

  expect(localStorage.getItem('color-mode')).toBe('light');
});

it('falls back to the home page for an unknown address', async () => {
  renderAt('/no-such-page');

  expect(await screen.findByRole('heading', { level: 1, name: 'Aparna Ramadass' })).toBeInTheDocument();
});
