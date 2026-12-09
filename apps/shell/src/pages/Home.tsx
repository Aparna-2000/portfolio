import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const TECH_STACK = [
  'React',
  'TypeScript',
  'Material UI',
  'TanStack Query',
  'Module Federation',
  'i18n',
  'Jest',
  'Cypress',
  'GitHub Actions',
];

export function Home() {
  const { t } = useTranslation();
  return (
    <Stack spacing={3}>
      <Typography variant="h3" component="h1">
        {t('home.title')}
      </Typography>
      <Typography variant="h6" component="p" color="primary">
        {t('home.role')}
      </Typography>
      <Typography>{t('home.summary')}</Typography>
      <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
        <Button variant="contained" component={Link} to="/console">
          {t('home.cta')}
        </Button>
        <Button variant="outlined" href="mailto:aparna.ramadass4@gmail.com">
          {t('home.email')}
        </Button>
        <Button href="https://www.linkedin.com/in/aparna-ramadass" target="_blank" rel="noreferrer">
          {t('home.linkedin')}
        </Button>
      </Stack>
      <Typography variant="h6" component="h2">
        {t('home.built')}
      </Typography>
      <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
        {TECH_STACK.map((item) => (
          <Chip key={item} label={item} />
        ))}
      </Stack>
      <Typography variant="body2" color="text.secondary">
        {t('home.disclaimer')}
      </Typography>
    </Stack>
  );
}
