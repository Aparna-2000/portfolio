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
import { useText } from '@portfolio/i18n/useText';
import { useSelection } from '../hooks/useSelection';
import { IconBadge } from './IconBadge';

// Product names are the same in every language. Entries starting with "SKILLS." are translated.
const SKILL_GROUPS = [
  {
    id: 'LANGUAGES',
    Graphic: CodeIcon,
    items: ['JavaScript (ES6+)', 'TypeScript', 'Python', 'SQL', 'HTML', 'CSS', 'Core Java'],
  },
  {
    id: 'FRONTEND',
    Graphic: WebIcon,
    items: [
      'React',
      'Redux',
      'React Query',
      'Material UI',
      'Webpack',
      'SKILLS.MICRO_FRONTENDS',
      'SKILLS.COMPONENTS',
      'SKILLS.LOCALISATION',
      'SKILLS.CROSS_BROWSER',
    ],
  },
  { id: 'TESTING', Graphic: BugReportIcon, items: ['Jest', 'Cypress'] },
  { id: 'BACKEND', Graphic: StorageIcon, items: ['Node.js', 'Flask', 'FastAPI', 'MySQL', 'REST APIs'] },
  {
    id: 'DEVOPS',
    Graphic: BuildIcon,
    items: ['Docker', 'Jenkins', 'Nginx', 'Git', 'Postman', 'Figma', 'Jira', 'Confluence'],
  },
  {
    id: 'SECURITY',
    Graphic: SecurityIcon,
    items: ['SKILLS.CRYPTOGRAPHY', 'SKILLS.NETWORK', 'SKILLS.CLOUD', 'SKILLS.PENTEST', 'SKILLS.FORENSICS'],
  },
];

export function SkillList() {
  const text = useText();
  const { isSelected, toggle } = useSelection();

  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2">
        {text.SKILLS}
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gap: 2,
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' },
        }}
      >
        {SKILL_GROUPS.map((group) => (
          <Card key={group.id} variant="outlined">
            <CardContent>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
                <IconBadge>
                  <group.Graphic />
                </IconBadge>
                <Typography variant="h6" component="h3">
                  {text.skillGroup(group.id)}
                </Typography>
              </Stack>
              <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
                {group.items.map((item) => (
                  <Chip
                    key={item}
                    size="small"
                    label={text.skill(item)}
                    color={isSelected(item) ? 'primary' : 'default'}
                    aria-pressed={isSelected(item)}
                    onClick={() => toggle(item)}
                    sx={{
                      transition: 'background-color .2s, color .2s',
                      '&.MuiChip-clickable:hover': { bgcolor: 'warning.main', color: '#0b1220' },
                    }}
                  />
                ))}
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Stack>
  );
}
