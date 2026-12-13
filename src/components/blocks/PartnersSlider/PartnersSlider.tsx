"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import type { Partner } from "@/config/site";
import styles from "./PartnersSlider.module.scss";

type PartnersSliderProps = {
  partners: Partner[];
};

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function PartnerLogo({ name, logo }: Partner) {
  return (
    <SkeletonImage
      wrapperClassName={styles.logo}
      className={styles.logo__image}
      src={logo}
      alt={name}
      width={160}
      height={80}
      sizes="160px"
      loading="eager"
      draggable={false}
    />
  );
}

export default function PartnersSlider({ partners }: PartnersSliderProps) {
  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    if (!swiper) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateAutoplay = () => {
      if (motionPreference.matches) {
        swiper.autoplay.stop();
      } else {
        swiper.autoplay.start();
      }
    };

    updateAutoplay();
    motionPreference.addEventListener("change", updateAutoplay);

    return () => {
      motionPreference.removeEventListener("change", updateAutoplay);
    };
  }, [swiper]);

  if (!mounted) {
    return (
      <div
        className={styles.fallback}
        role="region"
        aria-label="Логотипы партнёров"
      >
        {partners.map((partner) => (
          <div className={styles.fallback__item} key={partner.id}>
            <PartnerLogo {...partner} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <Swiper
      className={styles.slider}
      role="region"
      aria-label="Логотипы партнёров"
      modules={[Autoplay]}
      autoplay={{
        delay: 0,
        disableOnInteraction: false,
      }}
      allowTouchMove={false}
      loop
      slidesPerView="auto"
      spaceBetween={48}
      speed={4500}
      onSwiper={setSwiper}
    >
      {partners.map((partner) => (
        <SwiperSlide key={partner.id} className={styles.slide}>
          <PartnerLogo {...partner} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
