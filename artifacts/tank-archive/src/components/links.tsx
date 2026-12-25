import type { MouseEvent, ReactNode } from 'react';
import { useRouter } from 'wouter';
import { catalogueHref, scrollToSection, useGo, type Intent } from '@/lib/navigation';

interface CommonProps {
  children: ReactNode;
  className?: string;
  testId: string;
  ariaLabel?: string;
}

const isPlainClick = (event: MouseEvent) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

export function PageLink({
  href,
  intent = { kind: 'top' },
  morph = false,
  children,
  className,
  testId,
  ariaLabel,
}: CommonProps & { href: string; intent?: Intent; morph?: boolean }) {
  const go = useGo();
  const { base } = useRouter();
  return (
    <a
      href={base + href}
      className={className}
      aria-label={ariaLabel}
      data-testid={testId}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        const plate = morph
          ? event.currentTarget.closest('article')?.querySelector<HTMLElement>('[data-plate]')
          : null;
        go(href, intent, plate);
      }}
    >
      {children}
    </a>
  );
}

/** Ссылка на раздел: прокручивает текущую страницу либо открывает главную. */
export function SectionLink({ section, children, className, testId, ariaLabel }: CommonProps & { section: string }) {
  const go = useGo();
  const { base } = useRouter();
  return (
    <a
      href={`${base}/#${section}`}
      className={className}
      aria-label={ariaLabel}
      data-testid={testId}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        if (scrollToSection(section, true)) {
          window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}#${section}`);
          return;
        }
        go(`${catalogueHref()}#${section}`, { kind: 'section', id: section });
      }}
    >
      {children}
    </a>
  );
}

export function ExternalLink({ href, children, className = '', testId }: CommonProps & { href: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`ext ${className}`} data-testid={testId}>
      {children}
      <svg aria-hidden="true" viewBox="0 0 10 10" className="ext-mark">
        <path d="M2 8 8 2M3.500 2H8v4.500" fill="none" stroke="currentColor" />
      </svg>
      <span className="sr-only"> (откроется в новой вкладке)</span>
    </a>
  );
}
