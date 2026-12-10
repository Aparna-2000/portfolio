import SchoolIcon from '@mui/icons-material/School';
import SecurityIcon from '@mui/icons-material/Security';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { IconBadge } from './IconBadge';
import { PublicationCard } from './PublicationCard';

// Shown in the order studied, without dates.
const DEGREES = [
  { id: 'btech', Graphic: SchoolIcon },
  { id: 'msc', Graphic: SecurityIcon },
];

export function EducationSection() {
  const { t } = useTranslation();
  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
        {t('education.title')}
      </Typography>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        {DEGREES.map((degree) => (
          <Card
            key={degree.id}
            variant="outlined"
            sx={{
              transition: 'transform .2s, border-color .2s',
              '&:hover': { transform: 'translateY(-4px)', borderColor: 'primary.main' },
            }}
          >
            <CardContent>
              <Box sx={{ mb: 2 }}>
                <IconBadge size={56}>
                  <degree.Graphic />
                </IconBadge>
              </Box>
              <Typography variant="h6" component="h3" gutterBottom>
                {t(`education.${degree.id}`)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {t(`education.${degree.id}Detail`)}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700, pt: 4 }}>
        {t('education.publicationTitle')}
      </Typography>
      <PublicationCard />
    </Stack>
  );
}
