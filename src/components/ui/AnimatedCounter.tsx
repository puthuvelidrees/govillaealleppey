import { forwardRef, useCallback, useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  className?: string;
}

export const AnimatedCounter = forwardRef<HTMLSpanElement, AnimatedCounterProps>(
  ({ end, duration = 2000, suffix = "", prefix = "", className = "" }, forwardedRef) => {
    const [count, setCount] = useState(0);
    const [isInView, setIsInView] = useState(false);
    const internalRef = useRef<HTMLSpanElement>(null);
    const hasAnimated = useRef(false);

    const mergedRef = useCallback(
      (node: HTMLSpanElement | null) => {
        internalRef.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    useEffect(() => {
      const element = internalRef.current;
      if (!element) return;
      if (typeof IntersectionObserver === "undefined") {
        setIsInView(true);
        return;
      }

      const observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      }, { rootMargin: "-50px" });
      observer.observe(element);
      return () => observer.disconnect();
    }, []);

    useEffect(() => {
      if (!isInView || hasAnimated.current) return;
      hasAnimated.current = true;

      const startTime = Date.now();
      const startValue = 0;
      let frameId = 0;

      const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = duration > 0 ? Math.min(elapsed / duration, 1) : 1;

        // Ease out cubic for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(startValue + (end - startValue) * easeOut);

        setCount(currentValue);

        if (progress < 1) {
          frameId = requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      frameId = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frameId);
    }, [isInView, end, duration]);

    return (
      <span ref={mergedRef} className={className}>
        {prefix}{count.toLocaleString()}{suffix}
      </span>
    );
  }
);

AnimatedCounter.displayName = "AnimatedCounter";
