import type { Metadata } from 'next';
import { ComingSoon } from '@/components/ui/ComingSoon';

export const metadata: Metadata = { title: 'Collections' };

export default function CollectionsPage() {
  return (
    <ComingSoon
      eyebrow="Curated Collections"
      title="Collections are being composed"
      description="Thematic groupings assembled by our curators — and soon, by collectors themselves."
    />
  );
}
