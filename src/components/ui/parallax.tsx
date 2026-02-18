import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, forwardRef, useCallback, ReactNode, useState } from "react";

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
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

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
          {/* Skeleton while loading */}
          {!imgLoaded && !imgError && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}
          <img
            src={imageSrc}
            alt=""
            className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            loading="eager"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              console.warn("[ParallaxHero] Failed to load image:", imageSrc);
            }}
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
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);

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

    const handleLoad = () => setImgLoaded(true);
    const handleError = () => {
      setImgError(true);
      console.warn("[ParallaxImage] Failed to load image:", src);
    };

    const containerClasses = `group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-[#B78628]/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)] ${containerClassName}`;
    const imgClasses = `transition-all duration-500 ease-in-out group-hover:scale-110 w-full h-full object-cover ${imgLoaded ? 'opacity-100' : 'opacity-0'} ${className}`;

    if (prefersReducedMotion) {
      return (
        <div ref={mergedRef} className={containerClasses}>
          {/* Skeleton while loading */}
          {!imgLoaded && !imgError && (
            <div className="absolute inset-0 bg-muted animate-pulse rounded-2xl" />
          )}
          {/* Error state */}
          {imgError && (
            <div className="absolute inset-0 bg-muted flex items-center justify-center rounded-2xl">
              <span className="text-muted-foreground text-sm">Failed to load</span>
            </div>
          )}
          <img 
            src={src} 
            alt={alt} 
            className={imgClasses}
            loading="lazy"
            decoding="async"
            onLoad={handleLoad}
            onError={handleError}
          />
        </div>
      );
    }

    return (
      <div ref={mergedRef} className={containerClasses}>
        {/* Skeleton while loading */}
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 bg-muted animate-pulse rounded-2xl" />
        )}
        {/* Error state */}
        {imgError && (
          <div className="absolute inset-0 bg-muted flex items-center justify-center rounded-2xl">
            <span className="text-muted-foreground text-sm">Failed to load</span>
          </div>
        )}
        <motion.img
          src={src}
          alt={alt}
          className={imgClasses}
          style={{ y }}
          loading="lazy"
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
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
