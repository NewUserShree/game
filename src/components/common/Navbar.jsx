import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Menu, X, Radio } from 'lucide-react';
import ThemeToggle from '../ui/ThemeToggle';
import NotificationBell from './NotificationBell';
import LanguageSwitcher from './LanguageSwitcher';
import GlobalSearch from './GlobalSearch';
import { useTranslation } from 'react-i18next';
import { classNames } from '../../utils/helpers';

const LINKS = [
  { to: '/', label: 'nav.home', end: true },
  { to: '/league', label: 'nav.leagues' },
  { to: '/news', label: 'nav.news' },
//   { to: '/admin', label: 'nav.admin' },
];

function Navbar() {
  const { t } = useTranslation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="gp-glass"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        borderRadius: 0,
        borderLeft: 'none',
        borderRight: 'none',
        borderTop: 'none',
      }}
    >
      <div className="gp-container" style={{ display: 'flex', alignItems: 'center', height: 64, gap: 16 }}>
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: 8, fontFamily: 'var(--gp-font-display)' }}>
          <Radio size={22} color="var(--gp-primary)" />
          <span style={{ fontWeight: 800, fontSize: 20, letterSpacing: '0.02em' }}>GoalPulse</span>
        </NavLink>

        <nav
          style={{ display: 'none', gap: 4 }}
          className="gp-nav-desktop"
        >
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                classNames('gp-btn gp-btn-ghost gp-btn-sm', isActive && 'gp-nav-active')
              }
            >
              {t(link.label)}
            </NavLink>
          ))}
        </nav>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 6 }}>
          <button
            className="gp-btn gp-btn-ghost gp-btn-sm"
            onClick={() => setSearchOpen(true)}
            aria-label="Open search"
          >
            <Search size={18} />
          </button>
          <NotificationBell />
          <span className="gp-lang-desktop">
            <LanguageSwitcher />
          </span>
          <ThemeToggle />
          <button
            className="gp-btn gp-btn-ghost gp-btn-sm gp-nav-toggle"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="gp-container" style={{ paddingBottom: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={() => setMobileOpen(false)}
              className="gp-btn gp-btn-ghost gp-btn-sm"
              style={{ justifyContent: 'flex-start' }}
            >
              {t(link.label)}
            </NavLink>
          ))}
          <LanguageSwitcher />
        </div>
      )}

      <GlobalSearch open={searchOpen} onClose={() => setSearchOpen(false)} />

      <style>{`
        .gp-nav-active { background: var(--gp-surface-alt); }
        @media (min-width: 860px) {
          .gp-nav-desktop { display: flex !important; }
          .gp-nav-toggle { display: none !important; }
        }
        @media (max-width: 859px) {
          .gp-lang-desktop { display: none; }
        }
      `}</style>
    </header>
  );
}

export default Navbar;
