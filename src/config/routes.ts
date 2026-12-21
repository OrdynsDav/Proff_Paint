export const ROUTES = {
  home: "/",
  gallery: "/gallery",
  price: "/price",
  admin: "/admin",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];
