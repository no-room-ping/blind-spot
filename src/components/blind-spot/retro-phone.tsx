import { useState } from 'react';
import { useEnterView } from '@/components/blind-spot/use-enter-view';

// A 1990s desk telephone with a rotary dial, drawn in the brand colours. It shakes as if ringing each time it scrolls into view; it makes no sound.
export function RetroPhone() {
  const [ringing, setRinging] = useState(false);
  const ref = useEnterView<SVGSVGElement>({enter: () => setRinging(true), reset: () => setRinging(false)}, 0.9);
  const holes = Array.from({length: 10}, (_, i) => { const a = (i * 30 - 60) * Math.PI / 180; return {x: 48 + Math.cos(a) * 11.5, y: 60 + Math.sin(a) * 11.5}; });
  return (
    <svg ref={ref} className={ringing ? 'retro-phone ringing' : 'retro-phone'} onAnimationEnd={event => { if (event.animationName === 'phone-ring') setRinging(false); }} viewBox="0 0 96 96" fill="none" aria-hidden="true">
      <path d="M14 82c-5 2-8-2-6-6s7-1 5 3 4 6 7 3" className="phone-cord" />
      <path d="M26 40h44l12 36a6 6 0 0 1-6 8H20a6 6 0 0 1-6-8l12-36Z" className="phone-body" />
      <rect x="30" y="30" width="8" height="12" rx="2" className="phone-body" />
      <rect x="58" y="30" width="8" height="12" rx="2" className="phone-body" />
      {/* Lightning bolts drawn as shapes, so they look the same on every phone. */}
      <g transform="translate(-6 -4)"><path d="M7 0 0 10h4.5L2 18l9-11H6.5L10 0Z" className="phone-spark" /></g>
      <g transform="translate(88 -6) scale(-1 1) translate(-11 0)"><path d="M7 0 0 10h4.5L2 18l9-11H6.5L10 0Z" className="phone-spark late" /></g>
      <path d="M12 30c0-10 16-17 36-17s36 7 36 17v4a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-3c0-3-7-5-17-5s-17 2-17 5v3a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-4Z" className="phone-handset" />
      <circle cx="48" cy="60" r="17" className="phone-dial" />
      {holes.map((hole, i) => <circle key={i} cx={hole.x.toFixed(2)} cy={hole.y.toFixed(2)} r="2.3" className="phone-hole" />)}
      <circle cx="48" cy="60" r="5" className="phone-hub" />
    </svg>
  );
}
