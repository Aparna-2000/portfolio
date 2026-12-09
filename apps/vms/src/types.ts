export const VM_SIZES = ['small', 'medium', 'large'] as const;
export type VmSize = (typeof VM_SIZES)[number];
export type VmStatus = 'running' | 'stopped';
export interface Vm {
  id: number;
  name: string;
  size: VmSize;
  status: VmStatus;
}
export type NewVm = Pick<Vm, 'name' | 'size'>;
