import React, { Component, ErrorInfo, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground p-4">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-4">💔</div>
            <h1 className="font-cursive text-3xl mb-4 text-rose-light">
              Oops! Something went wrong
            </h1>
            <p className="font-serif-soft text-muted-foreground mb-6">
              Our love story hit a small bump. Please refresh the page to continue.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="btn-yes px-6 py-3 rounded-xl font-dancing text-lg text-white font-semibold"
            >
              Refresh Page ✨
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}