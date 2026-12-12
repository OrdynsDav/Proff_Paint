export const ROUTES = {
  home: "/",
  gallery: "/gallery",
  price: "/price",
  projects: "/projects",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];