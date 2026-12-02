import { forwardRef, useCallback, ReactNode, useState } from "react";

interface ParallaxSectionProps {
  children: ReactNode;
  offset?: number;
  className?: string;
}

export function ParallaxSection({
  children,
  className,
}: ParallaxSectionProps) {
  return <div className={className}>{children}</div>;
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
  overlayOpacity = 0.2,
  className = "",
  minHeight = "py-32",
}: ParallaxHeroProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <section
      className={`relative overflow-hidden bg-emerald-dark ${minHeight} ${className}`}
    >
      {/* Parallax Background */}
      {imageSrc && (
        <div className="absolute inset-0 w-full h-full z-0">
          {/* Skeleton while loading */}
          {!imgLoaded && !imgError && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}
          <img
            src={imageSrc}
            alt=""
            width={1440}
            height={900}
            className={`w-full h-full object-cover transition-opacity duration-500 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            onLoad={() => setImgLoaded(true)}
            onError={() => {
              setImgError(true);
              console.warn("[ParallaxHero] Failed to load image:", imageSrc);
            }}
          />
        </div>
      )}

      {/* Video Layer (if provided) */}
      {videoSrc && (
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </div>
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
  ({ src, alt, className = "", containerClassName = "" }, forwardedRef) => {
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);

    const mergedRef = useCallback(
      (node: HTMLDivElement | null) => {
        if (typeof forwardedRef === "function") {
          forwardedRef(node);
        } else if (forwardedRef) {
          forwardedRef.current = node;
        }
      },
      [forwardedRef]
    );

    const handleLoad = () => setImgLoaded(true);
    const handleError = () => {
      setImgError(true);
      console.warn("[ParallaxImage] Failed to load image:", src);
    };

    const containerClasses = `group relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-2xl hover:-translate-y-1 hover:ring-2 hover:ring-[#B78628]/50 hover:shadow-[0_0_20px_rgba(183,134,40,0.3)] ${containerClassName}`;
    const imgClasses = `transition-all duration-500 ease-in-out group-hover:scale-110 w-full h-full object-cover ${imgLoaded ? 'opacity-100' : 'opacity-0'} ${className}`;

    return (
      <div ref={mergedRef} className={containerClasses}>
        {/* Skeleton while loading */}
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 bg-muted animate-pulse rounded-2xl" />
        )}
        {/* Error state */}
        {imgError && (
          <div className="absolute inset-0 bg-muted flex items-center justify-center rounded-2xl">
            <span className="sr-only">Image unavailable</span>
          </div>
        )}
        <img
          src={src}
          alt={alt}
          width={1200}
          height={900}
          className={imgClasses}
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
}: FloatingElementProps) {
  return <div className={className}>{children}</div>;
}
