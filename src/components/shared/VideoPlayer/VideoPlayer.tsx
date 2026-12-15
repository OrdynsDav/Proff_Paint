"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/helpers/cn";
import styles from "./VideoPlayer.module.scss";

type VideoPlayerProps = {
  src: string;
  webm?: string;
  poster?: string;
  label: string;
  // false — слайд не текущий, видео ставится на паузу
  active?: boolean;
  className?: string;
};

export default function VideoPlayer({
  src,
  webm,
  poster,
  label,
  active = true,
  className,
}: VideoPlayerProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!active) ref.current?.pause();
  }, [active]);

  return (
    <video
      ref={ref}
      className={cn(styles.video, className)}
      poster={poster}
      aria-label={label}
      controls
      playsInline
      preload="metadata"
    >
      {webm && <source src={webm} type="video/webm" />}
      <source src={src} type="video/mp4" />
    </video>
  );
}
