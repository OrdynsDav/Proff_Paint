"use client";

import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import ArrowRight from "@/components/icons/ArrowRight";
import ArrowLeft from "@/components/icons/ArrowLeft";
import Button from "@/components/shared/Button/Button";
import SkeletonImage from "@/components/shared/SkeletonImage/SkeletonImage";
import Text from "@/components/shared/Text/Text";
import styles from "./Projects.module.scss";

type Item = { id: string; src: string; alt: string; title: string };
type SlideEl = HTMLElement & { progress?: number; swiperSlideSize?: number };

// Должны совпадать с breakpoints Swiper ниже и с media в SCSS
const TABLET_FROM = 768;
const DESKTOP_FROM = 1280;

// Во сколько раз увеличиваем центральную карточку
const TABLET_SCALE = 1.25;
const DESKTOP_SCALE = 1.4;

// gain — насколько центр больше соседей, ratio — высота картинки / ширина
function getLook(width: number) {
  if (width >= DESKTOP_FROM) return { gain: DESKTOP_SCALE - 1, ratio: 1 };
  if (width >= TABLET_FROM) return { gain: TABLET_SCALE - 1, ratio: 9 / 16 };
  return { gain: 0, ratio: 9 / 16 }; // мобильная: без эффекта
}

function updateSlides(swiper: SwiperType) {
  const { gain, ratio } = getLook(window.innerWidth);

  for (const el of swiper.slides as SlideEl[]) {
    const p = el.progress;
    if (p === undefined) continue;

    const m = Math.min(Math.abs(p), 1); // 0 — центр, 1 — соседи и дальше
    const k = 1 - m; // «насколько слайд центральный»
    const size = el.swiperSlideSize ?? 0;

    // у правых слайдов progress отрицательный, поэтому знак минус
    const shift = -Math.sign(p) * gain * (m - (m * m) / 2);

    el.style.setProperty("--scale", String(1 + gain * k));
    el.style.setProperty("--shift", `${shift * 100}%`); // доля ширины слайда
    // подпись опускается на столько, на сколько картинка выросла вниз
    el.style.setProperty("--lift", `${(gain / 2) * k * size * ratio}px`);
    el.style.zIndex = String(Math.round(k * 10));
  }
}

export default function ProjectsSlider({ items }: { items: Item[] }) {
  const swiperRef = useRef<SwiperType | null>(null);
  const slides = [
    ...items,
    ...items.map((item) => ({ ...item, id: `${item.id}-copy` })),
  ];

  return (
    <div className={styles.root}>
      <Swiper
        className={styles.gallery}
        aria-label="Примеры наших работ"
        centeredSlides
        loop
        watchSlidesProgress
        speed={600}
        slidesPerView={1}
        spaceBetween={16} // мобильная
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          updateSlides(swiper);
        }}
        onInit={updateSlides}
        onProgress={updateSlides}
        onResize={updateSlides}
        onBreakpoint={updateSlides}
        onSetTransition={(swiper, ms) =>
          swiper.el.style.setProperty("--dur", `${ms}ms`)
        }
        breakpoints={{
          [TABLET_FROM]: { slidesPerView: 2, spaceBetween: 16 },
          [DESKTOP_FROM]: { slidesPerView: 5, spaceBetween: 24 },
        }}
      >
        {slides.map(({ id, src, alt, title }) => (
          <SwiperSlide key={id} className={styles.slide}>
            <figure className={styles.card}>
              <div className={styles.media}>
                <SkeletonImage
                  src={src}
                  alt={alt}
                  width={480}
                  height={480}
                  sizes="(min-width: 1280px) 20vw, (min-width: 768px) 50vw, 100vw"
                  draggable={false}
                  className={styles.image}
                />
              </div>
              <Text as="figcaption" className={styles.caption} weight="medium">
                {title}
              </Text>
            </figure>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className={styles.arrows}>
        <Button
          rounded="full"
          className={styles.prev}
          aria-label="Предыдущий проект"
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <ArrowLeft />
        </Button>
        <Button
          rounded="full"
          aria-label="Следующий проект"
          onClick={() => swiperRef.current?.slideNext()}
        >
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
