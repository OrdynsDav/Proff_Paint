import GalleryBrowser from "@/components/blocks/GalleryBrowser/GalleryBrowser";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import { getMediaForSection } from "@/lib/media/get-media";
import type { MediaItem } from "@/lib/media/types";

function hasGalleryMetadata(item: MediaItem): item is MediaItem & {
  gallery: { title: string; description: string; category: string };
} {
  return Boolean(
    item.gallery?.title && item.gallery.description && item.gallery.category,
  );
}

export default async function PhotoGallery() {
  const { label, title, categories, items } = siteConfig.gallery;
  const media = (await getMediaForSection("gallery", "image")).filter(
    hasGalleryMetadata,
  );
  let imageIndex = 0;
  const galleryItems = items.map((item) => {
    if (item.type === "video") return item;

    const assigned = media[imageIndex++];
    return assigned
      ? {
          ...item,
          src: assigned.url,
          alt: assigned.gallery.title,
          title: assigned.gallery.title,
          description: assigned.gallery.description,
          category: assigned.gallery.category,
        }
      : item;
  });

  return (
    <Section label={label} title={title}>
      <GalleryBrowser categories={categories} items={galleryItems} />
    </Section>
  );
}
