import { initI18n } from '@portfolio/i18n';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Root } from './Root';

const queryClient = new QueryClient();

async function start() {
  // Without a real API the mock service worker answers requests, so hosting stays free.
  if (!process.env.API_URL) {
    const [{ setupWorker }, { handlers }] = await Promise.all([
      import('msw/browser'),
      import('@portfolio/mocks'),
    ]);
    await setupWorker(...handlers).start({
      serviceWorker: { url: './mockServiceWorker.js' },
      onUnhandledRequest: 'bypass',
      quiet: true,
    });
  }
  await initI18n();
  createRoot(document.getElementById('root')!).render(
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <Root />
      </HashRouter>
    </QueryClientProvider>,
  );
}
void start();
