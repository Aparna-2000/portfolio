import { initI18n } from '@portfolio/i18n';
import { handlers } from '@portfolio/mocks';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { setupWorker } from 'msw/browser';
import { createRoot } from 'react-dom/client';
import VmConsole from './VmConsole';

// Lets the remote run and be developed on its own.
async function start() {
  if (!process.env.API_URL) {
    await setupWorker(...handlers).start({
      serviceWorker: { url: './mockServiceWorker.js' },
      onUnhandledRequest: 'bypass',
    });
  }
  await initI18n();
  createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={new QueryClient()}>
      <VmConsole />
    </QueryClientProvider>,
  );
}
void start();
