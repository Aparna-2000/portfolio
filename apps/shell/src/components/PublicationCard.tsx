import ArticleIcon from '@mui/icons-material/Article';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useText } from '@portfolio/i18n/useText';
import { IconBadge } from './IconBadge';

export const PUBLICATION_URL = 'https://ieeexplore.ieee.org/document/9753832';

export function PublicationCard() {
  const text = useText();
  return (
    <Stack
      direction={{ xs: 'column', md: 'row' }}
      spacing={3}
      sx={{
        p: 3,
        border: 1,
        borderColor: 'divider',
        borderRadius: '12px',
        bgcolor: 'background.paper',
        alignItems: { xs: 'flex-start', md: 'center' },
      }}
    >
      <IconBadge size={64}>
        <ArticleIcon />
      </IconBadge>
      <Box sx={{ flex: 1 }}>
        <Typography variant="overline" component="p" color="primary">
          {text.PUBLICATION_PUBLISHER}
        </Typography>
        <Typography variant="h6" component="h3">
          {text.PUBLICATION_NAME}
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
        {text.PUBLICATION_LINK}
      </Button>
    </Stack>
  );
}
