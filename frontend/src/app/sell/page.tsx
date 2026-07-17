import type { Metadata } from 'next';
import { ComingSoon } from '@/components/ui/ComingSoon';

export const metadata: Metadata = { title: 'Sell With Us' };

export default function SellPage() {
  return (
    <ComingSoon
      eyebrow="Consignments"
      title="Sell with AUREVIA"
      description="Artist onboarding and consignment services open soon. Our curatorial team reviews every submission personally."
    />
  );
}
