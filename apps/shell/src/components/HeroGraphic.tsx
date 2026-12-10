import Box from '@mui/material/Box';

const NODES = [
  [70, 80],
  [330, 70],
  [60, 250],
  [340, 260],
  [200, 320],
];

/** Original artwork: a cloud connected to services, with a shield at its centre. */
export function HeroGraphic() {
  return (
    <Box sx={{ color: 'primary.main', width: '100%', maxWidth: 440, mx: 'auto' }}>
      <svg viewBox="0 0 400 360" width="100%" aria-hidden="true">
        <circle cx="200" cy="175" r="150" fill="currentColor" opacity="0.06" />
        <circle cx="200" cy="175" r="105" fill="currentColor" opacity="0.08" />
        <g stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" opacity="0.7">
          {NODES.map(([x, y]) => (
            <line key={`${x}-${y}`} x1="200" y1="175" x2={x} y2={y} />
          ))}
        </g>
        {NODES.map(([x, y], index) => (
          <g key={`${x}-${y}`}>
            <rect x={(x ?? 0) - 28} y={(y ?? 0) - 22} width="56" height="44" rx="10" fill="currentColor" />
            <circle cx={(x ?? 0) - 14} cy={y} r="4" fill="#f59e0b" />
            <rect
              x={(x ?? 0) - 4}
              y={(y ?? 0) - 7}
              width={index % 2 ? 22 : 18}
              height="4"
              rx="2"
              fill="#0b1220"
            />
            <rect
              x={(x ?? 0) - 4}
              y={(y ?? 0) + 3}
              width={index % 2 ? 14 : 20}
              height="4"
              rx="2"
              fill="#0b1220"
            />
          </g>
        ))}
        <path
          d="M140 215 a45 45 0 0 1 5 -89 a60 60 0 0 1 112 8 a42 42 0 0 1 -3 81 Z"
          fill="#f59e0b"
          opacity="0.95"
        />
        <path d="M200 142 l30 11 v22 c0 19 -13 32 -30 38 c-17 -6 -30 -19 -30 -38 v-22 Z" fill="#0b1220" />
        <path
          d="M187 176 l10 10 l18 -20"
          fill="none"
          stroke="#2dd4bf"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Box>
  );
}
