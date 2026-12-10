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
import { useText } from '@portfolio/i18n/useText';
import { ACCENT_GRADIENT } from '../theme';
import { IconBadge } from './IconBadge';

// Listed most recent first. Dates are deliberately not shown.
const ROLES = [
  {
    id: 'ASSOCIATE',
    Graphic: WorkIcon,
    highlights: [
      { id: 'CLOUD_UI', Graphic: CloudIcon },
      { id: 'MICRO_FRONTEND', Graphic: LayersIcon },
      { id: 'BACKEND', Graphic: StorageIcon },
      { id: 'TESTING', Graphic: BugReportIcon },
    ],
  },
  {
    id: 'INTERN',
    Graphic: RocketLaunchIcon,
    highlights: [
      { id: 'BILLING', Graphic: ReceiptIcon },
      { id: 'WORKFLOW', Graphic: AccountTreeIcon },
      { id: 'LOCALISATION', Graphic: TranslateIcon },
    ],
  },
];

export function ExperienceSection() {
  const text = useText();
  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2">
        {text.EXPERIENCE}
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
              <Typography variant="h5" component="h3">
                {text.role(role.id)}
              </Typography>
              <Typography color="primary" sx={{ fontWeight: 600, mb: 2 }}>
                {text.COMPANY}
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
                      <Typography variant="subtitle1" component="h4" gutterBottom>
                        {text.achievement(role.id, highlight.id)}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {text.achievementDetail(role.id, highlight.id)}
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
