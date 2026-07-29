import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Calendar, Newspaper, Bell, Star } from 'lucide-react';
import ThemeToggle from '../components/ui/ThemeToggle';
import { classNames } from '../utils/helpers';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/matches', label: 'Matches', icon: Calendar },
  { to: '/admin/news', label: 'News', icon: Newspaper },
  { to: '/admin/notifications', label: 'Push Notifications', icon: Bell },
  { to: '/admin/featured', label: 'Featured', icon: Star },
];

function AdminLayout() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', minHeight: '100vh' }}>
      <aside
        className="gp-surface"
        style={{ borderRadius: 0, borderTop: 'none', borderBottom: 'none', borderLeft: 'none', padding: 20 }}
      >
        <div style={{ fontFamily: 'var(--gp-font-display)', fontWeight: 800, fontSize: 18, marginBottom: 24 }}>
          GoalPulse <span style={{ color: 'var(--gp-primary)' }}>Admin</span>
        </div>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {ADMIN_LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                classNames('gp-btn gp-btn-ghost gp-btn-sm', isActive && 'gp-nav-active')
              }
              style={{ justifyContent: 'flex-start' }}
            >
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>
        <div style={{ marginTop: 24 }}>
          <ThemeToggle />
        </div>
        <style>{`.gp-nav-active{background:var(--gp-surface-alt)}`}</style>
      </aside>
      <main style={{ padding: 28 }}>
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
