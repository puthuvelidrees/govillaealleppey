import lowBridge from "@/assets/videos/low-bridge-canal.mp4.asset.json";
import { useEffect, useRef } from "react";

export function LowBridgeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {
            /* autoplay may be blocked; poster remains visible */
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-5 lg:mx-auto lg:max-w-[220px]">
      <video
        ref={videoRef}
        className="w-full aspect-[9/16] object-cover rounded-2xl border border-gold/30 shadow-lg"
        src={lowBridge.url}
        poster="/images/low-bridge-canal-poster.webp"
        muted
        loop
        playsInline
        preload="none"
        aria-label="Boat with folded roof passing under a low bridge in Alleppey"
      />
      <p className="mt-3 text-xs text-muted-foreground text-center lg:text-center">
        Roof folded down, slipping under a low bridge — a moment only a shikara can do.
      </p>
    </div>
  );
}
