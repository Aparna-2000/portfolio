import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { useTranslation } from 'react-i18next';
import { useVmForm } from '../hooks/useVmForm';
import { type NewVm, VM_SIZES, type VmSize } from '../types';

interface Props {
  existing: string[];
  busy: boolean;
  onCreate: (vm: NewVm, reset: () => void) => void;
}

export function CreateVmForm({ existing, busy, onCreate }: Props) {
  const { t } = useTranslation('vms');
  const { name, setName, size, setSize, error, submit } = useVmForm(existing, onCreate);

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={submit}
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ alignItems: 'flex-start' }}
    >
      <TextField
        label={t('name')}
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={Boolean(error)}
        helperText={error ? t(`validation.${error}`) : ' '}
        sx={{ flex: 1, width: '100%' }}
      />
      <TextField
        select
        label={t('size')}
        value={size}
        onChange={(event) => setSize(event.target.value as VmSize)}
        sx={{ minWidth: 140 }}
      >
        {VM_SIZES.map((option) => (
          <MenuItem key={option} value={option}>
            {t(`sizes.${option}`)}
          </MenuItem>
        ))}
      </TextField>
      <Button type="submit" variant="contained" disabled={busy} sx={{ height: 56 }}>
        {t('create')}
      </Button>
    </Stack>
  );
}
