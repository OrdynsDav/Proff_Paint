"use client";

import { useState } from "react";
import Image from "next/image";
import type { ImageProps } from "next/image";
import { cn } from "@/helpers/cn";
import Skeleton from "@/components/shared/Skeleton/Skeleton";
import styles from "./SkeletonImage.module.scss";

type Status = "loading" | "loaded" | "error";

type SkeletonImageProps = ImageProps & {
  wrapperClassName?: string;
  tone?: "light" | "dark";
};

export default function SkeletonImage({
  wrapperClassName,
  tone = "light",
  className,
  onLoad,
  onError,
  ...props
}: SkeletonImageProps) {
  const [status, setStatus] = useState<Status>("loading");

  return (
    <div className={cn(styles.wrapper, wrapperClassName)} data-status={status}>
      {status === "loading" && (
        <Skeleton className={styles.skeleton} tone={tone} />
      )}
      <Image
        {...props}
        className={cn(styles.image, className)}
        onLoad={(event) => {
          setStatus("loaded");
          onLoad?.(event);
        }}
        onError={(event) => {
          setStatus("error");
          onError?.(event);
        }}
        loading="lazy"
      />
    </div>
  );
}