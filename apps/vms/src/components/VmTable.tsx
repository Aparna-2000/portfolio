import DeleteIcon from '@mui/icons-material/Delete';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StopIcon from '@mui/icons-material/Stop';
import Chip from '@mui/material/Chip';
import CircularProgress from '@mui/material/CircularProgress';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { useTranslation } from 'react-i18next';
import { CPU_PROFILES, SIZE_SPECS, type Vm } from '../types';

// Green when running, amber while changing, grey when stopped.
const STATUS_COLORS = {
  running: 'success',
  starting: 'warning',
  stopping: 'warning',
  stopped: 'default',
} as const;

interface Props {
  vms: Vm[];
  onToggle: (vm: Vm) => void;
  onDelete: (vm: Vm) => void;
}

const COLUMN_KEYS = ['name', 'cpu', 'size', 'status', 'actions'] as const;

/** Presentation only: receives data and reports events. */
export function VmTable({ vms, onToggle, onDelete }: Props) {
  const { t } = useTranslation('vms');
  return (
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            {COLUMN_KEYS.map((key) => (
              <TableCell key={key}>{t(key)}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {vms.map((vm) => {
            const busy = vm.status === 'starting' || vm.status === 'stopping';
            const isOn = vm.status === 'running' || vm.status === 'stopping';
            return (
              <TableRow key={vm.id}>
                <TableCell>{vm.name}</TableCell>
                <TableCell>
                  {CPU_PROFILES[vm.cpu].model}
                  <Typography variant="caption" color="text.secondary" component="div">
                    {CPU_PROFILES[vm.cpu].arch}
                  </Typography>
                </TableCell>
                <TableCell>
                  {t('sizeSpec', { label: t(`sizes.${vm.size}`), ...SIZE_SPECS[vm.size] })}
                </TableCell>
                <TableCell>
                  <Chip
                    size="small"
                    color={STATUS_COLORS[vm.status]}
                    icon={busy ? <CircularProgress size={12} color="inherit" /> : undefined}
                    label={t(vm.status)}
                  />
                </TableCell>
                <TableCell sx={{ whiteSpace: 'nowrap' }}>
                  <IconButton
                    aria-label={t(isOn ? 'stop' : 'start', { name: vm.name })}
                    disabled={busy}
                    onClick={() => onToggle(vm)}
                  >
                    {isOn ? <StopIcon /> : <PlayArrowIcon />}
                  </IconButton>
                  <IconButton
                    disabled={busy}
                    aria-label={t('delete', { name: vm.name })}
                    onClick={() => onDelete(vm)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
