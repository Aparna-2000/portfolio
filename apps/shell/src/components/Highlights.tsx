import CloudIcon from '@mui/icons-material/Cloud';
import LayersIcon from '@mui/icons-material/Layers';
import SecurityIcon from '@mui/icons-material/Security';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { useText } from '@portfolio/i18n/useText';

const HIGHLIGHTS = [
  { id: 'SERVICES', Graphic: CloudIcon },
  { id: 'STACK', Graphic: LayersIcon },
  { id: 'SECURITY', Graphic: SecurityIcon },
];

export function Highlights() {
  const text = useText();
  return (
    <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
      {HIGHLIGHTS.map((item) => (
        <Paper key={item.id} variant="outlined" sx={{ p: 3, textAlign: 'center' }}>
          <item.Graphic color="primary" sx={{ fontSize: 44 }} />
          <Typography variant="h5" component="p" sx={{ fontWeight: 800 }}>
            {text.highlight(item.id)}
          </Typography>
          <Typography color="text.secondary">{text.highlightDetail(item.id)}</Typography>
        </Paper>
      ))}
    </Box>
  );
}
