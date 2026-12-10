import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import type { PaletteMode } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import { useQueryClient } from '@tanstack/react-query';
import { useText } from '@portfolio/i18n/useText';
import { NavLink } from 'react-router-dom';
import { LanguageSwitch } from './LanguageSwitch';

interface Props {
  mode: PaletteMode;
  onToggleMode: () => void;
}

export function Header({ mode, onToggleMode }: Props) {
  const text = useText();
  const client = useQueryClient();

  // Download the remote and its data on hover, before the click.
  const prefetch = () => {
    import('vms/prefetch').then((m) => m.prefetchVms(client)).catch(() => undefined);
  };

  return (
    <AppBar
      position="sticky"
      color="default"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default', backgroundImage: 'none' }}
    >
      <Toolbar component="nav" sx={{ gap: 1, flexWrap: 'wrap' }}>
        <Button color="inherit" component={NavLink} to="/">
          {text.NAV_HOME}
        </Button>
        <Button color="inherit" component={NavLink} to="/experience">
          {text.NAV_EXPERIENCE}
        </Button>
        <Button color="inherit" component={NavLink} to="/console" onMouseEnter={prefetch} onFocus={prefetch}>
          {text.NAV_CONSOLE}
        </Button>
        <IconButton color="inherit" aria-label={text.NAV_THEME} onClick={onToggleMode} sx={{ ml: 'auto' }}>
          {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
        <LanguageSwitch />
      </Toolbar>
    </AppBar>
  );
}
