import { initI18n } from '@portfolio/i18n';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RemoteBoundary } from './RemoteBoundary';

beforeAll(() => initI18n());

function Broken(): never {
  throw new Error('remoteEntry.js did not load');
}

it('shows the content when the remote loads', () => {
  render(
    <RemoteBoundary>
      <p>loaded</p>
    </RemoteBoundary>,
  );

  expect(screen.getByText('loaded')).toBeInTheDocument();
});

it('shows an error with a retry action when the remote fails', async () => {
  jest.spyOn(console, 'error').mockImplementation(() => undefined);
  const onRetry = jest.fn();
  const user = userEvent.setup();
  render(
    <RemoteBoundary onRetry={onRetry}>
      <Broken />
    </RemoteBoundary>,
  );

  await user.click(await screen.findByRole('button'));

  expect(screen.getByRole('alert')).toBeInTheDocument();
  expect(onRetry).toHaveBeenCalledTimes(1);
});

it('reloads the page on retry by default', async () => {
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  const user = userEvent.setup();
  render(
    <RemoteBoundary>
      <Broken />
    </RemoteBoundary>,
  );

  await user.click(await screen.findByRole('button'));

  // jsdom cannot navigate, and says so, which shows that a reload was requested.
  expect(String(consoleError.mock.calls.flat())).toContain('Not implemented: navigation');
});
