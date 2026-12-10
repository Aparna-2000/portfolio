import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { ACCENT_GRADIENT } from '../theme';

/** Decorative icon on the accent gradient. The text beside it carries the meaning. */
export function IconBadge({ children, size = 44 }: { children: ReactNode; size?: number }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: 3,
        display: 'grid',
        placeItems: 'center',
        background: ACCENT_GRADIENT,
        color: '#0b1220',
      }}
    >
      {children}
    </Box>
  );
}
