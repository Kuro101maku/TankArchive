import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { prefersReducedMotion } from '@/lib/navigation';

/**
 * Содержимое видно всегда. Только блоки ниже экрана при загрузке получают
 * начальное смещение, которое снимается, когда блок появляется.
 */
export function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
    if (node.getBoundingClientRect().top < window.innerHeight) return;
    node.dataset.reveal = 'wait';
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.dataset.reveal = 'in';
        observer.disconnect();
      },
      { rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      delete node.dataset.reveal;
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
