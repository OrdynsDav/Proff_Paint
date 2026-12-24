import GalleryBrowser from "@/components/blocks/GalleryBrowser/GalleryBrowser";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import { getMedia, getMediaForSection } from "@/lib/media/get-media";
import type { MediaItem } from "@/lib/media/types";
import type { GalleryItem } from "@/components/blocks/GalleryBrowser/types";

function hasGalleryMetadata(item: MediaItem): item is MediaItem & {
  gallery: { title: string; description: string; category: string };
} {
  return Boolean(
    item.gallery?.title && item.gallery.description && item.gallery.category,
  );
}

export default async function PhotoGallery() {
  const { label, title, categories, items } = siteConfig.gallery;
  const [allImages, images, videos] = await Promise.all([
  getMedia("image"), // обложкой может быть любое фото из медиатеки
  getMediaForSection("gallery", "image"),
  getMediaForSection("gallery", "video"),
]);
  const fallbackVideos = items.filter((item) => item.type === "video");
  const fallbackImages = items.filter((item) => item.type !== "video");
  const urlByKey = new Map(allImages.map((image) => [image.key, image.url]));
  const assignedImages = images.filter(hasGalleryMetadata);
  const assignedMedia: GalleryItem[] = [...images, ...videos]
    .filter(hasGalleryMetadata)
    .sort((left, right) => left.uploadedAt.localeCompare(right.uploadedAt))
    .map((item) =>
      item.kind === "video"
        ? {
            type: "video",
            src: item.gallery.poster ? urlByKey.get(item.gallery.poster) : undefined,
            videoWebm: item.url,
            alt: item.gallery.title,
            title: item.gallery.title,
            description: item.gallery.description,
            category: item.gallery.category,
          }
        : {
            type: "image",
            src: item.url,
            alt: item.gallery.title,
            title: item.gallery.title,
            description: item.gallery.description,
            category: item.gallery.category,
          },
    );
  const hasAssignedVideo = assignedMedia.some((item) => item.type === "video");
  const galleryItems = [
    ...(hasAssignedVideo ? [] : fallbackVideos),
    ...assignedMedia,
    ...fallbackImages.slice(assignedImages.length),
  ];

  return (
    <Section label={label} title={title}>
      <GalleryBrowser categories={categories} items={galleryItems} />
    </Section>
  );
}
