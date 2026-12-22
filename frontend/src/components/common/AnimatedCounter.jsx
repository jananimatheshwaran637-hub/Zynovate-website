import React, { useEffect, useRef, useState } from 'react';

const DURATION_MS = 1800;

/**
 * Counts up to `value` the first time it scrolls into view.
 * Dependency-free (IntersectionObserver + requestAnimationFrame) and respects
 * the visitor's "reduce motion" setting by showing the final number immediately.
 */
export default function AnimatedCounter({ value, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const target = Number(value || 0);
  const isFloat = !Number.isInteger(target);
  const format = (n) => (isFloat ? n.toFixed(1) : Math.round(n).toLocaleString('en-IN'));
  const [display, setDisplay] = useState(() => format(0));

  useEffect(() => {
    const el = ref.current;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduceMotion || !('IntersectionObserver' in window)) {
      setDisplay(format(target));
      return undefined;
    }

    let frame = 0;
    const run = () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / DURATION_MS, 1);
        const eased = 1 - (1 - t) ** 3; // ease-out
        setDisplay(format(target * eased));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          run();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, isFloat]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}{display}{suffix}
    </span>
  );
}
