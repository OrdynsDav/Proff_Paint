"use client";

import { useRef } from "react";
import Image from "next/image";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import { cn } from "@/helpers/cn";
import styles from "./AboutGallery.module.scss";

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
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className={cn(styles.root, className)}>
      <Swiper
        className={styles.gallery}
        aria-label="Примеры наших работ"
        modules={[EffectCoverflow]}
        effect="coverflow"
        centeredSlides
        slidesPerView={2}
        spaceBetween={0}
        loop
        speed={700}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        coverflowEffect={{
          rotate: 0,
          depth: 0,
          stretch: "37.5%", 
          scale: 0.75,
          modifier: 1,
          slideShadows: false,
        }}
      >
        {items.map(({ id, src, alt }) => (
          <SwiperSlide key={id}>
            <Image
              src={src}
              alt={alt}
              width={480}
              height={720}
              sizes="(max-width: 768px) 80vw, 480px"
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
