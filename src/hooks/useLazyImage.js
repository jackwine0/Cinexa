import { useEffect, useRef, useState } from 'react';

/**
 * Loads an image only once its container enters the viewport.
 * Returns a ref to attach to the container, plus whether it's
 * visible yet and whether the underlying image has finished loading.
 */
export function useLazyImage({ rootMargin = '200px', threshold = 0.01 } = {}) {
  const elementRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Environments without IntersectionObserver just load immediately
    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  return { elementRef, isVisible, isLoaded, setIsLoaded };
}
