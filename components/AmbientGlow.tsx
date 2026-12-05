'use client';

import { useEffect, useRef } from 'react';

/**
 * Two stacked green ambient glows behind all content:
 *  - a big, static glow anchored to the exact center of the viewport —
 *    never moves, not with the mouse, not with scrolling (position:fixed
 *    already pins it to the viewport, not the document).
 *  - a smaller glow that follows the cursor, eased via requestAnimationFrame
 *    (disabled on touch devices, where there's no cursor to follow).
 *
 * Both are pointer-events:none and sit behind all content (z-index:0) so
 * they never interfere with clicks or text selection.
 *
 * The cursor glow's position is written into CSS custom properties (--x/--y)
 * every frame. Because the whole page is magnified via `html { zoom: 1.3 }`
 * (see globals.css) above the mobile breakpoint, raw mouse coordinates have
 * to be divided by the live computed zoom factor before being written in —
 * otherwise the glow visibly drifts away from the real cursor position the
 * further it moves from the top-left corner.
 */
export default function AmbientGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const frame = useRef<number>();

  useEffect(() => {
    const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
    if (isTouch) return;

    target.current = { x: window.innerWidth / 2, y: window.innerHeight * 0.3 };
    current.current = { ...target.current };

    function handleMove(e: MouseEvent) {
      target.current = { x: e.clientX, y: e.clientY };
    }

    function tick() {
      // Smooth, eased follow rather than a 1:1 snap to the cursor.
      current.current.x += (target.current.x - current.current.x) * 0.12;
      current.current.y += (target.current.y - current.current.y) * 0.12;
      if (ref.current) {
        const zoom = parseFloat(getComputedStyle(document.documentElement).zoom as string) || 1;
        ref.current.style.setProperty('--x', `${current.current.x / zoom}px`);
        ref.current.style.setProperty('--y', `${current.current.y / zoom}px`);
      }
      frame.current = requestAnimationFrame(tick);
    }

    window.addEventListener('mousemove', handleMove, { passive: true });
    frame.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <>
      {/* Static, always-centered glow — shown on every device, touch included. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(900px circle at 50% 50%, rgba(34,197,94,0.16), rgba(34,197,94,0.06) 40%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Cursor-following glow — hidden on touch devices. */}
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden sm:block"
        style={
          {
            '--x': '50vw',
            '--y': '30vh',
            background:
              'radial-gradient(600px circle at var(--x) var(--y), rgba(34,197,94,0.28), rgba(34,197,94,0.10) 35%, transparent 65%)',
            filter: 'blur(40px)',
          } as React.CSSProperties
        }
      />
    </>
  );
}
