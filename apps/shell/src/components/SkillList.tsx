import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { useSelection } from '../hooks/useSelection';

// A short list on purpose. Entries starting with "skills." are translated.
const SKILL_GROUPS = [
  {
    id: 'core',
    items: [
      'React',
      'TypeScript',
      'React Query',
      'Redux',
      'skills.microFrontends',
      'Jest',
      'Cypress',
      'Python',
      'FastAPI',
      'MySQL',
    ],
  },
  { id: 'security', items: ['skills.cryptography', 'skills.network', 'skills.cloud'] },
];

export function SkillList() {
  const { t } = useTranslation();
  const { isSelected, toggle } = useSelection();

  return (
    <Stack component="section" spacing={3}>
      <Typography variant="h4" component="h2" sx={{ fontWeight: 700 }}>
        {t('skills.title')}
      </Typography>
      {SKILL_GROUPS.map((group) => (
        <Stack key={group.id} spacing={1.5}>
          <Typography variant="h6" component="h3">
            {t(`skills.${group.id}`)}
          </Typography>
          <Stack direction="row" useFlexGap spacing={1} sx={{ flexWrap: 'wrap' }}>
            {group.items.map((item) => (
              <Chip
                key={item}
                label={item.startsWith('skills.') ? t(item) : item}
                color={isSelected(item) ? 'primary' : 'default'}
                aria-pressed={isSelected(item)}
                onClick={() => toggle(item)}
              />
            ))}
          </Stack>
        </Stack>
      ))}
    </Stack>
  );
}
