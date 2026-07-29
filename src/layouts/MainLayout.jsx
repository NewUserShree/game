import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

function MainLayout() {
  return (
    <div style={{ minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main className="gp-container" style={{ flex: 1, padding: '28px 20px 60px' }}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
