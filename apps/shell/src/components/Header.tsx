import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Toolbar from '@mui/material/Toolbar';
import { useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';

export function Header() {
  const { t, i18n } = useTranslation();
  const client = useQueryClient();

  // Download the remote and its data on hover, before the click.
  const prefetch = () => {
    import('vms/prefetch').then((m) => m.prefetchVms(client)).catch(() => undefined);
  };

  return (
    <AppBar position="sticky">
      <Toolbar component="nav" sx={{ gap: 1, flexWrap: 'wrap' }}>
        <Button color="inherit" component={NavLink} to="/">
          {t('nav.home')}
        </Button>
        <Button color="inherit" component={NavLink} to="/experience">
          {t('nav.experience')}
        </Button>
        <Button color="inherit" component={NavLink} to="/console" onMouseEnter={prefetch} onFocus={prefetch}>
          {t('nav.console')}
        </Button>
        <Button
          color="inherit"
          variant="outlined"
          sx={{ ml: 'auto' }}
          onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'ja' : 'en')}
        >
          {t('nav.language')}
        </Button>
      </Toolbar>
    </AppBar>
  );
}
