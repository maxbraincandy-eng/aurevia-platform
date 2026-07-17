import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { ArtworkCard } from '@/components/gallery/ArtworkCard';
import { getArtworks } from '@/lib/catalog';

export async function FeaturedWorks() {
  const { items } = await getArtworks({ featured: true, limit: 3 });

  if (items.length === 0) return null;

  return (
    <section className="hairline">
      <Container className="py-24">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Selected Works</p>
            <h2 className="mt-6 font-serif text-3xl font-light text-ivory md:text-4xl">
              Currently on View
            </h2>
          </div>
          <Button href="/discover" variant="ghost">
            View the Full Collection →
          </Button>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      </Container>
    </section>
  );
}
