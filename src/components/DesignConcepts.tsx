import Image from "next/image";
import type { GalleryImage } from "@/components/ServiceGallery";

/**
 * DesignConcepts — AI-generated renderings, shown apart from real project
 * photos and always captioned as AI. Never put a real job photo here, and
 * never put an AI rendering in an "Our Work" gallery.
 */
export default function DesignConcepts({
  title,
  images,
}: {
  title: string;
  images: GalleryImage[];
}) {
  if (!images.length) return null;
  return (
    <section className="bg-cream py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        <div className="text-center mb-10">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="w-10 h-px bg-gold" />
            <span className="text-gold-deep text-xs uppercase tracking-[0.4em]">Design Concepts</span>
            <span className="w-10 h-px bg-gold" />
          </div>
          <h2 className="font-display text-navy text-3xl md:text-4xl leading-[1.1]">{title}</h2>
          <p className="text-navy/70 text-sm mt-4 max-w-xl mx-auto">
            These are AI-generated renderings to show styles and ideas. They are not photos of
            Construction Station projects.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img) => (
            <figure key={img.src} className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <figcaption className="absolute bottom-2 left-2 bg-navy/80 text-white text-[10px] uppercase tracking-wider px-2 py-1">
                AI-generated rendering
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
