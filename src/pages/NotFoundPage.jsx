import React from 'react';
import { Link } from 'react-router-dom';
import { CompassIcon } from 'lucide-react';

function NotFoundPage() {
  return (
    <div className="gp-surface gp-animate-in" style={{ padding: 60, textAlign: 'center', marginTop: 40 }}>
      <CompassIcon size={36} color="var(--gp-text-muted)" />
      <h1 style={{ margin: '16px 0 6px' }}>Offside — page not found</h1>
      <p style={{ color: 'var(--gp-text-muted)', marginBottom: 20 }}>
        The page you're looking for doesn't exist.
      </p>
      <Link to="/" className="gp-btn gp-btn-primary gp-btn-md">
        Back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;
