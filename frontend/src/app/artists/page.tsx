import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ArtistCard } from '@/components/gallery/ArtistCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { getArtists } from '@/lib/catalog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Artists',
  description:
    'The artists of AUREVIA — painters and digital practitioners selected for the singularity of their vision.',
};

export default async function ArtistsPage() {
  const artists = await getArtists();

  return (
    <Container className="py-20">
      <SectionHeading
        eyebrow="The House Roster"
        title="Artists"
        description="A deliberately small roster. Each artist is invited, never listed — selected for the singularity of their vision and the discipline of their practice."
      />

      {artists.length === 0 ? (
        <EmptyState
          title="The roster is being assembled"
          description="Artist profiles will appear here shortly. Please return soon."
        />
      ) : (
        <div className="mt-16 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {artists.map((artist) => (
            <ArtistCard key={artist.id} artist={artist} />
          ))}
        </div>
      )}
    </Container>
  );
}
