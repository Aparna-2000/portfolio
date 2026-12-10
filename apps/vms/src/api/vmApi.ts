import type { NewVm, Vm, VmStatus } from '../types';

// The only file that knows about URLs. UI and validation do not change if an endpoint does.
const url = (path: string) =>
  `${process.env.API_URL || new URL('.', document.baseURI).href.replace(/\/$/, '')}/api/vms${path}`;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url(path), { headers: { 'Content-Type': 'application/json' }, ...init });
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

export const vmApi = {
  list: () => request<Vm[]>(''),
  create: (vm: NewVm) => request<Vm>('', { method: 'POST', body: JSON.stringify(vm) }),
  setStatus: (id: number, status: VmStatus) =>
    request<Vm>(`/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) }),
  remove: (id: number) => request<void>(`/${id}`, { method: 'DELETE' }),
};
