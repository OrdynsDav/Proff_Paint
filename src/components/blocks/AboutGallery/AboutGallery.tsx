"use client";

import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { cn } from "@/helpers/cn";
import styles from "./AboutGallery.module.scss";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";

type GalleryImage = { id: string; src: string; alt: string };

type AboutGalleryProps = {
  images: GalleryImage[];
  className?: string;
};

const MIN_SLIDES = 6; // для loop Swiper нужно заметно больше слайдов, чем slidesPerView

function fillSlides(images: GalleryImage[]) {
  if (images.length === 0) return [];
  const result: GalleryImage[] = [];
  for (let i = 0; result.length < Math.max(MIN_SLIDES, images.length); i++) {
    const img = images[i % images.length];
    result.push({ ...img, id: `${img.id}-${i}` });
  }
  return result;
}

export default function AboutGallery({ images, className }: AboutGalleryProps) {
  const items = fillSlides(images);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let deltaX = 0;
    let gestureHandled = false;
    let resetTimer: number | undefined;

    const resetGesture = () => {
      deltaX = 0;
      gestureHandled = false;
      resetTimer = undefined;
    };

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;

      event.preventDefault();
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(resetGesture, 180);

      if (gestureHandled) return;
      deltaX += event.deltaX;
      if (Math.abs(deltaX) < 30) return;

      gestureHandled = true;
      const swiper = swiperRef.current;
      if (!swiper || swiper.destroyed || swiper.animating) return;

      if (deltaX > 0) swiper.slideNext();
      else swiper.slidePrev();
    };

    root.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      root.removeEventListener("wheel", handleWheel);
      window.clearTimeout(resetTimer);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn(styles.root, className)}>
      <Swiper
        className={styles.gallery}
        aria-label="Примеры наших работ"
        modules={[EffectCoverflow]}
        effect="coverflow"
        centeredSlides
        slidesPerView={1}
        spaceBetween={16} // мобильная версия: отступ между слайдами
        loop
        speed={700}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        coverflowEffect={{
          rotate: 0,
          depth: 0,
          stretch: 0,
          scale: 1,
          modifier: 1,
          slideShadows: false,
        }}
        breakpoints={{
          768: {
            slidesPerView: 2,
            spaceBetween: 0, // десктоп: как раньше
            coverflowEffect: {
              rotate: 0,
              depth: 0,
              stretch: "37.5%",
              scale: 0.75,
              modifier: 1,
              slideShadows: false,
            },
          },
        }}
      >
        {items.map(({ id, src, alt }) => (
          <SwiperSlide key={id}>
            <SkeletonImage
              src={src}
              alt={alt}
              width={480}
              height={720}
              sizes="(min-width: 768px) 480px, 100vw"
              draggable={false}
              className={styles.image}
              quality={100}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
