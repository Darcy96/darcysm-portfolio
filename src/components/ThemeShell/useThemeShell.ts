import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import type { BstSeedTokens, ThemeName } from '@darcysm/bastet-ui';
import { withViewTransition } from '@/lib/viewTransition';
import { THEME_FAVICON_COLORS } from './constants';

type NavigatorWithConnection = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
};

type PerfMode = 'always' | 'never';

/** Reads the OS motion preference and the network. Client only. */
function detectPerfMode(): PerfMode {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'always';
  const { connection } = navigator as NavigatorWithConnection;
  const slow = connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
  return slow ? 'always' : 'never';
}

// Detection runs once; the server snapshot keeps hydration consistent.
const noSubscription = () => () => {};
const serverPerfMode = (): PerfMode => 'never';

interface UseThemeShellProps {
  initialTheme?: ThemeName;
  initialPerformanceMode?: 'always' | 'never' | 'auto';
}

export function useThemeShell({ initialTheme, initialPerformanceMode }: UseThemeShellProps) {
  const [activeTheme, setActiveTheme] = useState<ThemeName>(initialTheme || 'white-city');
  const [customTheme, setCustomTheme] = useState<BstSeedTokens | null>(null);
  
  // The visitor's explicit choice wins; otherwise follow the device.
  const [chosenPerfMode, setPerfMode] = useState<PerfMode | null>(
    initialPerformanceMode === 'always' || initialPerformanceMode === 'never' ? initialPerformanceMode : null,
  );
  const detectedPerfMode = useSyncExternalStore(noSubscription, detectPerfMode, serverPerfMode);
  const perfMode = chosenPerfMode ?? detectedPerfMode;

  // Dynamic Favicon Effect
  useEffect(() => {
    const colors = customTheme
      ? { bg: customTheme.colorPrimary, text: customTheme.colorBgBase }
      : THEME_FAVICON_COLORS[activeTheme] || THEME_FAVICON_COLORS.light;
    
    // Minimalist SVG with "DS"
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
        <rect width="100" height="100" rx="24" fill="${colors.bg}" />
        <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="46" letter-spacing="-2" fill="${colors.text}">DS</text>
      </svg>
    `.trim();

    // Safer encoding for SVG in data URL
    const dataUrl = `data:image/svg+xml,${encodeURIComponent(svg)}`;

    // Instead of removing elements (which crashes React's DOM diffing during navigation),
    // we simply update all existing favicon links Next.js injected.
    const existingLinks = document.querySelectorAll("link[rel~='icon']");
    
    if (existingLinks.length > 0) {
      existingLinks.forEach(link => {
        (link as HTMLLinkElement).href = dataUrl;
        (link as HTMLLinkElement).type = 'image/svg+xml';
        // Remove sizes attribute so it applies everywhere
        link.removeAttribute('sizes');
      });
    } else {
      // Create and inject the new dynamic favicon if none existed
      const newLink = document.createElement('link');
      newLink.rel = 'icon';
      newLink.type = 'image/svg+xml';
      newLink.href = dataUrl;
      document.head.appendChild(newLink);
    }
  }, [activeTheme, customTheme]);

  const handleThemeChange = useCallback((theme: ThemeName) => {
    withViewTransition(() => {
      setActiveTheme(theme);
      setCustomTheme(null);
    }, perfMode !== 'always');
    localStorage.setItem('bst-theme', theme);
    document.cookie = `bst-theme=${theme}; path=/; max-age=31536000`;
  }, [perfMode]);

  const handlePerfChange = (mode: 'always' | 'never') => {
    setPerfMode(mode);
    document.cookie = `bst-performance=${mode}; path=/; max-age=31536000`;
  };

  return {
    activeTheme,
    customTheme,
    setCustomTheme,
    perfMode,
    handleThemeChange,
    handlePerfChange,
  };
}
