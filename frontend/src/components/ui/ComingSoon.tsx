import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

type ComingSoonProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function ComingSoon({ eyebrow, title, description }: ComingSoonProps) {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-6 max-w-2xl font-serif text-4xl font-light leading-tight text-ivory md:text-5xl">
        {title}
      </h1>
      <p className="mt-6 max-w-lg text-base leading-relaxed text-ivory/60">{description}</p>
      <div className="mt-12">
        <Button href="/discover" variant="outline">
          Discover Artworks
        </Button>
      </div>
    </Container>
  );
}
