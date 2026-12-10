import Alert from '@mui/material/Alert';
import { keyframes } from '@mui/material/styles';
import { useVmText } from '@portfolio/i18n/useVmText';
import type { BannerKind, BannerMessage } from '../hooks/useBanner';

// Green confirms something was added, red warns that something was removed.
// Both keep white text readable in the light and dark themes.
const BANNER_STYLES: Record<BannerKind, { severity: 'success' | 'error'; color: string }> = {
  created: { severity: 'success', color: '#2e7d32' },
  deleted: { severity: 'error', color: '#d32f2f' },
};

const slideUp = keyframes`from { transform: translateY(100%); }`;

interface Props {
  banner: BannerMessage | null;
  onClose: () => void;
}

/** Strip pinned to the bottom edge. It stays until the user dismisses it. */
export function NotificationBanner({ banner, onClose }: Props) {
  const text = useVmText();
  if (!banner) return null;
  const { severity, color } = BANNER_STYLES[banner.kind];

  return (
    <Alert
      variant="filled"
      square
      severity={severity}
      onClose={onClose}
      sx={{
        position: 'fixed',
        animation: `${slideUp} 0.3s ease-out`,
        // Centred: full width on phones, half on tablets, a quarter on large screens.
        width: { xs: '100%', sm: '50%', lg: '25%' },
        left: { xs: 0, sm: '25%', lg: '37.5%' },
        bottom: 0,
        zIndex: 'snackbar',
        justifyContent: 'center',
        bgcolor: color,
        color: '#fff',
      }}
    >
      {text.banner(banner.kind, banner.name)}
    </Alert>
  );
}
