import { useEffect, useState } from 'react';

/**
 * Top gradient progress bar shown briefly during initial page render.
 */
export default function PageProgress() {
  const [width, setWidth] = useState(15);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const tick = setInterval(() => {
      setWidth((prev) => (prev < 85 ? Math.min(85, prev + Math.random() * 14 + 6) : prev));
    }, 100);

    const finishTimer = setTimeout(() => {
      clearInterval(tick);
      setWidth(100);
      setTimeout(() => setFading(true), 250);
      setTimeout(() => setVisible(false), 750);
    }, 450);

    return () => {
      clearInterval(tick);
      clearTimeout(finishTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed top-0 left-0 z-50 h-[3px] bg-gradient-to-r from-blue-600 via-cyan-500 to-amber-500 shadow-[0_0_12px_#06b6d4] transition-all duration-300 ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ width: `${width}%` }}
    />
  );
}
