export type GalleryCategory = {
  id: string;
  label: string;
};

type GalleryBase = {
  alt: string;
  title: string;
  description: string;
  category: string;
};

export type GalleryItem =
  | (GalleryBase & { type?: "image"; src: string })
  | (GalleryBase & {
      type: "video";
      src?: string; // обложка, без неё показываем кадр из видео
      videoSrc?: string;
      videoWebm: string;
    });