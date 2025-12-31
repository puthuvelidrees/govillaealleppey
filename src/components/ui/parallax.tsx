import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, forwardRef, useCallback, ReactNode } from "react";

interface ParallaxSectionProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxSection({
  children,
  offset = 50,
  className,
}: ParallaxSectionProps) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

interface ParallaxHeroProps {
  children?: ReactNode;
  imageSrc?: string;
  videoSrc?: string;
  speed?: number;
  overlayOpacity?: number;
  className?: string;
  minHeight?: string;
}

export function ParallaxHero({
  children,
  imageSrc,
  videoSrc,
  speed = 0.3,
  overlayOpacity = 0.2,
  className = "",
  minHeight = "py-32",
}: ParallaxHeroProps) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", `${speed * 100}%`]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  return (
    <section
      ref={ref}
      className={`relative overflow-hidden bg-emerald-dark ${minHeight} ${className}`}
    >
      {/* Parallax Background */}
      {imageSrc && (
        <motion.div
          className="absolute inset-0 w-full h-[120%] -top-[10%] z-0"
          style={prefersReducedMotion ? {} : { y, opacity }}
        >
          <img
            src={imageSrc}
            alt=""
            className="w-full h-full object-cover"
          />
        </motion.div>
      )}

      {/* Video Layer (if provided) */}
      {videoSrc && (
        <motion.div
          className="absolute inset-0 w-full h-[120%] -top-[10%]"
          style={prefersReducedMotion ? {} : { y }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </motion.div>
      )}

      {/* Dark Overlay for text readability */}
      <div 
        className="absolute inset-0 bg-black pointer-events-none z-[1]"
        style={{ opacity: overlayOpacity }}
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  speed?: number;
}

export const ParallaxImage = forwardRef<HTMLDivElement, ParallaxImageProps>(
  ({ src, alt, className = "", containerClassName = "", speed = 30 }, forwardedRef) => {
    const internalRef = useRef<HTMLDivElement>(null);
    const prefersReducedMotion = useReducedMotion();

    const mergedRef = useCallback(
      (node: HTMLDivElement | null) => {
        internalRef.current = node;
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    const { scrollYProgress } = useScroll({
      target: internalRef,
      offset: ["start end", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);

    if (prefersReducedMotion) {
      return (
        <div 
          ref={mergedRef}
          className={`group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-[#B78628]/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)] ${containerClassName}`}
        >
          <img 
            src={src} 
            alt={alt} 
            className={`transition-transform duration-500 ease-in-out group-hover:scale-110 w-full h-full object-cover ${className}`} 
          />
        </div>
      );
    }

    return (
      <div 
        ref={mergedRef} 
        className={`group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-[#B78628]/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)] ${containerClassName}`}
      >
        <motion.img
          src={src}
          alt={alt}
          className={`transition-transform duration-500 ease-in-out group-hover:scale-110 w-full h-full object-cover ${className}`}
          style={{ y }}
        />
      </div>
    );
  }
);

ParallaxImage.displayName = "ParallaxImage";

interface FloatingElementProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  direction?: "up" | "down";
}

export function FloatingElement({
  children,
  className = "",
  speed = 20,
  direction = "up",
}: FloatingElementProps) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const multiplier = direction === "up" ? 1 : -1;
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [speed * multiplier, -speed * multiplier]
  );

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}
