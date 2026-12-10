import { TEXT } from '@portfolio/i18n/testText';
import { initI18n } from '@portfolio/i18n';
import { render, screen } from '@testing-library/react';
import { EducationSection } from './EducationSection';
import { ExperienceSection } from './ExperienceSection';

beforeAll(() => initI18n());

it('shows experience without any years', () => {
  const { container } = render(<ExperienceSection />);

  expect(screen.getByText(TEXT.EXPERIENCE.ASSOCIATE.ROLE)).toBeInTheDocument();
  expect(container).not.toHaveTextContent(/\b20\d\d\b/);
});

it('lists degrees in the order studied, without years', () => {
  const { container } = render(<EducationSection />);

  const degrees = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
  expect(degrees.slice(0, 2)).toEqual([TEXT.EDUCATION.BTECH, TEXT.EDUCATION.MSC]);
  expect(container).not.toHaveTextContent(/\b20\d\d\b/);
});

it('highlights the publication with a link to IEEE Xplore in a new tab', () => {
  render(<EducationSection />);

  expect(
    screen.getByRole('heading', { level: 2, name: TEXT.EDUCATION.PUBLICATION_TITLE }),
  ).toBeInTheDocument();
  const link = screen.getByRole('link', { name: TEXT.EDUCATION.PUBLICATION_LINK });
  expect(link).toHaveAttribute('href', 'https://ieeexplore.ieee.org/document/9753832');
  expect(link).toHaveAttribute('target', '_blank');
});

it('lists three achievements for the internship', () => {
  render(<ExperienceSection />);
  expect(screen.getByText(/remote team in Japan/)).toBeInTheDocument();

  for (const title of [
    TEXT.EXPERIENCE.INTERN.BILLING,
    TEXT.EXPERIENCE.INTERN.WORKFLOW,
    TEXT.EXPERIENCE.INTERN.LOCALISATION,
  ]) {
    expect(screen.getByRole('heading', { level: 4, name: title })).toBeInTheDocument();
  }
});

it('shows where each university is', () => {
  render(<EducationSection />);

  expect(screen.getByText(TEXT.EDUCATION.BTECH_LOCATION)).toBeInTheDocument();
  expect(screen.getByText(TEXT.EDUCATION.MSC_LOCATION)).toBeInTheDocument();
});
