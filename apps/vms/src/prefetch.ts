import type { QueryClient } from '@tanstack/react-query';
import { vmsQuery } from './hooks/useVms';

export const prefetchVms = (client: QueryClient) => client.prefetchQuery(vmsQuery);
