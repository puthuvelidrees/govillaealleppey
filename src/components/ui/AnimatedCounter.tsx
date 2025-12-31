import { forwardRef, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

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
    const internalRef = useRef<HTMLSpanElement>(null);
    const ref = (forwardedRef as React.RefObject<HTMLSpanElement>) || internalRef;
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const hasAnimated = useRef(false);

    useEffect(() => {
      if (!isInView || hasAnimated.current) return;
      hasAnimated.current = true;

      const startTime = Date.now();
      const startValue = 0;

      const animate = () => {
        const now = Date.now();
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic for smooth deceleration
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentValue = Math.floor(startValue + (end - startValue) * easeOut);

        setCount(currentValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          setCount(end);
        }
      };

      requestAnimationFrame(animate);
    }, [isInView, end, duration]);

    return (
      <span ref={ref} className={className}>
        {prefix}{count.toLocaleString()}{suffix}
      </span>
    );
  }
);

AnimatedCounter.displayName = "AnimatedCounter";
