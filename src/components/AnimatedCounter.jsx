import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

/**
 * Displays an animated number counter (integer or 1-decimal) when scrolled into view.
 */
export default function AnimatedCounter({
  target,
  suffix = '+',
  duration = 1800,
  isDecimal = false,
}) {
  const [ref, isInView] = useInView({ threshold: 0.35 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setCount(target);
      return;
    }

    const stepTime = 20;
    const steps = Math.ceil(duration / stepTime);
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? Number(current.toFixed(1)) : Math.floor(current));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration, isDecimal]);

  const formatted = isDecimal ? Number(count).toFixed(1) : Math.floor(count).toLocaleString();

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}
