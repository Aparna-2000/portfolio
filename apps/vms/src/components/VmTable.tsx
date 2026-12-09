import DeleteIcon from '@mui/icons-material/Delete';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StopIcon from '@mui/icons-material/Stop';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useTranslation } from 'react-i18next';
import type { Vm } from '../types';

interface Props {
  vms: Vm[];
  onToggle: (vm: Vm) => void;
  onDelete: (vm: Vm) => void;
}

const COLUMN_KEYS = ['name', 'size', 'status', 'actions'] as const;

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
          {vms.map((vm) => (
            <TableRow key={vm.id}>
              <TableCell>{vm.name}</TableCell>
              <TableCell>{t(`sizes.${vm.size}`)}</TableCell>
              <TableCell>
                <Chip
                  size="small"
                  color={vm.status === 'running' ? 'success' : 'default'}
                  label={t(vm.status)}
                />
              </TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>
                <IconButton
                  aria-label={t(vm.status === 'running' ? 'stop' : 'start', { name: vm.name })}
                  onClick={() => onToggle(vm)}
                >
                  {vm.status === 'running' ? <StopIcon /> : <PlayArrowIcon />}
                </IconButton>
                <IconButton aria-label={t('delete', { name: vm.name })} onClick={() => onDelete(vm)}>
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
