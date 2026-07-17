import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <Container className="py-24">
      <SectionHeading
        eyebrow="Enquiries"
        title="Contact the House"
        description="For acquisitions, consignments, and press."
        align="center"
      />
      <div className="mx-auto mt-16 grid max-w-2xl gap-10 text-center sm:grid-cols-2">
        <div>
          <p className="eyebrow">Collectors</p>
          <p className="mt-4 text-sm text-ivory/60">collect@aurevia.art</p>
        </div>
        <div>
          <p className="eyebrow">Artists</p>
          <p className="mt-4 text-sm text-ivory/60">consign@aurevia.art</p>
        </div>
      </div>
    </Container>
  );
}
