"use client";

import { useEffect, useState, type RefObject } from "react";

type UseIntersectionOnceOptions = {
  threshold?: number;
  rootMargin?: string;
};

export function useIntersectionOnce<T extends Element>(
  ref: RefObject<T | null>,
  { threshold = 0.3, rootMargin }: UseIntersectionOnceOptions = {},
): boolean {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, threshold, rootMargin, visible]);

  return visible;
}
