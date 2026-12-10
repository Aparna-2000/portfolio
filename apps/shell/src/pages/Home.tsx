import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useText } from '@portfolio/i18n/useText';
import { Link } from 'react-router-dom';
import { EducationSection } from '../components/EducationSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { HeroGraphic } from '../components/HeroGraphic';
import { Highlights } from '../components/Highlights';
import { SkillList } from '../components/SkillList';
import { ACCENT_GRADIENT } from '../theme';

export function Home() {
  const text = useText();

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
              background: ACCENT_GRADIENT,
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            {text.NAME}
          </Typography>
          <Typography variant="h5" component="p">
            {text.HEADLINE}
          </Typography>
          <Typography color="text.secondary">{text.SUMMARY}</Typography>
          <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
            <Button variant="contained" component={Link} to="/console">
              {text.TRY_DEMO}
            </Button>
            <Button variant="outlined" href="mailto:aparna.ramadass4@gmail.com">
              {text.EMAIL_ME}
            </Button>
            <Button href="https://www.linkedin.com/in/aparna-ramadass" target="_blank" rel="noreferrer">
              {text.LINKEDIN}
            </Button>
          </Stack>
        </Stack>
        <HeroGraphic />
      </Box>

      <Highlights />

      <ExperienceSection />

      <SkillList />

      <EducationSection />
    </Stack>
  );
}
