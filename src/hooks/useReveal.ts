import { useEffect } from 'react';

/**
 * Adds the `in` class to every `.reveal` element once it scrolls into view.
 * Runs once on mount and observes elements added later via a MutationObserver.
 */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el));
    };

    observeAll();

    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}
