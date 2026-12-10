import type { PaletteMode } from '@mui/material/styles';
import { useState } from 'react';

const STORAGE_KEY = 'color-mode';

// Storage can be blocked (private windows), so every access is guarded.
const readMode = (): PaletteMode => {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
};

export function useColorMode() {
  const [mode, setMode] = useState<PaletteMode>(readMode);

  const toggleMode = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice then lasts only for this visit.
    }
  };

  return { mode, toggleMode };
}
