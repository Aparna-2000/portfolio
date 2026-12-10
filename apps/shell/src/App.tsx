import Box from '@mui/material/Box';
import { keyframes, type PaletteMode } from '@mui/material/styles';
import Container from '@mui/material/Container';
import Skeleton from '@mui/material/Skeleton';
import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { RemoteBoundary } from './components/RemoteBoundary';
import { useDocumentLanguage } from './hooks/useDocumentLanguage';
import { Home } from './pages/Home';

const Experience = lazy(() => import('./pages/Experience'));
const VmConsole = lazy(() => import('vms/VmConsole'));

const enter = keyframes`from { opacity: 0; transform: translateY(12px); }`;

interface Props {
  mode: PaletteMode;
  onToggleMode: () => void;
}

export function App({ mode, onToggleMode }: Props) {
  useDocumentLanguage();
  const { pathname } = useLocation();
  return (
    <>
      <Header mode={mode} onToggleMode={onToggleMode} />
      <Container component="main" maxWidth="lg" sx={{ py: 5 }}>
        {/* A new key on each page replays the fade-in. */}
        <Box key={pathname} sx={{ animation: `${enter} 0.4s ease-out` }}>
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
        </Box>
      </Container>
    </>
  );
}
