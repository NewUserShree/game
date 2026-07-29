import React from 'react';
import { useTranslation } from 'react-i18next';

function Footer() {
  const { t } = useTranslation();
  return (
    <footer style={{ borderTop: '1px solid var(--gp-border)', marginTop: 60, padding: '28px 0' }}>
      <div
        className="gp-container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 12,
          justifyContent: 'space-between',
          color: 'var(--gp-text-muted)',
          fontSize: 13,
        }}
      >
        <span>© {new Date().getFullYear()} GoalPulse — {t('footer.tagline')}</span>
        <span>{t('footer.dataSource')}</span>
      </div>
    </footer>
  );
}

export default Footer;
