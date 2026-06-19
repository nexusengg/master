import { useEffect } from 'react';

export function useScrollAnimations() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    const reveal = (element: Element, delay = 0, offset = 32) => {
      const node = element as HTMLElement;
      node.style.opacity = '0';
      node.style.transform = `translateY(${offset}px)`;
      node.style.transition = 'opacity 700ms ease, transform 700ms ease';
      node.style.willChange = 'opacity, transform';

      if (reducedMotion) {
        node.style.opacity = '1';
        node.style.transform = 'none';
        return;
      }

      window.setTimeout(() => {
        node.style.opacity = '1';
        node.style.transform = 'none';
      }, delay);
    };

    const revealElements = Array.from(document.querySelectorAll('.reveal-element'));
    const slowFadeElements = Array.from(document.querySelectorAll('.slow-fade'));
    const emergeContainers = Array.from(document.querySelectorAll('.emerge-container'));

    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealElements.forEach((element) => reveal(element));
      slowFadeElements.forEach((element) => reveal(element, 0, 0));
      emergeContainers.forEach((container) => {
        Array.from(container.querySelectorAll('.emerge-item')).forEach((child) => {
          reveal(child, 0, 24);
        });
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          if (entry.target.classList.contains('emerge-container')) {
            const children = Array.from(entry.target.querySelectorAll('.emerge-item'));
            children.forEach((child, index) => reveal(child, index * 90, 24));
          } else if (entry.target.classList.contains('slow-fade')) {
            reveal(entry.target, 0, 0);
          } else {
            reveal(entry.target, 0, 32);
          }

          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18 }
    );

    revealElements.forEach((element) => observer.observe(element));
    slowFadeElements.forEach((element) => observer.observe(element));
    emergeContainers.forEach((container) => observer.observe(container));

    return () => observer.disconnect();
  }, [reducedMotion]);
}
