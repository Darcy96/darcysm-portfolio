'use client';

import { createContext, useContext } from 'react';
import type { BstSeedTokens, ThemeName } from '@darcysm/bastet-ui';

// ─── Context ──────────────────────────────────────────────────

interface ThemeSwitcherContextValue {
  activeTheme: ThemeName;
  /** Visitor-made theme. While set, it dresses the whole site instead of `activeTheme`. */
  customTheme: BstSeedTokens | null;
  setTheme: (theme: ThemeName) => void;
  setCustomTheme: (theme: BstSeedTokens | null) => void;
}

export const ThemeSwitcherContext = createContext<ThemeSwitcherContextValue>({
  activeTheme: 'light',
  customTheme: null,
  setTheme: () => {},
  setCustomTheme: () => {},
});

// ─── Hook ─────────────────────────────────────────────────────

/**
 * useThemeSwitcher
 *
 * Access and change the active Bastet UI theme from any client component.
 *
 * @example
 * ```tsx
 * const { activeTheme, setTheme } = useThemeSwitcher();
 * setTheme('pink');
 * ```
 */
export function useThemeSwitcher() {
  return useContext(ThemeSwitcherContext);
}
