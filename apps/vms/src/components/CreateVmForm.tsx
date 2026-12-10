import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { useVmText } from '@portfolio/i18n/useVmText';
import { useVmForm } from '../hooks/useVmForm';
import { CPU_PROFILES, type NewVm, SIZE_SPECS, VM_CPUS, VM_SIZES, type VmCpu, type VmSize } from '../types';

interface Props {
  existing: string[];
  busy: boolean;
  onCreate: (vm: NewVm, reset: () => void) => void;
}

export function CreateVmForm({ existing, busy, onCreate }: Props) {
  const text = useVmText();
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
        label={text.NAME}
        value={name}
        onChange={(event) => setName(event.target.value)}
        error={Boolean(error)}
        helperText={error ? text.validation(error) : ' '}
        sx={{ flex: 1, width: '100%' }}
      />
      <TextField
        select
        label={text.PROCESSOR}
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
        label={text.SIZE}
        value={size}
        onChange={(event) => setSize(event.target.value as VmSize)}
        sx={{ width: { xs: '100%', md: 280 } }}
      >
        {VM_SIZES.map((option) => (
          <MenuItem key={option} value={option}>
            {text.sizeSpec(option, SIZE_SPECS[option])}
          </MenuItem>
        ))}
      </TextField>
      <Button type="submit" variant="contained" disabled={busy} sx={{ height: 56 }}>
        {text.CREATE}
      </Button>
    </Stack>
  );
}
