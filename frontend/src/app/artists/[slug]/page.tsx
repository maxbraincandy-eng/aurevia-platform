import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { ArtworkGrid } from '@/components/gallery/ArtworkGrid';
import { getArtistProfile } from '@/lib/catalog';

export const dynamic = 'force-dynamic';

type ArtistPageProps = {
  params: { slug: string };
};

export async function generateMetadata({ params }: ArtistPageProps): Promise<Metadata> {
  const profile = await getArtistProfile(params.slug);
  if (!profile) return { title: 'Artist' };
  return {
    title: profile.artist.name,
    description: profile.artist.bio,
  };
}

export default async function ArtistPage({ params }: ArtistPageProps) {
  const profile = await getArtistProfile(params.slug);
  if (!profile) notFound();

  const { artist, artworks } = profile;

  return (
    <Container className="py-20">
      <div className="grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden bg-ink-muted">
          <Image
            src={artist.portraitUrl}
            alt={`Portrait of ${artist.name}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover grayscale"
          />
        </div>

        <div className="lg:pt-6">
          <p className="eyebrow">Artist</p>
          <h1 className="mt-4 font-serif text-4xl font-light leading-tight text-ivory md:text-5xl">
            {artist.name}
          </h1>
          <p className="mt-3 text-xs uppercase tracking-wide2 text-ivory/50">
            {artist.nationality}
            {artist.birthYear && <span> · b. {artist.birthYear}</span>}
          </p>
          {artist.bio && (
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-ivory/60">
              {artist.bio}
            </p>
          )}
        </div>
      </div>

      <div className="hairline mt-20 pt-16">
        <p className="eyebrow">Works by {artist.name}</p>
        <div className="mt-12">
          <ArtworkGrid
            artworks={artworks}
            emptyTitle="No works currently catalogued"
            emptyDescription="New works from this artist are in preparation. Enquire for advance previews."
          />
        </div>
      </div>
    </Container>
  );
}
