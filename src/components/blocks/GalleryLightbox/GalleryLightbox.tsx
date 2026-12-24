"use client";

import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import Text from "@/components/shared/Text/Text";
import styles from "./GalleryLightbox.module.scss";
import type { GalleryItem } from "../GalleryBrowser/types";
import Button from "@/components/shared/Button/Button";
import VideoPlayer from "@/components/shared/VideoPlayer/VideoPlayer";
import { cn } from "@/helpers/cn";

type GalleryLightboxProps = {
  items: GalleryItem[];
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
};

export default function GalleryLightbox({
  items,
  index,
  onChange,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const item = index === null ? null : items[index];
  const destroyingRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (item && !dialog.open) {
      dialog.showModal();
      // Swiper мог инициализироваться, пока <dialog> был скрыт
      swiperRef.current?.update();
    }
    if (!item && dialog.open) dialog.close();

    document.body.style.overflow = item ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  // индекс изменили снаружи — двигаем слайдер (с учётом клонов при loop)
  useEffect(() => {
    const swiper = swiperRef.current;
    if (swiper && index !== null && swiper.realIndex !== index) {
      swiper.slideToLoop(index);
    }
  }, [index]);

  // клик по затемнению (в самом <dialog>, а не в панели) закрывает окно
  const onDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label="Просмотр работ"
      onClose={onClose}
      onClick={onDialogClick}
    >
      {item && index !== null && (
        <div className={styles.panel}>
          <Swiper
            className={styles.swiper}
            modules={[Keyboard]}
            initialSlide={index}
            loop={items.length > 2}
            keyboard={{ enabled: true }}
            onSwiper={(swiper) => {
              destroyingRef.current = false;
              swiperRef.current = swiper;
            }}
            onBeforeDestroy={() => {
              destroyingRef.current = true;
              swiperRef.current = null;
            }}
            onSlideChange={(swiper) => {
              if (destroyingRef.current) return;
              onChange(swiper.realIndex);
            }}
          >
            {items.map((slide, i) => (
              <SwiperSlide
                key={slide.type === "video" ? slide.videoWebm : slide.src}
                className={styles.slide}
              >
                {slide.type === "video" ? (
                  // swiper-no-swiping: перемотка по таймлайну не листает слайды
                  <div className={cn(styles.media, "swiper-no-swiping")}>
                    <VideoPlayer
                      src={slide.videoSrc}
                      webm={slide.src ? slide.videoWebm : `${slide.videoWebm}#t=0.1`}
                      poster={slide.src}
                      label={slide.alt}
                      active={i === index}
                    />
                  </div>
                ) : (
                  <SkeletonImage
                    wrapperClassName={styles.image}
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    sizes="(min-width: 1024px) 1024px, 100vw"
                    priority={i === index}
                  />
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          <div className={styles.bar}>
            <div className={styles.info}>
              <Text
                as="span"
                size="base"
                fluid={false}
                weight="semibold"
                leading="tight"
              >
                {item.title}
              </Text>
              <Text as="span" size="sm" fluid={false} variant="muted">
                {item.description}
              </Text>
            </div>

            <div className={styles.controls}>
              <Text
                as="span"
                size="sm"
                fluid={false}
                variant="muted"
                className={styles.counter}
              >
                {`${index + 1} / ${items.length}`}
              </Text>
              <Button
                type="button"
                className={styles.icon}
                variant="outline"
                aria-label="Назад"
                onClick={() => swiperRef.current?.slidePrev()}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </Button>
              <Button
                type="button"
                className={styles.icon}
                variant="outline"
                aria-label="Вперёд"
                onClick={() => swiperRef.current?.slideNext()}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Button>
              <Button
                type="button"
                className={styles.icon}
                aria-label="Закрыть"
                onClick={onClose}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
