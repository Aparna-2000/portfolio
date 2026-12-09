import Container from '@mui/material/Container';
import Skeleton from '@mui/material/Skeleton';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Header } from './components/Header';
import { RemoteBoundary } from './components/RemoteBoundary';
import { useDocumentLanguage } from './hooks/useDocumentLanguage';
import { Home } from './pages/Home';

const Experience = lazy(() => import('./pages/Experience'));
const VmConsole = lazy(() => import('vms/VmConsole'));

export function App() {
  useDocumentLanguage();
  return (
    <>
      <Header />
      <Container component="main" maxWidth="md" sx={{ py: 5 }}>
        <Suspense fallback={<Skeleton variant="rounded" height={240} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/experience" element={<Experience />} />
            <Route
              path="/console"
              element={
                <RemoteBoundary>
                  <VmConsole />
                </RemoteBoundary>
              }
            />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </Container>
    </>
  );
}
