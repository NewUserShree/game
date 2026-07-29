import React, { useState } from 'react';
import { Bell } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { markAllRead } from '../../features/notifications/notificationsSlice';
import Modal from '../ui/Modal';

function NotificationBell() {
  const dispatch = useAppDispatch();
  const { items, unreadCount } = useAppSelector((s) => s.notifications);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="gp-btn gp-btn-ghost gp-btn-sm"
        style={{ position: 'relative' }}
        onClick={() => {
          setOpen(true);
          dispatch(markAllRead());
        }}
        aria-label={`Notifications (${unreadCount} unread)`}
      >
        <Bell size={18} />
        {unreadCount > 0 && (
          <span
            style={{
              position: 'absolute',
              top: 2,
              right: 2,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: 'var(--gp-danger)',
            }}
          />
        )}
      </button>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="notif-title">
        <div style={{ padding: 20 }}>
          <h3 id="notif-title" style={{ marginTop: 0 }}>
            Notifications
          </h3>
          {items.length === 0 && (
            <p style={{ color: 'var(--gp-text-muted)' }}>You're all caught up.</p>
          )}
          {items.map((n) => (
            <div
              key={n.id}
              style={{
                padding: '12px 0',
                borderBottom: '1px solid var(--gp-border)',
              }}
            >
              <strong style={{ fontSize: 14 }}>{n.title}</strong>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--gp-text-muted)' }}>
                {n.body}
              </p>
            </div>
          ))}
        </div>
      </Modal>
    </>
  );
}

export default NotificationBell;
