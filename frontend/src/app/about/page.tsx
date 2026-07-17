import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';

export const metadata: Metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <Container className="py-24">
      <SectionHeading
        eyebrow="The House"
        title="About AUREVIA"
        description="AUREVIA is a luxury digital art house — a marketplace and gallery built on the conviction that digital-age collecting deserves the same rigor, discretion, and ceremony as the great auction houses."
        align="center"
      />
      <div className="mx-auto mt-16 max-w-2xl space-y-6 text-base leading-relaxed text-ivory/60">
        <p>
          We represent a deliberately small roster of painters and digital practitioners.
          Every work that enters the collection is curatorially reviewed, authenticated,
          and documented with full provenance.
        </p>
        <p>
          Collectors acquire through private enquiry or auction. Artists join by
          invitation or consignment review. Nothing on AUREVIA is listed — everything
          is presented.
        </p>
      </div>
    </Container>
  );
}
