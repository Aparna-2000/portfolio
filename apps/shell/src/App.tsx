import type { PaletteMode } from '@mui/material/styles';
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

interface Props {
  mode: PaletteMode;
  onToggleMode: () => void;
}

export function App({ mode, onToggleMode }: Props) {
  useDocumentLanguage();
  return (
    <>
      <Header mode={mode} onToggleMode={onToggleMode} />
      <Container component="main" maxWidth="lg" sx={{ py: 5 }}>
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
