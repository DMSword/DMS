import { Component, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('Application error boundary caught:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#05070D] px-6 text-center text-white">
          <p className="text-xs font-medium text-[#D9A52A]">Recovery Notice</p>
          <h1 className="font-display mt-3 text-3xl font-extrabold">Something went wrong</h1>
          <p className="mt-3 max-w-md text-sm text-[#98A6BD]">
            A temporary display error occurred. Reload the page to continue exploring The
            Swordverse.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-7 cursor-pointer rounded-full bg-[#1266F1] px-7 py-3 text-sm font-semibold text-white hover:bg-[#0f58d4]"
          >
            Reload Application
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
