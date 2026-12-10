import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';

// Listed most recent first. Dates are deliberately not shown.
const ROLES = [
  { id: 'associate', highlights: ['cloudUi', 'microFrontend', 'backend', 'testing'] },
  { id: 'intern', highlights: ['billing', 'localisation'] },
];

export function ExperienceSection() {
  const { t } = useTranslation();
  return (
    <Stack component="section" spacing={4}>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
        {t('experience.title')}
      </Typography>
      {ROLES.map((role) => (
        <Box key={role.id} sx={{ borderLeft: 3, borderColor: 'primary.main', pl: 3 }}>
          <Typography variant="h6" component="h3">
            {t(`experience.${role.id}.role`)}
          </Typography>
          <Typography color="text.secondary" gutterBottom>
            {t('experience.company')}
          </Typography>
          <Stack spacing={2} sx={{ mt: 2 }}>
            {role.highlights.map((highlight) => (
              <Box key={highlight}>
                <Typography sx={{ fontWeight: 700 }}>{t(`experience.${role.id}.${highlight}`)}</Typography>
                <Typography color="text.secondary">
                  {t(`experience.${role.id}.${highlight}Detail`)}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      ))}
    </Stack>
  );
}
