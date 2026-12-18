import { useCallback, useEffect, useRef, useState } from 'react';

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    let raf = 0;

    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return progress;
}

export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}

/**
 * Scroll-aware visibility for sticky header: hides gently on downward scroll
 * beyond hideAfter px, immediately reveals on upward scroll or near page top.
 */
export function useScrollDirection(hideAfter = 140): { scrolled: boolean; hidden: boolean } {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastYRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastYRef.current = window.scrollY;
    let raf = 0;

    const update = () => {
      raf = 0;
      const currentY = window.scrollY;
      setScrolled(currentY > 24);
      const delta = currentY - lastYRef.current;

      if (currentY <= hideAfter) {
        setHidden(false);
      } else if (delta > 8) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastYRef.current = currentY;
    };

    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [hideAfter]);

  return { scrolled, hidden };
}

/**
 * Cursor-tracking spotlight on Solution Cards for fine-pointer hover devices only.
 */
export function useSpotlight() {
  return useCallback((e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    target.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  }, []);
}

/**
 * Subtle magnetic translation (max +/- 5px) for desktop fine-pointer hero CTAs.
 * Respects reduced-motion automatically.
 */
export function useMagneticButton(strength = 5) {
  const onPointerMove = useCallback(
    (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType !== 'mouse') return;
      if (typeof document !== 'undefined') {
        if (document.documentElement.getAttribute('data-reduced-motion') === 'true') return;
      }
      const el = e.currentTarget;
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const relY = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `translate3d(${(relX * strength * 2).toFixed(1)}px, ${(relY * strength * 2).toFixed(1)}px, 0)`;
    },
    [strength]
  );

  const onPointerLeave = useCallback((e: React.PointerEvent<HTMLElement>) => {
    e.currentTarget.style.transform = '';
  }, []);

  return { onPointerMove, onPointerLeave };
}

/**
 * Progressive IntersectionObserver reveal hook. Content defaults to visible if IO is unavailable
 * or reduced motion is enabled so zero sections remain permanently hidden.
 */
export function useRevealGroup<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const isReduced =
      document.documentElement.getAttribute('data-reduced-motion') === 'true' ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isReduced) {
      setRevealed(true);
      return;
    }

    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96) {
      setRevealed(true);
      return;
    }

    setRevealed(false);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return { ref, revealed };
}
