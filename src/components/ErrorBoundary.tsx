import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';
import { Button } from './ui/Button';
import { Link } from 'react-router-dom';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends React.Component<Props, State> {
  declare props: Props;
  declare state: State;

  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
          <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mb-6">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h1 className="text-2xl font-semibold mb-2">Something went wrong</h1>
          <p className="text-muted-foreground mb-8 max-w-md">
            An unexpected error occurred in the application. Please try reloading the page or return to the home page.
          </p>
          <div className="flex gap-4">
            <Button onClick={() => window.location.reload()} size="lg">
              <RefreshCw className="w-4 h-4 mr-2" /> Reload Page
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link to="/">
                <Home className="w-4 h-4 mr-2" /> Back Home
              </Link>
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
