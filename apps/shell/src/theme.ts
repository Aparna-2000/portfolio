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
    typography: { button: { textTransform: 'none', fontWeight: 600 } },
  });
};
