import CloudIcon from '@mui/icons-material/Cloud';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { IconBadge } from './IconBadge';
import { ACCENT_GRADIENT } from '../theme';

const LAYERS = ['shell', 'remote', 'api'] as const;
const LAYER_ICONS = { shell: <WebIcon />, remote: <CloudIcon />, api: <StorageIcon /> };

/** Shows how this site itself is put together. */
export function ArchitectureCard() {
  const { t } = useTranslation();
  return (
    <Paper variant="outlined" sx={{ p: 3, position: 'relative', overflow: 'hidden' }}>
      <Box sx={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: ACCENT_GRADIENT }} />
      <Typography variant="overline" color="text.secondary">
        {t('architecture.title')}
      </Typography>
      <Stack spacing={1} sx={{ mt: 1 }}>
        {LAYERS.map((layer, index) => (
          <Box key={layer}>
            {index > 0 && <Box sx={{ width: 2, height: 16, mx: 'auto', mb: 1, bgcolor: 'primary.main' }} />}
            <Paper
              variant="outlined"
              sx={{ p: 2, ml: index, mr: index, display: 'flex', gap: 2, alignItems: 'center' }}
            >
              <IconBadge>{LAYER_ICONS[layer]}</IconBadge>
              <Box>
                <Typography sx={{ fontWeight: 700 }} color="primary">
                  {t(`architecture.${layer}`)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {t(`architecture.${layer}Detail`)}
                </Typography>
              </Box>
            </Paper>
          </Box>
        ))}
      </Stack>
    </Paper>
  );
}
