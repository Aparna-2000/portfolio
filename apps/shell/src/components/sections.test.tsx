import { initI18n } from '@portfolio/i18n';
import { render, screen } from '@testing-library/react';
import { EducationSection } from './EducationSection';
import { ExperienceSection } from './ExperienceSection';

beforeAll(() => initI18n());

it('shows experience without any years', async () => {
  const { container } = render(<ExperienceSection />);

  expect(await screen.findByText('Associate Software Engineer')).toBeInTheDocument();
  expect(container).not.toHaveTextContent(/\b20\d\d\b/);
});

it('lists degrees in the order studied, without years', async () => {
  const { container } = render(<EducationSection />);
  await screen.findByText('Academic journey');

  const degrees = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
  expect(degrees.slice(0, 2)).toEqual([
    expect.stringContaining('B.Tech'),
    expect.stringContaining("Master's"),
  ]);
  expect(container).not.toHaveTextContent(/\b20\d\d\b/);
});

it('highlights the publication with a link to IEEE Xplore in a new tab', async () => {
  render(<EducationSection />);

  expect(await screen.findByRole('heading', { level: 2, name: 'Publication' })).toBeInTheDocument();
  const link = await screen.findByRole('link', { name: 'Read on IEEE Xplore' });
  expect(link).toHaveAttribute('href', 'https://ieeexplore.ieee.org/document/9753832');
  expect(link).toHaveAttribute('target', '_blank');
});

it('lists three achievements for the internship', async () => {
  render(<ExperienceSection />);
  expect(await screen.findByText(/remote team in Japan/)).toBeInTheDocument();

  for (const title of ['Billing interfaces', 'Workflow UI', 'Internationalisation']) {
    expect(await screen.findByRole('heading', { level: 4, name: title })).toBeInTheDocument();
  }
});

it('shows where each university is', async () => {
  render(<EducationSection />);

  expect(await screen.findByText('Bangalore, India')).toBeInTheDocument();
  expect(screen.getByText('Guildford, United Kingdom')).toBeInTheDocument();
});
