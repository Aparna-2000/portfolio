import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const NODES: ReadonlyArray<readonly [x: number, y: number]> = [
  [70, 80],
  [330, 70],
  [60, 250],
  [340, 260],
  [200, 320],
];

const flow = keyframes`to { stroke-dashoffset: -24; }`;
const float = keyframes`50% { transform: translateY(-8px); }`;
const pulse = keyframes`50% { transform: scale(1.07); }`;
const draw = keyframes`0% { stroke-dashoffset: 60; } 30%, 100% { stroke-dashoffset: 0; }`;

// CSS only, so no animation library is downloaded. The theme stops it for reduced motion.
const ANIMATION = {
  '& .link': { animation: `${flow} 1s linear infinite` },
  '& .float': { animation: `${float} 4s ease-in-out infinite` },
  '& .ring': { transformOrigin: '200px 175px', animation: `${pulse} 4s ease-in-out infinite` },
  '& .tick': { strokeDasharray: 60, animation: `${draw} 4s ease-out infinite` },
};

/** Original artwork: services sending data to a protected cloud. */
export function HeroGraphic() {
  return (
    <Box sx={{ color: 'primary.main', width: '100%', maxWidth: 440, mx: 'auto', ...ANIMATION }}>
      <svg viewBox="0 0 400 360" width="100%" aria-hidden="true">
        <circle className="ring" cx="200" cy="175" r="150" fill="currentColor" opacity="0.06" />
        <circle className="ring" cx="200" cy="175" r="105" fill="currentColor" opacity="0.08" />
        <g stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" opacity="0.7">
          {NODES.map(([x, y]) => (
            <line className="link" key={`${x}-${y}`} x1={x} y1={y} x2="200" y2="175" />
          ))}
        </g>
        {NODES.map(([x, y], index) => (
          <g className="float" key={`${x}-${y}`} style={{ animationDelay: `${index * -0.8}s` }}>
            <rect x={x - 28} y={y - 22} width="56" height="44" rx="10" fill="currentColor" />
            <circle cx={x - 14} cy={y} r="4" fill="#f59e0b" />
            <rect x={x - 4} y={y - 7} width={index % 2 ? 22 : 18} height="4" rx="2" fill="#0b1220" />
            <rect x={x - 4} y={y + 3} width={index % 2 ? 14 : 20} height="4" rx="2" fill="#0b1220" />
          </g>
        ))}
        <g className="float">
          <path
            d="M140 215 a45 45 0 0 1 5 -89 a60 60 0 0 1 112 8 a42 42 0 0 1 -3 81 Z"
            fill="#f59e0b"
            opacity="0.95"
          />
          <path d="M200 142 l30 11 v22 c0 19 -13 32 -30 38 c-17 -6 -30 -19 -30 -38 v-22 Z" fill="#0b1220" />
          <path
            className="tick"
            d="M187 176 l10 10 l18 -20"
            fill="none"
            stroke="#2dd4bf"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </Box>
  );
}
