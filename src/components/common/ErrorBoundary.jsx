import React from 'react';
import ErrorState from './ErrorState';

class ErrorBoundary extends React.Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // In production this would forward to an error-tracking service.
    console.error('GoalPulse crashed:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="gp-container" style={{ paddingTop: 60 }}>
          <ErrorState
            message="GoalPulse hit an unexpected error. Try reloading the page."
            onRetry={() => window.location.reload()}
          />
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
