import GalleryHero from "@/components/sections/GalleryHero/GalleryHero";
import PhotoGallery from "@/components/sections/PhotoGallery/PhotoGallery";
import { ViewTransition } from "react";

export default function Gallery() {
  return (
    <ViewTransition
      enter={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
      exit={{
        "nav-forward": "nav-forward",
        "nav-back": "nav-back",
        default: "none",
      }}
    >
      <div>
        <GalleryHero />
        <PhotoGallery />
      </div>
    </ViewTransition>
  );
}
