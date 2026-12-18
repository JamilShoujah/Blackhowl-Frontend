import Image from 'next/image';
import { gallery } from '@/lib/content';
import Headline from './Headline';

const Gallery = () => (
  <section className="section section-raised">
    <div className="wrap">
      <Headline text="Fragments from rooms that became memories" className="display-lg max-w-[20ch]" />

      <div className="swipe-rail gallery-rail mt-10 grid gap-3 sm:mt-16 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        {gallery.map(({ src, alt, className }) => (
          <div key={src} data-reveal="curtain" className={`relative overflow-hidden bg-bone/5 ${className}`}>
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
