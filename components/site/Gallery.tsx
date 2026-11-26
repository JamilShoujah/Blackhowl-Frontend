import Image from 'next/image';
import { gallery } from '@/lib/content';

const Gallery = () => (
  <section className="section section-raised">
    <div className="wrap">
      <h2 className="display display-lg max-w-[20ch]">Fragments from rooms that became memories</h2>

      <div className="swipe-rail gallery-rail mt-10 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {gallery.map(({ src, alt, className }) => (
          <div key={src} className={`relative overflow-hidden ${className}`}>
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 66vw"
            />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Gallery;
