import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { Component, type ReactNode } from 'react';
import { useText } from '@portfolio/i18n/useText';

function RemoteError({ onRetry }: { onRetry: () => void }) {
  const text = useText();
  return (
    <Alert severity="error" action={<Button onClick={onRetry}>{text.RELOAD}</Button>}>
      {text.DEMO_LOAD_ERROR}
    </Alert>
  );
}

/** Keeps the shell usable when a remote cannot be loaded. */
export class RemoteBoundary extends Component<
  { children: ReactNode; onRetry?: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return <RemoteError onRetry={this.props.onRetry ?? (() => window.location.reload())} />;
  }
}
