import React from 'react';
import { useAppSelector } from '../../app/hooks';
import { selectLiveMatches } from '../../features/matches/matchesSlice';
import { Users, Radio, Activity, BellRing } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="gp-surface" style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 16 }}>
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: `${color}22`,
        }}
      >
        <Icon size={20} color={color} />
      </div>
      <div>
        <div style={{ fontSize: 24, fontWeight: 800, fontFamily: 'var(--gp-font-display)' }}>{value}</div>
        <div style={{ fontSize: 12, color: 'var(--gp-text-muted)' }}>{label}</div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const liveMatches = useAppSelector(selectLiveMatches);
  const notificationsSent = useAppSelector((s) => s.notifications.items.length);

  // No auth/user-accounts system in this build (per project scope), so
  // "Total Users" / "Active Sessions" are illustrative placeholders — wire
  // these to real analytics once a backend/auth layer exists.
  const totalUsers = '—';
  const activeSessions = '—';

  return (
    <div className="gp-animate-in">
      <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 26, marginBottom: 20 }}>Dashboard</h1>
      <div className="gp-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
        <StatCard icon={Users} label="Total Users" value={totalUsers} color="#38bdf8" />
        <StatCard icon={Radio} label="Live Matches" value={liveMatches.length} color="#ef4444" />
        <StatCard icon={Activity} label="Active Sessions" value={activeSessions} color="#22c55e" />
        <StatCard icon={BellRing} label="Notifications Sent" value={notificationsSent} color="#f59e0b" />
      </div>
    </div>
  );
}

export default AdminDashboard;
