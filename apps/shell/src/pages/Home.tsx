import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArchitectureCard } from '../components/ArchitectureCard';
import { EducationSection } from '../components/EducationSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { HeroGraphic } from '../components/HeroGraphic';
import { Highlights } from '../components/Highlights';
import { SkillList } from '../components/SkillList';
import { ACCENT_GRADIENT } from '../theme';

export function Home() {
  const { t } = useTranslation();

  return (
    <Stack spacing={8}>
      <Box
        sx={{
          display: 'grid',
          gap: 4,
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
        }}
      >
        <Stack spacing={3}>
          <Typography
            variant="h1"
            sx={{
              fontWeight: 900,
              lineHeight: 1.05,
              fontSize: { xs: '3.25rem', md: '5.5rem' },
              background: ACCENT_GRADIENT,
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {t('home.title')}
          </Typography>
          <Typography variant="h5" component="p" sx={{ fontWeight: 700 }}>
            {t('home.headline')}
          </Typography>
          <Typography color="text.secondary">{t('home.summary')}</Typography>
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
        </Stack>
        <HeroGraphic />
      </Box>

      <Highlights />

      <ExperienceSection />

      <Box
        sx={{
          display: 'grid',
          gap: 6,
          gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
          alignItems: 'start',
        }}
      >
        <SkillList />
        <ArchitectureCard />
      </Box>

      <EducationSection />
    </Stack>
  );
}
