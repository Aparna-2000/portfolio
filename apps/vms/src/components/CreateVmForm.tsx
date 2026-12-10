import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { useTranslation } from 'react-i18next';
import { useVmForm } from '../hooks/useVmForm';
import { CPU_PROFILES, type NewVm, SIZE_SPECS, VM_CPUS, VM_SIZES, type VmCpu, type VmSize } from '../types';

interface Props {
  existing: string[];
  busy: boolean;
  onCreate: (vm: NewVm, reset: () => void) => void;
}

export function CreateVmForm({ existing, busy, onCreate }: Props) {
  const { t } = useTranslation('vms');
  const { name, setName, cpu, setCpu, size, setSize, error, submit } = useVmForm(existing, onCreate);

  return (
    <Stack
      component="form"
      noValidate
      onSubmit={submit}
      direction={{ xs: 'column', md: 'row' }}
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
        label={t('cpu')}
        value={cpu}
        onChange={(event) => setCpu(event.target.value as VmCpu)}
        sx={{ width: { xs: '100%', md: 320 } }}
      >
        {VM_CPUS.map((option) => (
          <MenuItem key={option} value={option}>
            {`${CPU_PROFILES[option].model} (${CPU_PROFILES[option].arch})`}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        select
        label={t('size')}
        value={size}
        onChange={(event) => setSize(event.target.value as VmSize)}
        sx={{ width: { xs: '100%', md: 280 } }}
      >
        {VM_SIZES.map((option) => (
          <MenuItem key={option} value={option}>
            {t('sizeSpec', { label: t(`sizes.${option}`), ...SIZE_SPECS[option] })}
          </MenuItem>
        ))}
      </TextField>
      <Button type="submit" variant="contained" disabled={busy} sx={{ height: 56 }}>
        {t('create')}
      </Button>
    </Stack>
  );
}
