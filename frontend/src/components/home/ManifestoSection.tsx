import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export function ManifestoSection() {
  return (
    <section className="hairline bg-ink-soft">
      <Container className="py-28 text-center">
        <blockquote className="mx-auto max-w-3xl font-serif text-3xl font-light leading-snug text-ivory md:text-4xl">
          &ldquo;Art is not acquired. It is
          <span className="text-gold"> entrusted</span> — from one custodian to the
          next.&rdquo;
        </blockquote>
        <p className="mt-8 text-xs uppercase tracking-luxe text-ivory/40">
          The AUREVIA Principle
        </p>
        <div className="mt-12">
          <Button href="/artists" variant="outline">
            Meet the Artists
          </Button>
        </div>
      </Container>
    </section>
  );
}
