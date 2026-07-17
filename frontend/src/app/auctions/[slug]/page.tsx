import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Countdown } from '@/components/auction/Countdown';
import { BidForm } from '@/components/auction/BidForm';
import { getAuctionBySlug } from '@/lib/catalog';
import {
  AUCTION_STATUS_LABELS,
  formatDateTime,
  formatPrice,
} from '@/lib/format';

export const dynamic = 'force-dynamic';

type AuctionPageProps = {
  params: { slug: string };
};

export async function generateMetadata({ params }: AuctionPageProps): Promise<Metadata> {
  const auction = await getAuctionBySlug(params.slug);
  if (!auction?.artwork) return { title: 'Auction' };
  return {
    title: `${auction.artwork.title} — Auction`,
    description: auction.artwork.description,
  };
}

export default async function AuctionPage({ params }: AuctionPageProps) {
  const auction = await getAuctionBySlug(params.slug);
  if (!auction) notFound();

  const artwork = auction.artwork;

  return (
    <Container className="py-20">
      <div className="grid gap-16 lg:grid-cols-[3fr_2fr]">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-ink-muted">
          {artwork && (
            <Image
              src={artwork.imageUrl}
              alt={artwork.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
            />
          )}
        </div>

        <div className="lg:pt-8">
          <p className="eyebrow">{AUCTION_STATUS_LABELS[auction.status]}</p>

          {artwork?.artist && (
            <Link
              href={`/artists/${artwork.artist.slug}`}
              className="mt-6 block text-xs uppercase tracking-wide2 text-ivory/60 transition-colors duration-300 hover:text-gold"
            >
              {artwork.artist.name}
            </Link>
          )}
          <h1 className="mt-3 font-serif text-4xl font-light leading-tight text-ivory md:text-5xl">
            {artwork?.title ?? auction.artworkSlug}
          </h1>
          {artwork && (
            <Link
              href={`/artworks/${artwork.slug}`}
              className="mt-4 inline-block text-xs uppercase tracking-wide2 text-ivory/50 transition-colors duration-300 hover:text-gold"
            >
              View Artwork Details
            </Link>
          )}

          <div className="hairline mt-10 grid grid-cols-2 gap-8 pt-10">
            <div>
              <p className="eyebrow">
                {auction.currentBid !== null ? 'Current Bid' : 'Opening Bid'}
              </p>
              <p className="mt-3 font-serif text-3xl font-light text-ivory">
                {formatPrice(auction.currentBid ?? auction.startingBid, auction.currency)}
              </p>
              <p className="mt-2 text-xs text-ivory/40">
                {auction.bidCount} bid{auction.bidCount === 1 ? '' : 's'}
              </p>
            </div>
            <div>
              {auction.status === 'live' && (
                <>
                  <p className="eyebrow">Ends In</p>
                  <p className="mt-3 font-serif text-3xl font-light text-gold">
                    <Countdown targetIso={auction.endsAt} expiredLabel="Closing…" />
                  </p>
                </>
              )}
              {auction.status === 'upcoming' && (
                <>
                  <p className="eyebrow">Opens</p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                    {formatDateTime(auction.startsAt)} UTC
                  </p>
                </>
              )}
              {auction.status === 'ended' && (
                <>
                  <p className="eyebrow">Concluded</p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/70">
                    {formatDateTime(auction.endsAt)} UTC
                  </p>
                </>
              )}
            </div>
          </div>

          <div className="hairline mt-10 pt-10">
            <BidForm auction={auction} />
            {auction.status === 'ended' && (
              <p className="text-sm text-ivory/60">
                {auction.currentBid !== null
                  ? `This lot realized ${formatPrice(auction.currentBid, auction.currency)}.`
                  : 'This lot closed without a sale.'}
              </p>
            )}
            {auction.status === 'upcoming' && (
              <p className="text-sm text-ivory/60">
                Bidding opens {formatDateTime(auction.startsAt)} UTC. Registered members
                will be notified.
              </p>
            )}
          </div>

          {auction.bids.length > 0 && (
            <div className="hairline mt-10 pt-10">
              <p className="eyebrow">Bid History</p>
              <ul className="mt-5 space-y-3">
                {auction.bids.slice(0, 8).map((bid, index) => (
                  <li
                    key={`${bid.at}-${index}`}
                    className="flex items-baseline justify-between gap-8 text-sm"
                  >
                    <span className={index === 0 ? 'text-gold' : 'text-ivory/50'}>
                      {bid.bidder}
                    </span>
                    <span className={index === 0 ? 'text-ivory' : 'text-ivory/50'}>
                      {formatPrice(bid.amount, auction.currency)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Container>
  );
}
