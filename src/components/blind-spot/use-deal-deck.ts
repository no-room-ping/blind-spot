import { useEffect, useRef } from 'react';

// Gathers the grid's cards into one pile on the first card, then deals them out when the grid scrolls into view.
// Without scripts, or for visitors who prefer reduced motion, the cards simply stay in their places.
export function useDealDeck<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const grid = ref.current;
    if (!grid || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // Already on screen when the page loads: leave it alone rather than move cards under the reader.
    if (grid.getBoundingClientRect().top < window.innerHeight) return;
    const cards = Array.from(grid.children).filter((child): child is HTMLElement => child instanceof HTMLElement);
    const first = cards[0];
    if (!first) return;
    function measure() {
      if (!first) return;
      const rtl = getComputedStyle(grid!).direction === 'rtl';
      cards.forEach((card, i) => {
        // offsetLeft and offsetTop ignore transforms, so this stays right while the cards are piled up.
        const peek = i * 14 * (rtl ? -1 : 1);
        card.style.setProperty('--deal-x', `${first.offsetLeft - card.offsetLeft + peek}px`);
        card.style.setProperty('--deal-y', `${first.offsetTop - card.offsetTop + i * 7}px`);
        card.style.setProperty('--deal-tilt', `${(i - (cards.length - 1) / 2) * 1.6}deg`);
        card.style.setProperty('--deal-delay', `${(cards.length - 1 - i) * 130}ms`);
      });
    }
    measure();
    let settle = 0;
    grid.classList.add('deal-deck');
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.25) {
          grid.classList.add('dealt');
          // Once the last card has landed, hand the cards back to their normal hover behaviour.
          window.clearTimeout(settle);
          settle = window.setTimeout(() => grid.classList.add('settled'), cards.length * 130 + 900);
        }
        // Back below the screen: gather the pile again so it deals the next time the reader scrolls down to it.
        else if (!entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight) {
          window.clearTimeout(settle);
          grid.classList.remove('dealt', 'settled');
        }
      }
    }, {threshold: [0, 0.25]});
    observer.observe(grid);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.clearTimeout(settle);
      window.removeEventListener('resize', measure);
      grid.classList.remove('deal-deck', 'dealt', 'settled');
    };
  }, []);
  return ref;
}
