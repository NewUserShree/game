import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import AppRoutes from './routes/AppRoutes';
import ErrorBoundary from './components/common/ErrorBoundary';
import { useGlobalSocket } from './hooks/useSocket';
import { useThemeEffect } from './hooks/useTheme';

function App() {
  useThemeEffect();
  useGlobalSocket();

  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRoutes />
        <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
