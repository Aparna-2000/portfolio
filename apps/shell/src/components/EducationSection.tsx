import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';

// Shown in the order studied.
const EDUCATION_KEYS = ['btech', 'msc', 'publication'];

export function EducationSection() {
  const { t } = useTranslation();
  return (
    <Stack component="section" spacing={1}>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700, mb: 1 }}>
        {t('education.title')}
      </Typography>
      {EDUCATION_KEYS.map((key) => (
        <Typography key={key}>{t(`education.${key}`)}</Typography>
      ))}
    </Stack>
  );
}
