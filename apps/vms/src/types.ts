// Real processor names are the same in every language, so they are not translated.
export const CPU_PROFILES = {
  xeon: { model: 'Intel Xeon Platinum 8480+', arch: 'x86-64' },
  epyc: { model: 'AMD EPYC 9654', arch: 'x86-64' },
  altra: { model: 'Ampere Altra Q80-30', arch: 'ARM64' },
} as const;
export type VmCpu = keyof typeof CPU_PROFILES;
export const VM_CPUS = Object.keys(CPU_PROFILES) as VmCpu[];

export const SIZE_SPECS = {
  small: { vcpu: 2, memory: 4 },
  medium: { vcpu: 4, memory: 8 },
  large: { vcpu: 8, memory: 16 },
} as const;
export type VmSize = keyof typeof SIZE_SPECS;
export const VM_SIZES = Object.keys(SIZE_SPECS) as VmSize[];

export type VmStatus = 'running' | 'stopped';
// Shown while a change is in progress. The server only stores the settled states.
export type VmTransition = 'starting' | 'stopping';
export interface Vm {
  id: number;
  name: string;
  cpu: VmCpu;
  size: VmSize;
  status: VmStatus | VmTransition;
}
export type NewVm = Pick<Vm, 'name' | 'cpu' | 'size'>;
