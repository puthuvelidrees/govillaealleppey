import {
  Children,
  cloneElement,
  isValidElement,
  ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import type { CSSProperties } from "react";

type AnimationType = "fadeUp" | "fadeIn" | "slideLeft" | "slideRight" | "scale" | "stagger";

interface ScrollRevealProps {
  children: ReactNode;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  className?: string;
  once?: boolean;
  threshold?: number;
}

function useRevealVisibility(once: boolean, threshold: number) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      setIsVisible(entry.isIntersecting);
      if (once && entry.isIntersecting) observer.disconnect();
    }, { threshold });

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, threshold]);

  return [ref, isVisible] as const;
}

export function ScrollReveal({
  children,
  animation = "fadeUp",
  delay = 0,
  duration = 0.2,
  className,
  once = true,
  threshold = 0.2,
}: ScrollRevealProps) {
  const [ref, isVisible] = useRevealVisibility(once, threshold);
  const revealStyle = {
    "--reveal-duration": `${Math.max(0, Math.min(duration, 0.2))}s`,
    "--reveal-delay": `${Math.max(0, delay)}s`,
  } as CSSProperties;

  return (
    <div
      ref={ref}
      data-animation={animation}
      data-visible={isVisible}
      className={`scroll-reveal ${className ?? ""}`}
      style={revealStyle}
    >
      {children}
    </div>
  );
}

// Container for staggered children animations
interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  once?: boolean;
}

export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.1,
  once = true,
}: StaggerContainerProps) {
  const [ref, isVisible] = useRevealVisibility(once, 0.2);
  const staggeredChildren = Children.map(children, (child, index) => {
    if (isValidElement<StaggerItemProps>(child) && child.type === StaggerItem) {
      return cloneElement(child, { staggerIndex: index, staggerDelay });
    }
    return child;
  });

  return (
    <div
      ref={ref}
      data-visible={isVisible}
      className={className}
    >
      {staggeredChildren}
    </div>
  );
}

// Individual stagger item
interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  staggerIndex?: number;
  staggerDelay?: number;
}

export function StaggerItem({
  children,
  className,
  staggerIndex = 0,
  staggerDelay = 0,
}: StaggerItemProps) {
  return (
    <div
      data-stagger-item="true"
      className={`stagger-item ${className ?? ""}`}
      style={{ transitionDelay: `${Math.max(0, staggerIndex * staggerDelay)}s` }}
    >
      {children}
    </div>
  );
}
