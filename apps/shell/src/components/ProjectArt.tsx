import Box from '@mui/material/Box';
import { useTheme } from '@mui/material/styles';
import { type ReactNode, useId } from 'react';

const SCENES: Record<string, ReactNode> = {
  // Server racks
  console: (
    <>
      {[130, 175, 220].map((x, column) => (
        <g key={x}>
          <rect x={x} y={25 + column * 6} width="35" height={90 - column * 6} rx="5" />
          {[0, 1, 2].map((row) => (
            <circle key={row} cx={x + 9} cy={45 + column * 6 + row * 20} r="3" fill="currentColor" />
          ))}
        </g>
      ))}
    </>
  ),
  // Padlock
  session: (
    <>
      <path d="M175 62 V48 a25 25 0 0 1 50 0 V62" />
      <rect x="160" y="62" width="80" height="55" rx="10" />
      <circle cx="200" cy="84" r="7" fill="currentColor" />
      <path d="M200 90 V101" />
      <path d="M60 70 H140 M260 70 H340" strokeDasharray="4 8" />
    </>
  ),
  // Network with an alternate route
  iot: (
    <>
      <path d="M80 70 L160 35 L250 40 L320 70" />
      <path d="M80 70 L170 105 L260 100 L320 70" strokeDasharray="6 6" />
      {[
        [80, 70],
        [160, 35],
        [250, 40],
        [320, 70],
        [170, 105],
        [260, 100],
      ].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="currentColor" />
      ))}
    </>
  ),
  // Documents under a magnifying glass
  forensics: (
    <>
      <rect x="130" y="25" width="75" height="95" rx="6" />
      <path d="M143 48 H192 M143 64 H192 M143 80 H175" />
      <circle cx="225" cy="75" r="30" />
      <path d="M247 97 L275 122" strokeWidth="7" />
    </>
  ),
};

/** Original vector artwork: sharp at any size and only a few hundred bytes each. */
export function ProjectArt({ name }: { name: string }) {
  const theme = useTheme();
  const gradientId = useId();

  return (
    <Box sx={{ color: 'primary.main', lineHeight: 0, borderBottom: 1, borderColor: 'divider' }}>
      <svg
        viewBox="0 0 400 140"
        width="100%"
        height="140"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={theme.palette.primary.main} stopOpacity="0.25" />
            <stop offset="1" stopColor="#f59e0b" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <rect x="-400" width="1200" height="140" fill={`url(#${gradientId})`} />
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {SCENES[name]}
        </g>
      </svg>
    </Box>
  );
}
