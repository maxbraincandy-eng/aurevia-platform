import { Container } from '@/components/ui/Container';

const pillars = [
  {
    numeral: 'I',
    title: 'Curated Acquisition',
    description:
      'Every work on AUREVIA is reviewed by our curatorial team. Collect original paintings and edition digital art with complete provenance.',
  },
  {
    numeral: 'II',
    title: 'Private Auctions',
    description:
      'Participate in timed and live auctions conducted with the discretion and rigor of a traditional house — reimagined for the digital age.',
  },
  {
    numeral: 'III',
    title: 'Online Exhibitions',
    description:
      'Museum-grade virtual exhibitions place each artist in context, from first studio works to defining masterpieces.',
  },
];

export function PillarsSection() {
  return (
    <section className="hairline">
      <Container className="py-24">
        <p className="eyebrow text-center">The House</p>
        <div className="mt-16 grid gap-16 md:grid-cols-3 md:gap-12">
          {pillars.map((pillar) => (
            <article key={pillar.numeral} className="text-center md:text-left">
              <p className="font-serif text-4xl text-gold/80">{pillar.numeral}</p>
              <h2 className="mt-6 font-serif text-2xl font-light text-ivory">
                {pillar.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/55">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
