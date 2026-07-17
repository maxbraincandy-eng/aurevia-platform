import type { Metadata } from 'next';
import { ComingSoon } from '@/components/ui/ComingSoon';

export const metadata: Metadata = { title: 'Auctions' };

export default function AuctionsPage() {
  return (
    <ComingSoon
      eyebrow="Private Auctions"
      title="The inaugural sale is in preparation"
      description="Timed and live auctions, conducted with the discretion of a traditional house. Registered collectors will be notified first."
    />
  );
}
