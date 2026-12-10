import { initI18n } from '@portfolio/i18n';
import { installDemoApi } from '@portfolio/mocks/installDemoApi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import VmConsole from './VmConsole';

// Lets the remote run and be developed on its own.
async function start() {
  if (!process.env.API_URL) installDemoApi();
  await initI18n();
  createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={new QueryClient()}>
      <VmConsole />
    </QueryClientProvider>,
  );
}
void start();
