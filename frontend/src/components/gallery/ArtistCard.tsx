import Image from 'next/image';
import Link from 'next/link';
import type { Artist } from '@/types';

export function ArtistCard({ artist }: { artist: Artist }) {
  return (
    <Link href={`/artists/${artist.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden bg-ink-muted">
        <Image
          src={artist.portraitUrl}
          alt={`Portrait of ${artist.name}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover grayscale transition-all duration-700 ease-out group-hover:scale-[1.03] group-hover:grayscale-0"
        />
      </div>
      <div className="mt-5">
        <h3 className="font-serif text-xl font-light text-ivory transition-colors duration-300 group-hover:text-gold">
          {artist.name}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-wide2 text-ivory/50">
          {artist.nationality}
          {artist.birthYear && <span> · b. {artist.birthYear}</span>}
        </p>
      </div>
    </Link>
  );
}
