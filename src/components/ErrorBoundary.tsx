import { Component, type ErrorInfo, type ReactNode } from 'react';
import i18n from '../i18n';

interface State {
  failed: boolean;
}

export default class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Hook for an error-reporting service (e.g. Sentry) in production.
    console.error('Unhandled UI error', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="grid min-h-screen place-items-center bg-[#FFF8EE] px-6 text-center text-[#242424]">
        <div className="max-w-md">
          <h1 className="font-display text-3xl font-bold">{i18n.t('errors.crashTitle')}</h1>
          <p className="mt-3 text-[#555]">{i18n.t('errors.crashText')}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-full bg-[#174D38] px-6 py-2.5 font-semibold text-white"
          >
            {i18n.t('errors.reload')}
          </button>
        </div>
      </div>
    );
  }
}
