import { flushSync } from 'react-dom';

/**
 * Runs a state update inside a View Transition when the browser supports it.
 * The reveal animation lives in globals.css. Falls back to a plain update.
 */
export function withViewTransition(update: () => void, enabled: boolean) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!enabled || reduced || !document.startViewTransition) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}
