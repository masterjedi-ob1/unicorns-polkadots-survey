import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('[UPD] ErrorBoundary caught:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen px-6 py-10 text-center">
          <h1 className="text-2xl font-bold text-upd-purple mb-4 font-heading">
            Something went wrong
          </h1>
          <p className="text-upd-muted mb-4">
            {this.props.fallbackMessage || 'This page failed to load. Check the console for details.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="py-3 px-6 rounded-xl text-white font-medium cursor-pointer"
            style={{ background: 'linear-gradient(135deg, #5B2E91 0%, #7B4FB3 100%)' }}
          >
            Reload Page
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}