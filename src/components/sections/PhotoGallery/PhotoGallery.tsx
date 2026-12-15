import GalleryBrowser from '@/components/blocks/GalleryBrowser/GalleryBrowser'
import Section from '@/components/shared/Section/Section'
import { siteConfig } from '@/config/site'

export default function PhotoGallery() {
    const { label, title, categories, items } = siteConfig.gallery

    return (
        <Section label={label} title={title}>
            <GalleryBrowser categories={categories} items={items} />
        </Section>
    )
}