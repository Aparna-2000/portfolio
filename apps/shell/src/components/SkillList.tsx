import BugReportIcon from '@mui/icons-material/BugReport';
import BuildIcon from '@mui/icons-material/Build';
import CodeIcon from '@mui/icons-material/Code';
import SecurityIcon from '@mui/icons-material/Security';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useSelection } from '../hooks/useSelection';
import { IconBadge } from './IconBadge';
import { Reveal } from './Reveal';

// Product names are the same in every language. Entries starting with "skills." are translated.
const SKILL_GROUPS = [
  {
    id: 'languages',
    Icon: CodeIcon,
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS', 'Core Java'],
  },
  {
    id: 'frontend',
    Icon: WebIcon,
    items: [
      'React',
      'Redux',
      'React Query',
      'Material UI',
      'Webpack',
      'skills.microFrontends',
      'skills.components',
      'skills.localisation',
      'skills.crossBrowser',
    ],
  },
  { id: 'testing', Icon: BugReportIcon, items: ['Jest', 'Cypress'] },
  { id: 'backend', Icon: StorageIcon, items: ['Node.js', 'Flask', 'FastAPI', 'MySQL', 'REST APIs'] },
  {
    id: 'devops',
    Icon: BuildIcon,
    items: ['Docker', 'Jenkins', 'Nginx', 'Git', 'Postman', 'Figma', 'Jira', 'Confluence'],
  },
  {
    id: 'security',
    Icon: SecurityIcon,
    items: ['skills.cryptography', 'skills.network', 'skills.cloud', 'skills.pentest', 'skills.forensics'],
  },
];

export function SkillList() {
  const { t } = useTranslation();
  const { isSelected, toggle } = useSelection();
  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
        {t('skills.title')}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
        }}
      >
        {SKILL_GROUPS.map((group) => (
          <Reveal key={group.id}>
            <Card variant="outlined" sx={{ height: '100%' }}>
              <CardContent>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
                  <IconBadge>
                    <group.Icon />
                  </IconBadge>
                  <Typography variant="h6" component="h3">
                    {t(`skills.${group.id}`)}
                  </Typography>
                </Stack>
                <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
                  {group.items.map((item) => (
                    <Chip
                      key={item}
                      size="small"
                      label={item.startsWith('skills.') ? t(item) : item}
                      color={isSelected(item) ? 'primary' : 'default'}
                      aria-pressed={isSelected(item)}
                      onClick={() => toggle(item)}
                    />
                  ))}
                </Stack>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </Box>
    </Stack>
  );
}
