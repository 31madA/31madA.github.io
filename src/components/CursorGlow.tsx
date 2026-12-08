import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) {
      return;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    if (!window.matchMedia('(pointer: fine)').matches) {
      return;
    }

    let frame = 0;
    let x = 0;
    let y = 0;

    function apply() {
      frame = 0;
      if (glow) {
        glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      }
    }

    function onMove(event: MouseEvent) {
      x = event.clientX;
      y = event.clientY;
      glow?.style.setProperty('opacity', '1');
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    }

    function onLeave() {
      glow?.style.setProperty('opacity', '0');
    }

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-glow no-print pointer-events-none fixed left-0 top-0 z-[-1] h-[612px] w-[612px] rounded-full opacity-0 transition-opacity duration-200 ease-out"
    />
  );
}
