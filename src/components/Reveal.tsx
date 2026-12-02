import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/scroll';

/**
 * Observes an element once and adds `is-visible` the first time it enters
 * the viewport, which triggers the fade-in defined in CSS.
 *
 * The optional delay is written to the `--reveal-delay` custom property so
 * it only affects the reveal animation, never hover transitions.
 */
export function useReveal<T extends HTMLElement>(delay = 0): React.RefObject<T | null> {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (node && delay > 0) node.style.setProperty('--reveal-delay', `${delay}ms`);
  }, [delay]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      node.classList.add('is-visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return ref;
}

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger in milliseconds. */
  delay?: number;
};

/** Block-level wrapper that fades its content in as it scrolls into view. */
export function Reveal({ children, className = '', delay = 0 }: RevealProps) {
  const ref = useReveal<HTMLDivElement>(delay);
  return (
    <div ref={ref} className={`reveal${className ? ` ${className}` : ''}`}>
      {children}
    </div>
  );
}
