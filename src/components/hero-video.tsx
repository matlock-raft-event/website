import { useEffect, useRef, useState } from "react";

type Props = { src: string; className?: string };
type NetworkInformation = { saveData?: boolean; effectiveType?: string };

/* Decorative background loop for the hero. The poster image underneath is what loads first and counts
   as the main paint. The video is only fetched after the page has finished loading and the browser is
   idle, then fades in. Skipped on phones, for reduced-motion, Save-Data and slow connections. */
const HeroVideo = ({ src, className = "" }: Props) => {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    const skip =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      // Matches --breakpoint-md in global.css: below it the video is hidden, so it must not download
      !window.matchMedia("(min-width: 960px)").matches ||
      connection?.saveData === true ||
      /^(slow-2g|2g|3g)$/.test(connection?.effectiveType ?? "");
    if (skip) return;

    let cancelled = false;
    let idleHandle: number | undefined;
    const start = () => {
      if (cancelled) return;
      video.src = src;
      video.load();
      video.play().catch(() => { /* autoplay refused: the image just stays */ });
    };
    const whenIdle = () => {
      if (typeof window.requestIdleCallback === "function") idleHandle = window.requestIdleCallback(start, { timeout: 3000 });
      else idleHandle = window.setTimeout(start, 1500);
    };
    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenIdle);
      if (idleHandle !== undefined) {
        if (typeof window.cancelIdleCallback === "function") window.cancelIdleCallback(idleHandle);
        else window.clearTimeout(idleHandle);
      }
    };
  }, [src]);

  return (
    <video
      aria-hidden="true"
      className={`transition-opacity duration-1000 ${playing ? "opacity-100" : "opacity-0"} ${className}`}
      disablePictureInPicture loop muted onPlaying={() => setPlaying(true)}
      playsInline preload="none" ref={ref} tabIndex={-1}
    />
  );
};
export default HeroVideo;
