import { useEffect } from 'react';
import { useAppSelector } from '../app/hooks';
import { THEME } from '../constants';

export function useThemeEffect() {
  const mode = useAppSelector((state) => state.theme.mode);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', mode);
    root.classList.toggle('dark', mode === THEME.DARK);
  }, [mode]);

  return mode;
}
