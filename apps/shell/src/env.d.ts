declare module 'vms/VmConsole' {
  const VmConsole: import('react').ComponentType;
  export default VmConsole;
}
declare module 'vms/prefetch' {
  export const prefetchVms: (client: import('@tanstack/react-query').QueryClient) => Promise<void>;
}
