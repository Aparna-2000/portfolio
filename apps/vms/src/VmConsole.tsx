import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { CreateVmForm } from './components/CreateVmForm';
import { NotificationBanner } from './components/NotificationBanner';
import { VmTable } from './components/VmTable';
import { useBanner } from './hooks/useBanner';
import { useVmMutations, useVms } from './hooks/useVms';

/** Container: connects data hooks to presentation components. */
export default function VmConsole() {
  const { t } = useTranslation('vms');
  const { data, isPending, isError, refetch } = useVms();
  const { create, remove, setStatus } = useVmMutations();

  const { banner, show, close } = useBanner();

  if (isPending) return <Skeleton variant="rounded" height={240} />;
  if (isError) {
    return (
      <Alert severity="error" action={<Button onClick={() => refetch()}>{t('retry')}</Button>}>
        {t('loadError')}
      </Alert>
    );
  }

  return (
    <Stack spacing={3}>
      <Typography variant="h4" component="h1">
        {t('title')}
      </Typography>
      {(create.isError || remove.isError || setStatus.isError) && (
        <Alert severity="error">{t('saveError')}</Alert>
      )}
      <CreateVmForm
        existing={data.map((vm) => vm.name)}
        busy={create.isPending}
        onCreate={(vm, reset) =>
          create.mutate(vm, {
            onSuccess: () => {
              reset();
              show('created', vm.name);
            },
          })
        }
      />
      {data.length === 0 ? (
        <Typography>{t('empty')}</Typography>
      ) : (
        <VmTable
          vms={data}
          onToggle={(vm) =>
            setStatus.mutate({ id: vm.id, status: vm.status === 'running' ? 'stopped' : 'running' })
          }
          onDelete={(vm) => remove.mutate(vm.id, { onSuccess: () => show('deleted', vm.name) })}
        />
      )}
      <NotificationBanner banner={banner} onClose={close} />
    </Stack>
  );
}
