import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import { flushSync } from 'react-dom';
import { useLocation } from 'wouter';

export type Intent =
  | { kind: 'top' }
  | { kind: 'section'; id: string }
  | { kind: 'card'; id: string };

const STORAGE_KEY = 'tank-archive:scroll';
const positions = new Map<string, number>();
let intent: Intent | null = null;
let currentPath = '/';
let catalogueSearch = '';

/** Последние фильтры каталога, чтобы вернуться к той же выборке. */
export const rememberCatalogueSearch = (search: string) => {
  catalogueSearch = search;
};
export const catalogueHref = () => (catalogueSearch ? `/?${catalogueSearch}` : '/');

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function focusQuietly(element: Element | null) {
  if (element instanceof HTMLElement) element.focus({ preventScroll: true });
}

export function scrollToSection(id: string, smooth: boolean) {
  const section = document.getElementById(id);
  if (!section) return false;
  section.scrollIntoView({
    behavior: smooth && !prefersReducedMotion() ? 'smooth' : 'auto',
    block: 'start',
  });
  focusQuietly(section);
  return true;
}

const plateOf = (id: string) =>
  document.querySelector<HTMLElement>(`[data-plate="${CSS.escape(id)}"]`);

/** Переход между страницами; снимок-источник перетекает в снимок новой страницы. */
export function useGo() {
  const [, navigate] = useLocation();
  return useCallback(
    (href: string, next: Intent, source?: HTMLElement | null) => {
      const run = () => {
        positions.set(currentPath, window.scrollY);
        intent = next;
        flushSync(() => navigate(href));
      };
      if (prefersReducedMotion() || typeof document.startViewTransition !== 'function') {
        run();
        return;
      }
      if (source) source.style.viewTransitionName = 'plate';
      const transition = document.startViewTransition(() => {
        run();
        if (next.kind === 'card') {
          const plate = plateOf(next.id);
          if (plate) plate.style.viewTransitionName = 'plate';
        }
      });
      const clear = () => {
        if (source) source.style.viewTransitionName = '';
        if (next.kind === 'card') {
          const plate = plateOf(next.id);
          if (plate) plate.style.viewTransitionName = '';
        }
      };
      transition.ready.catch(() => undefined);
      transition.finished.then(clear, clear);
    },
    [navigate],
  );
}

/** Управляет прокруткой и фокусом при смене страницы. */
export function useRouteScroll(path: string) {
  const first = useRef(true);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const remember = () => positions.set(currentPath, window.scrollY);
    const persist = () => {
      remember();
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...positions]));
      } catch {
        // Хранилище может быть недоступно; тогда страница откроется сверху.
      }
    };
    window.addEventListener('scroll', remember, { passive: true });
    window.addEventListener('pagehide', persist);
    return () => {
      window.removeEventListener('scroll', remember);
      window.removeEventListener('pagehide', persist);
    };
  }, []);

  useLayoutEffect(() => {
    currentPath = path;
    const next = intent;
    intent = null;

    if (first.current) {
      first.current = false;
      const entry = performance.getEntriesByType('navigation')[0];
      const type = entry instanceof PerformanceNavigationTiming ? entry.type : 'navigate';
      if (type === 'reload' || type === 'back_forward') {
        try {
          const saved: [string, number][] = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? '[]');
          saved.forEach(([key, y]) => positions.set(key, y));
        } catch {
          // Повреждённая запись не мешает открыть страницу.
        }
        const y = positions.get(path);
        if (y !== undefined) {
          window.scrollTo(0, y);
          return;
        }
      }
      const hash = window.location.hash.slice(1);
      if (hash) scrollToSection(hash, false);
      return;
    }

    if (!next) {
      window.scrollTo(0, positions.get(path) ?? 0);
      return;
    }
    if (next.kind === 'section' && scrollToSection(next.id, false)) return;
    if (next.kind === 'card') {
      const plate = plateOf(next.id);
      if (plate) {
        plate.scrollIntoView({ block: 'center' });
        focusQuietly(plate.closest('article')?.querySelector('a') ?? null);
        return;
      }
      if (scrollToSection('catalogue', false)) return;
    }
    window.scrollTo(0, 0);
    focusQuietly(document.querySelector('h1'));
  }, [path]);
}
