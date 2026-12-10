import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { vmApi } from '../api/vmApi';
import type { Vm, VmStatus } from '../types';

const STALE_TIME_MS = 30_000;
const STATUS_KEY = ['vm-status'];

export const vmsQuery = queryOptions({ queryKey: ['vms'], queryFn: vmApi.list, staleTime: STALE_TIME_MS });

export const useVms = () => useQuery(vmsQuery);

export function useVmMutations() {
  const client = useQueryClient();
  const invalidate = () => client.invalidateQueries({ queryKey: vmsQuery.queryKey });

  const create = useMutation({ mutationFn: vmApi.create, onSuccess: invalidate });
  const remove = useMutation({ mutationFn: vmApi.remove, onSuccess: invalidate });

  const patch = (id: number, status: Vm['status']) =>
    client.setQueryData<Vm[]>(vmsQuery.queryKey, (list) =>
      list?.map((vm) => (vm.id === id ? { ...vm, status } : vm)),
    );

  // Optimistic update: show the transition at once, then settle or roll back that one machine.
  const setStatus = useMutation({
    mutationKey: STATUS_KEY,
    mutationFn: ({ id, status }: { id: number; status: VmStatus }) => vmApi.setStatus(id, status),
    onMutate: async ({ id, status }) => {
      await client.cancelQueries({ queryKey: vmsQuery.queryKey });
      const previous = client.getQueryData<Vm[]>(vmsQuery.queryKey)?.find((vm) => vm.id === id)?.status;
      patch(id, status === 'running' ? 'starting' : 'stopping');
      return { previous };
    },
    onSuccess: (vm) => patch(vm.id, vm.status),
    onError: (_error, { id }, context) => context?.previous && patch(id, context.previous),
    // Refetch only after the last change, so other transitions are not overwritten midway.
    onSettled: () => (client.isMutating({ mutationKey: STATUS_KEY }) === 1 ? invalidate() : undefined),
  });

  return { create, remove, setStatus };
}
