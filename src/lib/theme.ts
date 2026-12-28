import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';

export type Theme = 'dark' | 'light';
export type ThemeMode = 'auto' | Theme;

const THEME_KEY = 'theme-mode';
const TIME_ZONE = 'Asia/Kolkata';
const listeners = new Set<() => void>();
const root = () => document.documentElement;

function notify() {
  listeners.forEach((listener) => listener());
}

export function getTheme(): Theme {
  return root().dataset.theme === 'light' ? 'light' : 'dark';
}

export function getThemeMode(): ThemeMode {
  const dataMode = root().dataset.themeMode;
  if (dataMode === 'light' || dataMode === 'dark' || dataMode === 'auto') return dataMode;
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // Storage is optional; automatic mode remains available.
  }
  return 'auto';
}

export function getAutomaticTheme(now = new Date()): Theme {
  const hourPart = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIME_ZONE,
    hour: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now).find((part) => part.type === 'hour');
  const hour = Number(hourPart?.value ?? '12');
  return hour >= 6 && hour < 18 ? 'light' : 'dark';
}

function apply(theme: Theme, mode: ThemeMode) {
  root().dataset.theme = theme;
  root().dataset.themeMode = mode;
  document.querySelector('meta[name="theme-color"]')?.setAttribute(
    'content',
    theme === 'dark' ? '#191b18' : '#f6f5f0',
  );
  notify();
}

function saveMode(mode: ThemeMode) {
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    // The current page still changes even if storage is unavailable.
  }
}

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function applyWithTransition(theme: Theme, mode: ThemeMode, origin?: { x: number; y: number }) {
  const doc = document as Document & {
    startViewTransition?: (cb: () => void) => { ready: Promise<void> };
  };

  if (!doc.startViewTransition || prefersReducedMotion()) {
    root().classList.add('theme-fade');
    apply(theme, mode);
    window.setTimeout(() => root().classList.remove('theme-fade'), prefersReducedMotion() ? 0 : 450);
    return;
  }

  const x = origin?.x ?? window.innerWidth - 42;
  const y = origin?.y ?? 40;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = doc.startViewTransition(() => flushSync(() => apply(theme, mode)));
  transition.ready.then(() => {
    root().animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
    );
  });
}

/** Pull-cord activation creates a persistent manual override until Auto is selected. */
export function toggleTheme(origin?: { x: number; y: number }) {
  const next: Theme = getTheme() === 'dark' ? 'light' : 'dark';
  saveMode(next);
  applyWithTransition(next, next, origin);
}

/** Return to the Hyderabad day/night schedule. Light 06:00–17:59; dark 18:00–05:59 IST. */
export function setAutoTheme() {
  saveMode('auto');
  applyWithTransition(getAutomaticTheme(), 'auto');
}

/** Re-evaluate the active preference on startup, focus and the minute schedule. */
export function syncTheme() {
  const mode = getThemeMode();
  const next = mode === 'auto' ? getAutomaticTheme() : mode;
  if (getTheme() !== next || root().dataset.themeMode !== mode) apply(next, mode);
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getTheme, () => 'dark' as Theme);
}

export function useThemeMode(): ThemeMode {
  return useSyncExternalStore(subscribe, getThemeMode, () => 'auto' as ThemeMode);
}
