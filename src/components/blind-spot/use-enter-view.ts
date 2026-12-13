import { useEffect, useRef, useState } from 'react';

type Handlers = {arm?: () => void; enter: () => void; reset: () => void};

// Calls `enter` each time the element scrolls into view and `reset` once it is back below the screen, so an effect can replay.
// `arm` runs once, only when the element starts below the screen. Nothing runs for visitors who prefer reduced motion.
export function useEnterView<T extends Element>(handlers: Handlers, threshold = 0.5) {
  const ref = useRef<T>(null);
  const latest = useRef(handlers);
  latest.current = handlers;
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top >= window.innerHeight) latest.current.arm?.();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= threshold) latest.current.enter();
        else if (!entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight) latest.current.reset();
      }
    }, {threshold: [0, threshold]});
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
}

// Counts from 0 up to a fixed figure when scrolled to. The figure itself never changes; only the way it arrives does.
export function useCountUp<T extends Element>(target: number, decimals: number, duration = 1500) {
  const [shown, setShown] = useState(target);
  const waiting = useRef(false);
  const frame = useRef(0);
  const ref = useEnterView<T>({
    arm: () => { waiting.current = true; setShown(0); },
    enter: () => {
      if (!waiting.current) return;
      waiting.current = false;
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setShown(progress === 1 ? target : target * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame.current = requestAnimationFrame(step);
      };
      frame.current = requestAnimationFrame(step);
    },
    reset: () => { cancelAnimationFrame(frame.current); waiting.current = true; setShown(0); },
  });
  useEffect(() => () => cancelAnimationFrame(frame.current), []);
  return {ref, text: shown.toFixed(decimals), final: target.toFixed(decimals), counting: shown !== target};
}
