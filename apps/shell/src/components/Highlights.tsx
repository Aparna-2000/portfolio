import CloudIcon from '@mui/icons-material/Cloud';
import LayersIcon from '@mui/icons-material/Layers';
import SecurityIcon from '@mui/icons-material/Security';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';

const HIGHLIGHTS = [
  { id: 'services', Graphic: CloudIcon },
  { id: 'stack', Graphic: LayersIcon },
  { id: 'security', Graphic: SecurityIcon },
];

export function Highlights() {
  const { t } = useTranslation();
  return (
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
      {HIGHLIGHTS.map((item) => (
        <Paper key={item.id} variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
          <item.Graphic color="primary" sx={{ fontSize: 44 }} />
          <Typography variant="h5" component="p" sx={{ fontWeight: 800 }}>
            {t(`highlights.${item.id}`)}
          </Typography>
          <Typography color="text.secondary">{t(`highlights.${item.id}Detail`)}</Typography>
        </Paper>
      ))}
    </Box>
  );
}
