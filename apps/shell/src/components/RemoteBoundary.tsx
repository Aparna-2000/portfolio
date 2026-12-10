import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import { Component, type ReactNode } from 'react';
import { Translation } from 'react-i18next';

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
    return (
      <Translation>
        {(t) => (
          <Alert
            severity="error"
            action={
              <Button onClick={this.props.onRetry ?? (() => window.location.reload())}>
                {t('remote.retry')}
              </Button>
            }
          >
            {t('remote.error')}
          </Alert>
        )}
      </Translation>
    );
  }
}
