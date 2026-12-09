import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { vmApi } from '../api/vmApi';
import type { Vm, VmStatus } from '../types';

const STALE_TIME_MS = 30_000;

export const vmsQuery = queryOptions({ queryKey: ['vms'], queryFn: vmApi.list, staleTime: STALE_TIME_MS });

export const useVms = () => useQuery(vmsQuery);

export function useVmMutations() {
  const client = useQueryClient();
  const invalidate = () => client.invalidateQueries({ queryKey: vmsQuery.queryKey });

  const create = useMutation({ mutationFn: vmApi.create, onSuccess: invalidate });
  const remove = useMutation({ mutationFn: vmApi.remove, onSuccess: invalidate });

  // Optimistic update: change the screen first, roll back if the server rejects it.
  const setStatus = useMutation({
    mutationFn: ({ id, status }: { id: number; status: VmStatus }) => vmApi.setStatus(id, status),
    onMutate: async ({ id, status }) => {
      await client.cancelQueries({ queryKey: vmsQuery.queryKey });
      const previous = client.getQueryData<Vm[]>(vmsQuery.queryKey);
      client.setQueryData<Vm[]>(vmsQuery.queryKey, (list) =>
        list?.map((vm) => (vm.id === id ? { ...vm, status } : vm)),
      );
      return { previous };
    },
    onError: (_error, _vars, context) => client.setQueryData(vmsQuery.queryKey, context?.previous),
    onSettled: invalidate,
  });

  return { create, remove, setStatus };
}
