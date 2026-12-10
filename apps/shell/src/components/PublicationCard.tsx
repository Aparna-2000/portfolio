import ArticleIcon from '@mui/icons-material/Article';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { ACCENT_GRADIENT } from '../theme';
import { IconBadge } from './IconBadge';

export const PUBLICATION_URL = 'https://ieeexplore.ieee.org/document/9753832';

export function PublicationCard() {
  const { t } = useTranslation();
  return (
    // The outer box paints the gradient border around the highlighted card.
    <Box sx={{ p: '2px', borderRadius: '12px', background: ACCENT_GRADIENT }}>
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={3}
        sx={{
          p: 3,
          borderRadius: '10px',
          bgcolor: 'background.paper',
          alignItems: { xs: 'flex-start', md: 'center' },
        }}
      >
        <IconBadge size={64}>
          <ArticleIcon />
        </IconBadge>
        <Box sx={{ flex: 1 }}>
          <Typography
            color="primary"
            sx={{ fontWeight: 800, fontSize: '1.75rem', letterSpacing: 2, lineHeight: 1.3 }}
          >
            {t('education.publicationLabel')}
          </Typography>
          <Typography variant="h6" component="h3">
            {t('education.publication')}
          </Typography>
        </Box>
        <Button
          variant="contained"
          href={PUBLICATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          endIcon={<OpenInNewIcon />}
          sx={{ flexShrink: 0 }}
        >
          {t('education.publicationLink')}
        </Button>
      </Stack>
    </Box>
  );
}
