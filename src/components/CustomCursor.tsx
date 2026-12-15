import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 500, damping: 38, mass: 0.4 });
  const cursorY = useSpring(-100, { stiffness: 500, damping: 38, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.body.classList.toggle('custom-cursor-enabled', active);
    };

    updateAvailability();
    finePointer.addEventListener('change', updateAvailability);
    reducedMotion.addEventListener('change', updateAvailability);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      finePointer.removeEventListener('change', updateAvailability);
      reducedMotion.removeEventListener('change', updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, [role="button"], input, canvas');

      if (cursorTarget) {
        setHoverLabel(cursorTarget.getAttribute('data-cursor'));
        setIsPointer(true);
      } else if (interactive) {
        setHoverLabel(null);
        setIsPointer(true);
      } else {
        setHoverLabel(null);
        setIsPointer(false);
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-normal"
      style={{ x: cursorX, y: cursorY }}
    >
      <motion.div
        animate={{
          width: hoverLabel ? 68 : isPointer ? 34 : 18,
          height: hoverLabel ? 68 : isPointer ? 34 : 18,
          backgroundColor: hoverLabel
            ? 'rgba(107, 15, 36, 0.92)'
            : isPointer
              ? 'rgba(201, 164, 92, 0.22)'
              : 'rgba(107, 15, 36, 0.14)',
          borderColor: hoverLabel ? '#E5CA8C' : '#6B0F24',
        }}
        transition={{ type: 'spring', stiffness: 420, damping: 28 }}
        className="flex items-center justify-center rounded-full border-[1.5px] backdrop-blur-[2px]"
      >
        {hoverLabel ? (
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#FAF5EF]">
            {hoverLabel}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-[#C9A45C]" />
        )}
      </motion.div>
    </motion.div>
  );
}
