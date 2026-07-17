import Image from 'next/image';
import Link from 'next/link';
import type { Auction } from '@/types';
import { formatPrice, formatDateTime } from '@/lib/format';
import { Countdown } from './Countdown';

export function AuctionCard({ auction }: { auction: Auction }) {
  const artwork = auction.artwork;

  return (
    <Link href={`/auctions/${auction.artworkSlug}`} className="group block">
      <div className="relative aspect-[3/4] overflow-hidden bg-ink-muted">
        {artwork && (
          <Image
            src={artwork.imageUrl}
            alt={artwork.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        )}
        {auction.status === 'live' && (
          <span className="absolute left-4 top-4 flex items-center gap-2 bg-ink/80 px-3 py-1.5 text-[10px] uppercase tracking-wide2 text-gold backdrop-blur-sm">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold" />
            Live
          </span>
        )}
      </div>

      <div className="mt-5">
        {artwork?.artist && (
          <p className="text-xs uppercase tracking-wide2 text-ivory/50">
            {artwork.artist.name}
          </p>
        )}
        <h3 className="mt-2 font-serif text-xl font-light text-ivory transition-colors duration-300 group-hover:text-gold">
          {artwork?.title ?? auction.artworkSlug}
        </h3>

        <div className="mt-3 text-sm text-ivory/60">
          {auction.status === 'live' && (
            <>
              <p>
                {auction.currentBid !== null
                  ? `Current bid ${formatPrice(auction.currentBid, auction.currency)}`
                  : `Opening bid ${formatPrice(auction.startingBid, auction.currency)}`}
              </p>
              <p className="mt-1 text-xs uppercase tracking-wide2 text-gold">
                Ends in <Countdown targetIso={auction.endsAt} />
              </p>
            </>
          )}
          {auction.status === 'upcoming' && (
            <p className="text-xs uppercase tracking-wide2">
              Opens {formatDateTime(auction.startsAt)} UTC
            </p>
          )}
          {auction.status === 'ended' && (
            <p>
              {auction.currentBid !== null
                ? `Realized ${formatPrice(auction.currentBid, auction.currency)}`
                : 'Bidding closed'}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
