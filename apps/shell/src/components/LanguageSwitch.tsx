import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useTranslation } from 'react-i18next';

// Names are shown in English in both languages, so a visitor can always find them.
const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'ja', label: 'Japanese' },
];

export function LanguageSwitch() {
  const { t, i18n } = useTranslation();

  return (
    <ToggleButtonGroup
      exclusive
      size="small"
      color="primary"
      aria-label={t('nav.language')}
      value={i18n.language}
      // MUI sends null when the active button is clicked again; keep the current language then.
      onChange={(_event, code: string | null) => code && i18n.changeLanguage(code)}
    >
      {LANGUAGES.map(({ code, label }) => (
        <ToggleButton
          key={code}
          value={code}
          lang="en"
          sx={{
            px: 2,
            textTransform: 'none',
            '&.Mui-selected, &.Mui-selected:hover': {
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
            },
          }}
        >
          {label}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
