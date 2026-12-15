export type GalleryCategory = {
    id: string
    label: string
}

type GalleryBase = {
  src: string; // фото или постер видео
  alt: string;
  title: string;
  description: string;
  category: string;
};

export type GalleryItem =
  | (GalleryBase & { type?: "image" })
  | (GalleryBase & { type: "video"; videoSrc: string; videoWebm?: string })

