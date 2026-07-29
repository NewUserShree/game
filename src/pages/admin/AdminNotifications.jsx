import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { notificationReceived } from '../../features/notifications/notificationsSlice';
import { NOTIFICATION_TYPE } from '../../constants';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

/**
 * Broadcasting a *real* push notification to every connected client is a
 * server-side responsibility (the Socket.IO gateway would fan this out to
 * all sockets). This composer dispatches it locally so you can see it land
 * in the notification bell/toast immediately — wire the submit handler to
 * a `POST /admin/notifications/broadcast` on your gateway to make it real
 * (note: that write happens on your own backend, not on the read-only
 * football-api data source).
 */
function AdminNotifications() {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((s) => s.notifications);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [type, setType] = useState(NOTIFICATION_TYPE.MATCH_REMINDER);

  const send = () => {
    if (!title.trim()) return;
    dispatch(notificationReceived({ type, title, body }));
    toast.success('Notification broadcast (local preview)');
    setTitle('');
    setBody('');
  };

  return (
    <div className="gp-animate-in">
      <h1 style={{ fontFamily: 'var(--gp-font-display)', fontSize: 26, marginBottom: 20 }}>Push Notifications</h1>

      <div className="gp-surface" style={{ padding: 20, marginBottom: 24, display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 480 }}>
        <select className="gp-input" value={type} onChange={(e) => setType(e.target.value)}>
          {Object.values(NOTIFICATION_TYPE).map((t) => (
            <option key={t} value={t}>
              {t.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
        <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
        <Input placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} />
        <Button onClick={send}>Broadcast</Button>
      </div>

      <h2 style={{ fontSize: 16, marginBottom: 12 }}>Sent ({items.length})</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map((n) => (
          <div key={n.id} className="gp-surface" style={{ padding: 12, fontSize: 13 }}>
            <strong>{n.title}</strong> — <span style={{ color: 'var(--gp-text-muted)' }}>{n.body}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminNotifications;
