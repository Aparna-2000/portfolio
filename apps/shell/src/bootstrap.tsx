import { initI18n } from '@portfolio/i18n';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { Root } from './Root';

const queryClient = new QueryClient();

async function start() {
  // Without a real API the demo answers requests inside the page, so hosting stays free.
  if (!process.env.API_URL) {
    const { installDemoApi } = await import('@portfolio/mocks/installDemoApi');
    installDemoApi();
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
