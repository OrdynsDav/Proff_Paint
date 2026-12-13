import type { IconProps } from "./types";

export default function BurgerMenu({ width = 24, height = 24 }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M2.72 5.19h18.56M2.72 11.94h18.56M2.72 18.81h18.56"
      />
    </svg>
  );
}
