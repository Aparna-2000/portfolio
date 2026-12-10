import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

/** Slides content in when it first scrolls into view. Respects reduced motion settings. */
export function Reveal({ children }: { children: ReactNode }) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <Box
      ref={ref}
      sx={{
        height: '100%',
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(24px)',
        transition: 'opacity .6s, transform .6s',
        '@media (prefers-reduced-motion: reduce)': { transition: 'none', transform: 'none' },
      }}
    >
      {children}
    </Box>
  );
}
