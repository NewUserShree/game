import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleTheme } from '../../features/theme/themeSlice';
import { THEME } from '../../constants';

function ThemeToggle() {
  const dispatch = useAppDispatch();
  const mode = useAppSelector((s) => s.theme.mode);

  return (
    <button
      className="gp-btn gp-btn-ghost gp-btn-sm"
      onClick={() => dispatch(toggleTheme())}
      aria-label="Toggle dark/light theme"
      title="Toggle theme"
    >
      {mode === THEME.DARK ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

export default React.memo(ThemeToggle);
