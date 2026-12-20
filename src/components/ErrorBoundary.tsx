
import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, MessageCircle, RefreshCw } from 'lucide-react';
import { WHATSAPP_URL } from '@/constants/company';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-[400px] flex items-center justify-center p-8">
          <div className="text-center space-y-4 max-w-md">
            <div className="mx-auto w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-destructive" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h3 className="font-cairo text-xl font-bold text-primary">حدث خطأ غير متوقع</h3>
              <p className="text-muted-foreground">
                تعذّر عرض هذا الجزء. أعد المحاولة، أو راسلنا على واتساب لنرسل لك التفاصيل.
              </p>
            </div>
            {/* Never a dead end: the WhatsApp route works even when this part of the page doesn't. */}
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <button type="button" onClick={this.handleReset} className="btn-outline">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                إعادة المحاولة
              </button>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                راسلنا على واتساب
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
