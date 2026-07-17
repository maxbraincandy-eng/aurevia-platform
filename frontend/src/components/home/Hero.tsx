import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(198,161,91,0.08),transparent_60%)]"
      />
      <Container className="relative py-24 text-center">
        <p className="eyebrow">The Luxury Digital Art House</p>
        <h1 className="mx-auto mt-8 max-w-4xl font-serif text-5xl font-light leading-tight text-ivory md:text-7xl">
          Where exceptional art
          <br />
          finds its collector
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ivory/60">
          Original paintings and digital works from the world&apos;s most compelling
          artists — curated, authenticated, and presented with the reverence they deserve.
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/discover">Discover Artworks</Button>
          <Button href="/sell" variant="outline">
            Consign a Work
          </Button>
        </div>
      </Container>
    </section>
  );
}
