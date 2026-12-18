import { useScrollProgress } from '../hooks/useMotionEffects';

export function ScrollProgressBar() {
  const progress = useScrollProgress();

  return (
    <div
      className="km-scroll-progress"
      style={{ transform: `scaleX(${progress})` }}
      aria-hidden="true"
    />
  );
}
