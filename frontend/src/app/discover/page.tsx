import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArtworkGrid } from '@/components/gallery/ArtworkGrid';
import { MediumFilter } from '@/components/gallery/MediumFilter';
import { getArtworks } from '@/lib/catalog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Discover Artworks',
  description:
    'Browse the AUREVIA collection — curated original paintings and digital works from exceptional contemporary artists.',
};

type DiscoverPageProps = {
  searchParams: { medium?: string };
};

export default async function DiscoverPage({ searchParams }: DiscoverPageProps) {
  const medium = ['painting', 'digital'].includes(searchParams.medium ?? '')
    ? searchParams.medium
    : undefined;

  const artworks = await getArtworks({ medium });

  return (
    <Container className="py-20">
      <SectionHeading
        eyebrow="The Collection"
        title="Discover Artworks"
        description="Every work is reviewed by our curatorial team and accompanied by full provenance. Acquire with confidence."
      />

      <div className="mt-14">
        <MediumFilter active={medium} />
      </div>

      <div className="mt-12">
        <ArtworkGrid artworks={artworks.items} />
      </div>

      {artworks.total > 0 && (
        <p className="mt-16 text-center text-xs uppercase tracking-wide2 text-ivory/40">
          Showing {artworks.items.length} of {artworks.total} works
        </p>
      )}
    </Container>
  );
}
