import { useEffect, useState } from 'react';
import EnterButton from './EnterButton';
import GeometricBackdrop from './GeometricBackdrop';

export default function LandingHero({ onEnter, reducedMotion = false }) {
  const [entered, setEntered] = useState(false);
  const [phase, setPhase] = useState('hero'); // hero | collapsing | done

  useEffect(() => {
    if (entered && phase === 'collapsing') {
      const timer = window.setTimeout(() => setPhase('done'), 720);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [entered, phase]);

  function handleEnter() {
    if (entered) return;
    setEntered(true);
    setPhase('collapsing');
    if (typeof onEnter === 'function') onEnter();
  }

  if (phase === 'done') return null;

  const collapseClass = reducedMotion
    ? 'opacity-0'
    : 'scale-50 opacity-0';

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FCFCFB]">
      <GeometricBackdrop />

      <div
        className={`relative z-10 flex flex-col items-center gap-7 transition-all duration-700 ease-out ${
          phase === 'collapsing' ? collapseClass : 'scale-100 opacity-100'
        }`}
      >
        <img src="/logo.svg" alt="dotai" className="h-36 md:h-44 w-auto" />
        <h1 className="text-3xl md:text-4xl font-semibold text-[#191919] tracking-[0.06em]">
          Not a Guru
        </h1>
        <p className="max-w-md text-center text-[#3D3D3A] text-base leading-relaxed">
          A critical design companion for project framing, process review, and final critique.
        </p>
        <EnterButton onClick={handleEnter} />
      </div>

      <p className="relative z-10 mt-10 font-mono uppercase text-[10px] tracking-[0.32em] text-[#3D3D3A]">
        {entered ? 'opening…' : 'click enter to begin'}
      </p>
    </div>
  );
}
