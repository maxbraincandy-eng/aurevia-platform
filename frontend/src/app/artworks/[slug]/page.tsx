import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { getArtworkBySlug } from '@/lib/catalog';
import { formatDimensions, formatPrice, MEDIUM_LABELS, STATUS_LABELS } from '@/lib/format';

export const dynamic = 'force-dynamic';

type ArtworkPageProps = {
  params: { slug: string };
};

export async function generateMetadata({ params }: ArtworkPageProps): Promise<Metadata> {
  const artwork = await getArtworkBySlug(params.slug);
  if (!artwork) return { title: 'Artwork' };
  return {
    title: `${artwork.title}${artwork.artist ? ` — ${artwork.artist.name}` : ''}`,
    description: artwork.description,
  };
}

export default async function ArtworkPage({ params }: ArtworkPageProps) {
  const artwork = await getArtworkBySlug(params.slug);
  if (!artwork) notFound();

  const dimensions = formatDimensions(artwork.widthCm, artwork.heightCm);
  const isAvailable = artwork.status === 'available';

  return (
    <Container className="py-20">
      <div className="grid gap-16 lg:grid-cols-[3fr_2fr]">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-ink-muted">
          <Image
            src={artwork.imageUrl}
            alt={`${artwork.title}${artwork.artist ? ` by ${artwork.artist.name}` : ''}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 60vw"
            className="object-cover"
          />
        </div>

        <div className="lg:pt-8">
          {artwork.artist && (
            <Link
              href={`/artists/${artwork.artist.slug}`}
              className="text-xs uppercase tracking-wide2 text-ivory/60 transition-colors duration-300 hover:text-gold"
            >
              {artwork.artist.name}
            </Link>
          )}

          <h1 className="mt-4 font-serif text-4xl font-light leading-tight text-ivory md:text-5xl">
            {artwork.title}
          </h1>

          <p className="mt-3 text-sm text-ivory/50">
            {MEDIUM_LABELS[artwork.medium]}
            {artwork.year && <span> · {artwork.year}</span>}
            {dimensions && <span> · {dimensions}</span>}
          </p>

          <div className="hairline mt-10 pt-10">
            <p className="eyebrow">{isAvailable ? 'Price' : STATUS_LABELS[artwork.status]}</p>
            <p className="mt-3 font-serif text-3xl font-light text-ivory">
              {formatPrice(artwork.price.amount, artwork.price.currency)}
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {isAvailable ? (
              <>
                <Button>Enquire to Acquire</Button>
                <Button variant="outline">Request Provenance</Button>
              </>
            ) : artwork.status === 'auction' ? (
              <Button href="/auctions">View Auction</Button>
            ) : (
              <Button variant="outline" href="/discover">
                Browse Available Works
              </Button>
            )}
          </div>

          {artwork.description && (
            <div className="hairline mt-12 pt-10">
              <p className="eyebrow">About This Work</p>
              <p className="mt-5 text-sm leading-relaxed text-ivory/60">
                {artwork.description}
              </p>
            </div>
          )}

          <div className="hairline mt-12 pt-10">
            <p className="eyebrow">The AUREVIA Assurance</p>
            <ul className="mt-5 space-y-3 text-sm text-ivory/60">
              <li>Curatorially reviewed and authenticated</li>
              <li>Full provenance documentation</li>
              <li>White-glove delivery, fully insured</li>
            </ul>
          </div>
        </div>
      </div>
    </Container>
  );
}
