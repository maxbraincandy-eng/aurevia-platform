import type { Metadata } from 'next';
import { ComingSoon } from '@/components/ui/ComingSoon';

export const metadata: Metadata = { title: 'Exhibitions' };

export default function ExhibitionsPage() {
  return (
    <ComingSoon
      eyebrow="Online Exhibitions"
      title="The first exhibition is being hung"
      description="Museum-grade virtual exhibitions placing each artist in context. The opening presentation will be announced shortly."
    />
  );
}
