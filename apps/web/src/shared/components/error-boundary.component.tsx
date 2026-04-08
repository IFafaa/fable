import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('Fable UI error boundary caught:', error);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center p-6 bg-background">
          <Card className="w-full max-w-lg">
            <CardHeader>
              <CardTitle>Algo quebrou na interface</CardTitle>
              <CardDescription>
                A aplicação encontrou um erro inesperado. Você pode recarregar e tentar de novo.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={this.handleReload}>Recarregar</Button>
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}
