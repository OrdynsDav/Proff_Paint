declare module "@splidejs/react-splide" {
  import type { ComponentType, HTMLAttributes, ReactNode } from "react";

  type SplideProps = HTMLAttributes<HTMLElement> & {
    options?: Record<string, unknown>;
    hasTrack?: boolean;
    children?: ReactNode;
  };

  type SplideSlideProps = HTMLAttributes<HTMLLIElement> & {
    children?: ReactNode;
  };

  export const Splide: ComponentType<SplideProps>;
  export const SplideSlide: ComponentType<SplideSlideProps>;
}

declare module "@splidejs/react-splide/css/core";
declare module "@splidejs/react-splide/css";