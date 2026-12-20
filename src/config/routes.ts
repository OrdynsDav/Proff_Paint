export const ROUTES = {
  home: "/",
  gallery: "/gallery",
  price: "/price",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];