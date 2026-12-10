import CloudIcon from '@mui/icons-material/Cloud';
import HomeIcon from '@mui/icons-material/Home';
import WorkIcon from '@mui/icons-material/Work';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import type { PaletteMode } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import { LanguageSwitch } from './LanguageSwitch';

interface Props {
  mode: PaletteMode;
  onToggleMode: () => void;
}

export function Header({ mode, onToggleMode }: Props) {
  const { t } = useTranslation();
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
        <Button color="inherit" component={NavLink} to="/" startIcon={<HomeIcon />}>
          {t('nav.home')}
        </Button>
        <Button color="inherit" component={NavLink} to="/experience" startIcon={<WorkIcon />}>
          {t('nav.experience')}
        </Button>
        <Button
          color="inherit"
          component={NavLink}
          to="/console"
          startIcon={<CloudIcon />}
          onMouseEnter={prefetch}
          onFocus={prefetch}
        >
          {t('nav.console')}
        </Button>
        <IconButton color="inherit" aria-label={t('nav.theme')} onClick={onToggleMode} sx={{ ml: 'auto' }}>
          {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
        <LanguageSwitch />
      </Toolbar>
    </AppBar>
  );
}
