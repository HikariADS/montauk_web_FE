import type { Metadata } from "next";
import { PageHero } from "@/shared/components/PageHero";
import { GalleryGrid } from "@/features/gallery/components/GalleryGrid";
import { getGallery } from "@/services/gallery-api";
export const metadata: Metadata = { title: "Gallery", description: "Fragments of nights, drinks and records at Montauk.", alternates: { canonical: "/gallery" } };
export default async function GalleryPage() { const items = await getGallery(); return <main><PageHero eyebrow="THE ARCHIVE" index="04" title="Fragments of the night." intro="Low light, familiar faces, the last track on a side. A visual journal from inside the room."/><section className="section gallery-page"><GalleryGrid items={items}/></section></main>; }
