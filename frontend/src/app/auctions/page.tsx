import type { Metadata } from 'next';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { EmptyState } from '@/components/ui/EmptyState';
import { AuctionCard } from '@/components/auction/AuctionCard';
import { getAuctions } from '@/lib/catalog';
import type { Auction, AuctionStatus } from '@/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Auctions',
  description:
    'Timed private auctions conducted with the discretion and rigor of a traditional house.',
};

const sections: Array<{ status: AuctionStatus; title: string }> = [
  { status: 'live', title: 'Live Now' },
  { status: 'upcoming', title: 'Upcoming' },
  { status: 'ended', title: 'Past Sales' },
];

export default async function AuctionsPage() {
  const auctions = await getAuctions();

  const byStatus = (status: AuctionStatus): Auction[] =>
    auctions.filter((auction) => auction.status === status);

  return (
    <Container className="py-20">
      <SectionHeading
        eyebrow="The Salesroom"
        title="Auctions"
        description="Timed sales conducted with the discretion of a traditional house. Bidders remain anonymous; every lot is authenticated with full provenance."
      />

      {auctions.length === 0 ? (
        <EmptyState
          title="The salesroom is quiet"
          description="No auctions are scheduled at this moment. Registered members are notified first when a sale opens."
        />
      ) : (
        sections.map(({ status, title }) => {
          const items = byStatus(status);
          if (items.length === 0) return null;
          return (
            <section key={status} className="hairline mt-16 pt-14">
              <p className="eyebrow">{title}</p>
              <div className="mt-10 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((auction) => (
                  <AuctionCard key={auction.id} auction={auction} />
                ))}
              </div>
            </section>
          );
        })
      )}
    </Container>
  );
}
