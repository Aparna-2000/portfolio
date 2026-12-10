import { createTheme, type PaletteMode } from '@mui/material/styles';

export const ACCENT_GRADIENT = 'linear-gradient(90deg, #14b8a6, #f59e0b)';

export const createAppTheme = (mode: PaletteMode) => {
  const isDark = mode === 'dark';
  return createTheme({
    palette: {
      mode,
      primary: { main: isDark ? '#2dd4bf' : '#0f766e' },
      background: isDark
        ? { default: '#0b1220', paper: '#121c2e' }
        : { default: '#f7f8f5', paper: '#ffffff' },
    },
    shape: { borderRadius: 12 },
    // Text sizes and weights are set once here. Screens only state what differs.
    typography: {
      h1: {
        fontSize: '3.25rem',
        fontWeight: 900,
        lineHeight: 1.05,
        '@media (min-width:900px)': { fontSize: '5.5rem' },
      },
      h4: { fontWeight: 700 },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 600 },
      subtitle1: { fontWeight: 700 },
      overline: { fontSize: '1.75rem', fontWeight: 800, letterSpacing: 2, lineHeight: 1.3 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: { scrollBehavior: 'smooth' },
          body: { transition: 'background-color 0.3s, color 0.3s' },
          // One switch for people who ask their device for less motion.
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': {
              animation: 'none !important',
              transition: 'none !important',
              scrollBehavior: 'auto !important',
            },
          },
        },
      },
      // Cards lift gently under the pointer.
      MuiPaper: {
        styleOverrides: {
          outlined: {
            transition: 'transform 0.25s ease, border-color 0.25s ease',
            '&:hover': {
              transform: 'translateY(-4px)',
              borderColor: isDark ? '#2dd4bf' : '#0f766e',
            },
          },
        },
      },
    },
  });
};
