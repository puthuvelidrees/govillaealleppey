import { useState, useEffect } from "react";
import logo from "@/assets/logo.jpeg";

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 50);
          return 100;
        }
        return prev + 10; // Fast progress
      });
    }, 10); // Fast interval

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
      <div className="preloader-stage fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background">
        {/* Logo with animation */}
        <div className="preloader-logo-enter relative mb-8">
          {/* Pulse glow effect */}
          <div className="preloader-logo-glow absolute inset-0 rounded-full bg-gold/20 blur-xl" />
          <img
            src={logo}
            alt="GoVillage"
            width={1024}
            height={1024}
            loading="eager"
            decoding="async"
            className="relative w-28 h-28 md:w-36 md:h-36 object-contain rounded-full shadow-lg"
          />
        </div>

        {/* Brand name */}
        <h1 className="preloader-title-enter font-display text-2xl md:text-3xl font-bold text-foreground mb-8">
          Go<span className="text-gold">Village</span>
        </h1>

        {/* Progress bar */}
        <div className="w-48 md:w-64 h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="preloader-bar-fill h-full bg-gradient-to-r from-gold to-gold-light rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading text */}
        <p className="preloader-text-enter mt-4 text-sm text-muted-foreground tracking-widest uppercase">
          Loading Experience
        </p>
      </div>
  );
}
