import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import AdminLayout from '../layouts/AdminLayout';
import Loader from '../components/common/Loader';

// Route-level code splitting keeps the initial bundle lean — each page
// chunk loads only when its route is visited.
const HomeDashboard = lazy(() => import('../pages/HomeDashboard'));
const LiveMatchPage = lazy(() => import('../pages/LiveMatchPage'));
const LeaguePage = lazy(() => import('../pages/LeaguePage'));
const TeamPage = lazy(() => import('../pages/TeamPage'));
const PlayerPage = lazy(() => import('../pages/PlayerPage'));
const NewsPage = lazy(() => import('../pages/NewsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard'));
const AdminMatches = lazy(() => import('../pages/admin/AdminMatches'));
const AdminNews = lazy(() => import('../pages/admin/AdminNews'));
const AdminNotifications = lazy(() => import('../pages/admin/AdminNotifications'));
const AdminFeatured = lazy(() => import('../pages/admin/AdminFeatured'));

function AppRoutes() {
  return (
    <Suspense fallback={<Loader label="Loading page…" />}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomeDashboard />} />
          <Route path="/match/:matchId" element={<LiveMatchPage />} />
          <Route path="/league" element={<LeaguePage />} />
          <Route path="/team/:teamId" element={<TeamPage />} />
          <Route path="/player/:playerId" element={<PlayerPage />} />
          <Route path="/news" element={<NewsPage />} />
        </Route>

        {/* No auth in this build — admin is directly reachable, per project scope. */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="matches" element={<AdminMatches />} />
          <Route path="news" element={<AdminNews />} />
          <Route path="notifications" element={<AdminNotifications />} />
          <Route path="featured" element={<AdminFeatured />} />
        </Route>

        <Route path="*" element={<MainLayout />}>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
