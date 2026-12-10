import { initI18n } from '@portfolio/i18n';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SkillList } from './SkillList';

beforeAll(() => initI18n());

it('highlights a skill when clicked and clears it on the second click', async () => {
  const user = userEvent.setup();
  render(<SkillList />);
  const skill = await screen.findByRole('button', { name: 'TypeScript' });

  await user.click(skill);
  expect(skill).toHaveAttribute('aria-pressed', 'true');

  await user.click(skill);
  expect(skill).toHaveAttribute('aria-pressed', 'false');
});
