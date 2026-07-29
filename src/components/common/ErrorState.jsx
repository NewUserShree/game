import React from 'react';
import { AlertTriangle } from 'lucide-react';
import Button from '../ui/Button';

function ErrorState({ message = 'Something went wrong.', onRetry }) {
  return (
    <div className="gp-surface gp-animate-in" style={{ padding: 32, textAlign: 'center' }}>
      <AlertTriangle size={28} color="var(--gp-danger)" />
      <p style={{ color: 'var(--gp-text-muted)', margin: '12px 0 16px' }}>{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
