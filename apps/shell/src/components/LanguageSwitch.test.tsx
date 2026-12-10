import { initI18n } from '@portfolio/i18n';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LanguageSwitch } from './LanguageSwitch';

beforeAll(() => initI18n());

it('marks the chosen language and keeps it when clicked again', async () => {
  const user = userEvent.setup();
  render(<LanguageSwitch />);
  const japanese = await screen.findByRole('button', { name: 'Japanese' });

  await user.click(japanese);
  await waitFor(() => expect(japanese).toHaveAttribute('aria-pressed', 'true'));

  await user.click(japanese);
  expect(japanese).toHaveAttribute('aria-pressed', 'true');
  expect(screen.getByRole('button', { name: 'English' })).toHaveAttribute('aria-pressed', 'false');
});
