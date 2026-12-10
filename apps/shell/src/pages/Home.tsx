import EmailIcon from '@mui/icons-material/Email';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import SchoolIcon from '@mui/icons-material/School';
import SecurityIcon from '@mui/icons-material/Security';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArchitectureCard } from '../components/ArchitectureCard';
import { CardGrid } from '../components/CardGrid';
import { ProjectArt } from '../components/ProjectArt';
import { SkillList } from '../components/SkillList';
import { ACCENT_GRADIENT } from '../theme';

const ACADEMIC_IDS = ['btech', 'msc'] as const;
const PROJECT_IDS = ['console', 'session', 'iot', 'forensics'] as const;

export function Home() {
  const { t } = useTranslation();
  const toCards = (group: string, ids: readonly string[]) =>
    ids.map((id) => ({ id, title: t(`${group}.${id}`), body: t(`${group}.${id}Detail`) }));

  return (
    <Stack spacing={10}>
      <Box
        sx={{
          display: 'grid',
          gap: 6,
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: '3fr 2fr' },
          minHeight: { md: '70vh' },
        }}
      >
        <Stack spacing={3}>
          <Chip label={t('home.badge')} color="primary" variant="outlined" sx={{ alignSelf: 'flex-start' }} />
          <Typography
            variant="h2"
            component="h1"
            sx={{ fontWeight: 800, fontSize: { xs: '2.5rem', md: '3.75rem' } }}
          >
            {t('home.greeting')}
            <Box
              component="span"
              sx={{
                display: 'block',
                background: ACCENT_GRADIENT,
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              {t('home.title')}
            </Box>
          </Typography>
          <Typography variant="h6" component="p">
            {t('home.role')}
          </Typography>
          <Typography color="text.secondary">{t('home.summary')}</Typography>
          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button
              size="large"
              variant="contained"
              startIcon={<PlayArrowIcon />}
              component={Link}
              to="/console"
            >
              {t('home.cta')}
            </Button>
            <Button
              size="large"
              variant="outlined"
              startIcon={<EmailIcon />}
              href="mailto:aparna.ramadass4@gmail.com"
            >
              {t('home.email')}
            </Button>
            <Button
              size="large"
              startIcon={<LinkedInIcon />}
              href="https://www.linkedin.com/in/aparna-ramadass"
              target="_blank"
              rel="noreferrer"
            >
              {t('home.linkedin')}
            </Button>
          </Stack>
        </Stack>
        <ArchitectureCard />
      </Box>
      <CardGrid
        heading={t('projects.title')}
        items={toCards('projects', PROJECT_IDS).map((card) => ({
          ...card,
          art: <ProjectArt name={card.id} />,
        }))}
        columns={2}
      />

      <SkillList />
      <CardGrid
        heading={t('academics.title')}
        items={toCards('academics', ACADEMIC_IDS).map((card) => ({
          ...card,
          icon: card.id === 'msc' ? <SecurityIcon /> : <SchoolIcon />,
        }))}
        columns={2}
      />
    </Stack>
  );
}
