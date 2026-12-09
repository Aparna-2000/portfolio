import { initI18n } from '@portfolio/i18n';
import CssBaseline from '@mui/material/CssBaseline';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import { App } from './App';

const theme = createTheme({
  palette: { primary: { main: '#3949ab' }, background: { default: '#f6f7fb' } },
  shape: { borderRadius: 10 },
});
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
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <QueryClientProvider client={queryClient}>
        <HashRouter>
          <App />
        </HashRouter>
      </QueryClientProvider>
    </ThemeProvider>,
  );
}
void start();
