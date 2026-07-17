import Image from 'next/image';
import Link from 'next/link';
import type { Artwork } from '@/types';
import { formatPrice, STATUS_LABELS } from '@/lib/format';

export function ArtworkCard({ artwork }: { artwork: Artwork }) {
  return (
    <Link href={`/artworks/${artwork.slug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink-muted">
        <Image
          src={artwork.imageUrl}
          alt={`${artwork.title}${artwork.artist ? ` by ${artwork.artist.name}` : ''}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        {artwork.status !== 'available' && (
          <span className="absolute left-4 top-4 bg-ink/80 px-3 py-1.5 text-[10px] uppercase tracking-wide2 text-gold backdrop-blur-sm">
            {STATUS_LABELS[artwork.status]}
          </span>
        )}
      </div>

      <div className="mt-5">
        {artwork.artist && (
          <p className="text-xs uppercase tracking-wide2 text-ivory/50">
            {artwork.artist.name}
          </p>
        )}
        <h3 className="mt-2 font-serif text-xl font-light text-ivory transition-colors duration-300 group-hover:text-gold">
          {artwork.title}
          {artwork.year && <span className="text-ivory/40">, {artwork.year}</span>}
        </h3>
        <p className="mt-2 text-sm text-ivory/60">
          {formatPrice(artwork.price.amount, artwork.price.currency)}
        </p>
      </div>
    </Link>
  );
}
