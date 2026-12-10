import AccountTreeIcon from '@mui/icons-material/AccountTree';
import BugReportIcon from '@mui/icons-material/BugReport';
import CloudIcon from '@mui/icons-material/Cloud';
import LayersIcon from '@mui/icons-material/Layers';
import ReceiptIcon from '@mui/icons-material/Receipt';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import StorageIcon from '@mui/icons-material/Storage';
import TranslateIcon from '@mui/icons-material/Translate';
import WorkIcon from '@mui/icons-material/Work';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { ACCENT_GRADIENT } from '../theme';
import { IconBadge } from './IconBadge';

// Listed most recent first. Dates are deliberately not shown.
const ROLES = [
  {
    id: 'associate',
    Graphic: WorkIcon,
    highlights: [
      { id: 'cloudUi', Graphic: CloudIcon },
      { id: 'microFrontend', Graphic: LayersIcon },
      { id: 'backend', Graphic: StorageIcon },
      { id: 'testing', Graphic: BugReportIcon },
    ],
  },
  {
    id: 'intern',
    Graphic: RocketLaunchIcon,
    highlights: [
      { id: 'billing', Graphic: ReceiptIcon },
      { id: 'workflow', Graphic: AccountTreeIcon },
      { id: 'localisation', Graphic: TranslateIcon },
    ],
  },
];

export function ExperienceSection() {
  const { t } = useTranslation();
  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
        {t('experience.title')}
      </Typography>
      <Box>
        {ROLES.map((role) => (
          <Box key={role.id} sx={{ display: 'flex', gap: { xs: 1.5, sm: 3 } }}>
            {/* Timeline: the role marker with a line running beside its achievements. */}
            <Stack sx={{ alignItems: 'center' }}>
              <IconBadge size={48}>
                <role.Graphic />
              </IconBadge>
              <Box aria-hidden sx={{ flex: 1, width: 3, my: 1, background: ACCENT_GRADIENT }} />
            </Stack>
            <Box sx={{ flex: 1, minWidth: 0, pb: 4 }}>
              <Typography variant="h5" component="h3" sx={{ fontWeight: 700 }}>
                {t(`experience.${role.id}.role`)}
              </Typography>
              <Typography color="primary" sx={{ fontWeight: 600, mb: 2 }}>
                {t('experience.company')}
              </Typography>
              <Box
                sx={{
                  display: 'grid',
                  gap: 2,
                  // Three achievements sit in one row; otherwise two to a row.
                  gridTemplateColumns: {
                    xs: '1fr',
                    md: role.highlights.length === 3 ? 'repeat(3, 1fr)' : '1fr 1fr',
                  },
                }}
              >
                {role.highlights.map((highlight) => (
                  <Card
                    key={highlight.id}
                    variant="outlined"
                    sx={{
                      transition: 'transform .2s, border-color .2s',
                      '&:hover': { transform: 'translateY(-4px)', borderColor: 'primary.main' },
                    }}
                  >
                    <CardContent>
                      <highlight.Graphic color="primary" sx={{ fontSize: 40, mb: 1 }} />
                      <Typography component="h4" sx={{ fontWeight: 700 }} gutterBottom>
                        {t(`experience.${role.id}.${highlight.id}`)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {t(`experience.${role.id}.${highlight.id}Detail`)}
                      </Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Stack>
  );
}
