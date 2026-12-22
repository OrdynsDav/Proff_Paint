import GalleryBrowser from "@/components/blocks/GalleryBrowser/GalleryBrowser";
import Section from "@/components/shared/Section/Section";
import { siteConfig } from "@/config/site";
import { getMediaForSection } from "@/lib/media/get-media";

export default async function PhotoGallery() {
  const { label, title, categories, items } = siteConfig.gallery;
  const [images, videos] = await Promise.all([
    getMediaForSection("gallery", "image"),
    getMediaForSection("gallery", "video"),
  ]);
  let imageIndex = 0;
  const galleryItems = items.map((item) => {
    if (item.type === "video") {
      const video = videos[0];
      return video
        ? { ...item, videoSrc: video.url, videoWebm: video.url }
        : item;
    }

    const image = images[imageIndex++];
    return image ? { ...item, src: image.url } : item;
  });

  return (
    <Section label={label} title={title}>
      <GalleryBrowser categories={categories} items={galleryItems} />
    </Section>
  );
}
