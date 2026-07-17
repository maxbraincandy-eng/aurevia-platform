import type { Artwork } from '@/types';
import { ArtworkCard } from './ArtworkCard';
import { EmptyState } from '@/components/ui/EmptyState';

type ArtworkGridProps = {
  artworks: Artwork[];
  emptyTitle?: string;
  emptyDescription?: string;
};

export function ArtworkGrid({
  artworks,
  emptyTitle = 'The gallery is being rehung',
  emptyDescription = 'No works match this view at the moment. Please return shortly — new acquisitions arrive continually.',
}: ArtworkGridProps) {
  if (artworks.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
      {artworks.map((artwork) => (
        <ArtworkCard key={artwork.id} artwork={artwork} />
      ))}
    </div>
  );
}
