import { delay, http, HttpResponse } from 'msw';

// A real machine takes time to change state, so the demo waits too.
const STATE_CHANGE_MS = 1500;

type Vm = {
  id: number;
  name: string;
  cpu: 'xeon' | 'epyc' | 'altra';
  size: 'small' | 'medium' | 'large';
  status: 'running' | 'stopped';
};

const SEED_VMS: Vm[] = [
  { id: 1, name: 'web-frontend', cpu: 'epyc', size: 'small', status: 'running' },
  { id: 2, name: 'billing-worker', cpu: 'altra', size: 'medium', status: 'stopped' },
];
let vms = SEED_VMS.map((vm) => ({ ...vm }));
export const resetVms = () => {
  vms = SEED_VMS.map((vm) => ({ ...vm }));
};

/** Mirrors the contract of the FastAPI service in /backend. */
export const handlers = [
  http.get('*/api/vms', () => HttpResponse.json(vms)),
  http.post('*/api/vms', async ({ request }) => {
    const body = (await request.json()) as Pick<Vm, 'name' | 'cpu' | 'size'>;
    if (vms.some((vm) => vm.name === body.name)) return new HttpResponse(null, { status: 409 });
    const vm: Vm = { ...body, id: Math.max(0, ...vms.map((item) => item.id)) + 1, status: 'stopped' };
    vms = [...vms, vm];
    return HttpResponse.json(vm, { status: 201 });
  }),
  http.patch('*/api/vms/:id', async ({ params, request }) => {
    const body = (await request.json()) as Pick<Vm, 'status'>;
    await delay(STATE_CHANGE_MS);
    const found = vms.find((vm) => vm.id === Number(params.id));
    if (!found) return new HttpResponse(null, { status: 404 });
    vms = vms.map((vm) => (vm.id === found.id ? { ...vm, status: body.status } : vm));
    return HttpResponse.json({ ...found, status: body.status });
  }),
  http.delete('*/api/vms/:id', ({ params }) => {
    vms = vms.filter((vm) => vm.id !== Number(params.id));
    return new HttpResponse(null, { status: 204 });
  }),
];
