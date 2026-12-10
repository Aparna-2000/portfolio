import WorkIcon from '@mui/icons-material/Work';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Fade from '@mui/material/Fade';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { IconBadge } from '../components/IconBadge';
import { useInView } from '../hooks/useInView';

const ROLES = [
  { title: 'associateTitle', points: ['associateUi', 'associateTesting', 'associateMicroFrontend'] },
  { title: 'internTitle', points: ['internBilling', 'internI18n'] },
];

function RoleCard({ title, points }: (typeof ROLES)[number]) {
  const { t } = useTranslation();
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div ref={ref}>
      <Fade in={inView} timeout={600}>
        <Card variant="outlined">
          <CardContent>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <IconBadge>
                <WorkIcon />
              </IconBadge>
              <Typography variant="h6" component="h2">
                {t(`experience.${title}`)}
              </Typography>
            </Stack>
            <ul>
              {points.map((point) => (
                <li key={point}>
                  <Typography>{t(`experience.${point}`)}</Typography>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </Fade>
    </div>
  );
}

export default function Experience() {
  const { t } = useTranslation();
  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        {t('experience.title')}
      </Typography>
      {ROLES.map((role) => (
        <RoleCard key={role.title} {...role} />
      ))}
    </Stack>
  );
}
