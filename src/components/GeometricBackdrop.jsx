import { usePointerOffset, useScrollY } from '../hooks/useParallax.js';

const SCROLL_FACTOR = 0.06;
const POINTER_FACTOR = 1;

// A single circular impression in shallow relief, cropped at the field edge —
// the "pressed into the page" form that carries the identity when artwork is off.
export default function GeometricBackdrop() {
  const scrollY = useScrollY();
  const pointer = usePointerOffset(6);

  const parallaxY = -scrollY * SCROLL_FACTOR + pointer.y * POINTER_FACTOR;
  const parallaxX = pointer.x * POINTER_FACTOR;

  return (
    <svg
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none"
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{
        transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
        transition: 'transform 120ms ease-out',
        willChange: 'transform',
      }}
    >
      <circle cx="1040" cy="180" r="420" fill="#E3E3E0" />
      <circle cx="1040" cy="180" r="420" fill="none" stroke="#C8C8C4" strokeWidth="1" />
      <circle cx="1040" cy="180" r="330" fill="none" stroke="#C8C8C4" strokeWidth="1" opacity="0.5" />
    </svg>
  );
}
